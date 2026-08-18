import type { Metadata } from "next";
import { Noto_Sans_KR, Inter } from "next/font/google";
import "./globals.css";

const notoSansKr = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-noto-kr",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "WriteFlow - AI와 함께 더 빠르게 더 잘 쓰세요",
  description: "아이디어를 몇 초 만에 완성된 콘텐츠로 바꿔보세요. 글쓰기 경험을 혁신하는 AI 어시스턴트 WriteFlow.",
  keywords: ["AI 글쓰기", "WriteFlow", "콘텐츠 생성", "문법 검사", "AI 어시스턴트"],
  openGraph: {
    title: "WriteFlow - AI와 함께 더 빠르게 더 잘 쓰세요",
    description: "아이디어를 몇 초 만에 완성된 콘텐츠로 바꿔보세요.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" className={`${notoSansKr.variable} ${inter.variable} scroll-smooth`}>
      <body className="font-sans antialiased bg-white text-gray-900 selection:bg-purple-100 selection:text-purple-900">
        {children}
      </body>
    </html>
  );
}

