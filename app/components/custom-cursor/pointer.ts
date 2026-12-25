type Point = { x: number; y: number };

const pointerMedia =
  "screen and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";
const nativeTargets =
  'input, textarea, select, iframe, [contenteditable]:not([contenteditable="false"]), [data-cursor="native"]';
const projectTarget = '[data-cursor="view"]';

const trailConfig = {
  length: 9,
  width: 6,
  smoothing: 0.48,
  taper: 1.5,
  settleDistance: 0.3,
};

function taperedPath(head: Point, points: Point[]) {
  const line = [head, ...points];

  function edge(direction: number) {
    return line.map((point, index) => {
      const previous = line[Math.max(0, index - 1)];
      const next = line[Math.min(line.length - 1, index + 1)];
      const dx = next.x - previous.x;
      const dy = next.y - previous.y;
      const distance = Math.hypot(dx, dy) || 1;
      const progress = index / (line.length - 1);
      const width = trailConfig.width * Math.pow(1 - progress, trailConfig.taper);

      return {
        x: point.x - (dy / distance) * width * direction,
        y: point.y + (dx / distance) * width * direction,
      };
    });
  }

  const outline = [...edge(1), ...edge(-1).reverse()];
  let path = `M ${outline[0].x} ${outline[0].y}`;

  outline.forEach((point, index) => {
    const next = outline[(index + 1) % outline.length];
    const midX = (point.x + next.x) / 2;
    const midY = (point.y + next.y) / 2;

    path += ` Q ${point.x} ${point.y} ${midX} ${midY}`;
  });

  return `${path} Z`;
}

export function mountPointer(cursor: HTMLDivElement, trail: SVGPathElement) {
  const root = document.documentElement;
  const media = window.matchMedia(pointerMedia);
  const controller = new AbortController();
  const options = { passive: true, signal: controller.signal };
  const captured = { ...options, capture: true };
  const pointer = { x: 0, y: 0 };
  const points = Array.from({ length: trailConfig.length }, () => ({ ...pointer }));

  let frameId: number | null = null;
  let previousTime = 0;
  let visible = false;
  let hoveringProject = false;
  let trailActive = false;
  let needsHitTest = false;

  function resetTrail() {
    trailActive = false;
    previousTime = 0;

    for (const point of points) {
      point.x = pointer.x;
      point.y = pointer.y;
    }

    trail.removeAttribute("d");
  }

  function hideCursor() {
    if (frameId !== null) cancelAnimationFrame(frameId);
    frameId = null;
    needsHitTest = false;

    if (!visible) return;

    visible = false;
    hoveringProject = false;
    cursor.classList.remove("custom-cursor--visible", "custom-cursor--project");
    root.classList.remove("custom-cursor-enabled");
    resetTrail();
  }

  function updateTarget(target: Element | null) {
    if (!media.matches || !target || target.closest(nativeTargets)) {
      hideCursor();
      return;
    }

    const isProject = Boolean(target.closest(projectTarget));

    if (!visible || isProject !== hoveringProject) {
      resetTrail();
      hoveringProject = isProject;
      cursor.classList.toggle("custom-cursor--project", isProject);
    }

    if (!visible) {
      visible = true;
      cursor.classList.add("custom-cursor--visible");
      root.classList.add("custom-cursor-enabled");
    }
  }

  function animate(time: number) {
    frameId = null;

    if (needsHitTest) {
      needsHitTest = false;
      updateTarget(document.elementFromPoint(pointer.x, pointer.y));
    }

    if (!trailActive) return;

    const delta = previousTime ? Math.min((time - previousTime) / 16.667, 4) : 1;
    const smoothing = 1 - Math.pow(1 - trailConfig.smoothing, delta);
    previousTime = time;

    let target = pointer;

    for (const point of points) {
      point.x += (target.x - point.x) * smoothing;
      point.y += (target.y - point.y) * smoothing;
      target = point;
    }

    if (points.every((point) => Math.hypot(point.x - pointer.x, point.y - pointer.y) < trailConfig.settleDistance)) {
      resetTrail();
      return;
    }

    trail.setAttribute("d", taperedPath(pointer, points));
    requestFrame();
  }

  function requestFrame() {
    if (frameId === null) frameId = requestAnimationFrame(animate);
  }

  function handlePointer(event: PointerEvent) {
    if (event.pointerType !== "mouse" || !media.matches) {
      hideCursor();
      return;
    }

    const moved = event.clientX !== pointer.x || event.clientY !== pointer.y;
    const wasInDefaultState = visible && !hoveringProject;

    if (moved || !visible) {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      cursor.style.setProperty("--cursor-x", `${pointer.x}px`);
      cursor.style.setProperty("--cursor-y", `${pointer.y}px`);
    }

    updateTarget(event.target instanceof Element ? event.target : null);

    if (moved && wasInDefaultState && visible && !hoveringProject) {
      trailActive = true;
      requestFrame();
    }
  }

  function refreshTarget() {
    if (!visible) return;

    // Scrolling can move a card under a stationary pointer.
    needsHitTest = true;
    requestFrame();
  }

  window.addEventListener("pointerover", handlePointer, captured);
  window.addEventListener("pointermove", handlePointer, captured);
  window.addEventListener("pointerdown", handlePointer, captured);
  window.addEventListener("scroll", refreshTarget, captured);
  window.addEventListener("resize", refreshTarget, options);
  window.addEventListener("hashchange", refreshTarget, options);
  window.addEventListener("blur", hideCursor, options);
  window.addEventListener("pagehide", hideCursor, options);
  root.addEventListener("pointerleave", hideCursor, options);
  document.addEventListener("visibilitychange", hideCursor, options);
  document.addEventListener("keydown", hideCursor, captured);
  media.addEventListener("change", hideCursor, options);

  return () => {
    controller.abort();
    hideCursor();
  };
}
