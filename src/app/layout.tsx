import type { Metadata } from "next";
import { ToastContainer } from "@/components/common/ToastContainer";
import "./globals.css";

export const metadata: Metadata = {
  title: "StockPilot Pro — Enterprise Inventory Management",
  description:
    "A production-grade inventory management system with real-time analytics, stock tracking, and sales management.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body>
        {children}
        <ToastContainer />
      </body>
    </html>
  );
}