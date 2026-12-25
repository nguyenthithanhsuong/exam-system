import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Exam Platform | UHS · ĐHQG-HCM",
  icons: { icon: "/ui/assets/uhs-emblem.png" },
  other: { "exam-react-parity": "3" },
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="vi">
      <head>
        <link href="/ui/design-system.css" rel="stylesheet" />
        <link href="/styles.css" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
