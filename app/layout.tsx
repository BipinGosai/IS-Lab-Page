
import type { ReactNode } from "react";
import "./globals.css";

export const metadata = {
  title: "Information Security Lab | Bipin Gosai",
  description:
    "Information Security laboratory experiments, reports and interactive demonstrations by Bipin Gosai, CS 30, Kathmandu University.",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
