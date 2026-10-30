import "katex/dist/katex.min.css";
import type { Metadata } from "next";
import ExamApp from "./ExamApp";
import "./globals.css";

export const metadata: Metadata = {
  title: "Exam System — Prototype",
  description: "Hệ thống tổ chức thi trên máy tính",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body>
        <ExamApp />
        {children}
      </body>
    </html>
  );
}
