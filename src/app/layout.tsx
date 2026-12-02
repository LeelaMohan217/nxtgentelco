import type { Metadata } from "next";
import { Geist_Mono, Inter } from "next/font/google";
import RevealObserver from "@/components/motion/RevealObserver";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  axes: ["opsz"],
});
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NxtGenTelco | Next-Gen Telecom Simulation",
  description:
    "Custom-built 4G/5G simulators and emulators engineered for accuracy, scalability, and real-world behavior.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${geistMono.variable} antialiased`}
    >
      <body className="min-h-screen">
        {children}
        <RevealObserver />
      </body>
    </html>
  );
}
