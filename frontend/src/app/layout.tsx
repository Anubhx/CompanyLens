import type { Metadata } from "next";
import "./globals.css";
import { CustomCursor } from "@/components/loopstack/CustomCursor";

export const metadata: Metadata = {
  title: "CompanyLens — Multi-Agent Due Diligence & BlackBox Telemetry",
  description:
    "Three AI agents audit company legal contracts, financial health, and engineering velocity, backed by BlackBox flight-recorder traces and golden evaluations.",
  keywords: [
    "due diligence",
    "AI agents",
    "reliability",
    "evaluation",
    "telemetry",
    "LangGraph",
    "BlackBox",
    "CompanyLens",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Outfit:wght@300;400;500;600&family=Playfair+Display:ital,wght@0,400..700;1,400..700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-black text-white antialiased selection:bg-[#39FF14] selection:text-black">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[10000] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#39FF14] focus:text-black focus:font-medium focus:text-sm"
        >
          Skip to main content
        </a>
        <CustomCursor />
        <main id="main-content" className="relative z-[1]">
          {children}
        </main>
      </body>
    </html>
  );
}
