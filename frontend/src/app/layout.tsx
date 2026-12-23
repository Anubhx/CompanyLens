import type { Metadata } from "next";
import { JetBrains_Mono, Outfit, Playfair_Display } from "next/font/google";
import "./globals.css";
import { CustomCursor } from "@/components/loopstack/CustomCursor";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-outfit",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains",
  display: "swap",
});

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
    <html
      lang="en"
      className={`${playfair.variable} ${outfit.variable} ${jetbrains.variable}`}
    >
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
