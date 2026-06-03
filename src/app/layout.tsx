import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PostPilot — Amplify Your Reach. Automatically.",
  description: "Publish one piece of content to all your social media platforms simultaneously. PostPilot handles formatting, timing, and analytics.",
  openGraph: {
    title: "PostPilot — Amplify Your Reach. Automatically.",
    description: "Publish once, reach everywhere. PostPilot is AI-powered social media publishing for creators and teams.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-[#f9fafb] text-slate-900">{children}</body>
    </html>
  );
}
