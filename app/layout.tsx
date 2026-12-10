import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "LolosASN — Perencana Belajar & Simulasi Tryout CPNS Berbasis AI",
  description:
    "Kenali kebutuhan belajarmu, dapatkan strategi persiapan 7 hari berbasis AI, dan pilih paket tryout CPNS yang sesuai kemampuan, waktu, serta budget-mu.",
  keywords: [
    "try out CPNS",
    "persiapan CPNS",
    "AI study planner CPNS",
    "TWK TIU TKP",
    "simulasi CAT CPNS",
    "LolosASN",
  ],
  openGraph: {
    title: "LolosASN — Persiapan CPNS Lebih Terarah dengan AI Study Planner",
    description:
      "Dapatkan rekomendasi belajar personal TWK, TIU, dan TKP sesuai waktu harian dan budget-mu tanpa perlu registrasi.",
    type: "website",
    locale: "id_ID",
    siteName: "LolosASN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${plusJakartaSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-[#0F172A]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#2563EB] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Langsung ke konten utama
        </a>
        {children}
      </body>
    </html>
  );
}
