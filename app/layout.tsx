import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Todo List — 我的任务",
  description: "简洁高效的任务管理工具",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-[#070707] min-h-screen">
        {children}
      </body>
    </html>
  );
}
