import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "보성유지바이오 | 동식물성유지 & 폐식용유 전문기업",
  description:
    "동식물성유지 제조 및 폐식용유 수거/재활용 전문기업 보성유지바이오입니다. 친환경 바이오디젤 생산과 지속가능한 자원순환에 앞장섭니다.",
  keywords: "동식물성유지, 폐식용유, 바이오디젤, 재활용, 보성유지바이오",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-[#0a0a0a] text-[#ededed] antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
