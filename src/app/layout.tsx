import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Founder's Among Us — IEDC × Chandigarh University",
  description:
    "11 Founders. 1 Impostor. A flagship entrepreneurship event by IEDC, Chandigarh University. Scan to vote, complete tasks, and find the impostor among the founders.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
