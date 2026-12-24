import type { Metadata } from "next";
import { SiteLoader } from "@/components/SiteChrome";
import "./globals.css";

export const metadata: Metadata = {
  title: "CoEB | Center of Excellence in Biodiversity and Natural Resource Management",
  description: "The University of Rwanda's Center of Excellence advancing biodiversity conservation and natural resource management.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <SiteLoader />
        {children}
      </body>
    </html>
  );
}
