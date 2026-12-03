import type { Metadata } from "next";
import { Geist_Mono, Inter } from "next/font/google";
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
  // inner pages set `title: "Products"` etc. and get "Products | NxtGenTelco"
  title: {
    default: "NxtGenTelco | Next-Gen Telecom Simulation",
    template: "%s | NxtGenTelco",
  },
  description:
    "Custom-built 4G/5G simulators and emulators engineered for accuracy, scalability, and real-world behavior.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${geistMono.variable} antialiased`}
    >
      {/* RevealObserver is mounted per page (home page + PageShell), not here: the layout hydrates
          before page segments, so an observer here would touch page DOM React hasn't hydrated yet. */}
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
