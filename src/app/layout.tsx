import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ToastProvider } from "@/components/ui/Toast";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  title: { default: "LaunchKit – SaaS Boilerplate", template: "%s | LaunchKit" },
  description: "Ship your SaaS faster with LaunchKit. Next.js 14, Stripe, Auth, and a beautiful dashboard.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body className="font-sans antialiased" style={{ background: "#050508", color: "white" }}>
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
