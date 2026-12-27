import type { Metadata } from "next";
import localFont from "next/font/local";
import CustomCursor from "./components/custom-cursor/custom-cursor";
import Header from "./components/header/Header";
import "./globals.css";
import "./components/custom-cursor/cursor.css";

const portfolioFont = localFont({
  src: "../public/fonts/PPNeueMontreal-Regular.woff2",
  variable: "--font-portfolio",
  weight: "400",
  style: "normal",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NICOOH — Nicola Ciano",
  description: "The portfolio of Nicola Ciano, UX engineer and designer.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={portfolioFont.variable}>
      <body id="top" className="site-shell">
        <Header />
        {children}
        <CustomCursor />
      </body>
    </html>
  );
}
