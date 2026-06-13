import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ZuvoCloud | Premium Software Development & Cloud Solutions",
  description: "Jaipur's premier software engineering consultancy. We design and build enterprise SaaS, high-performance APIs, scalable cloud architecture, AI/ML integrations, and custom digital platforms.",
  keywords: ["ZuvoCloud", "Software Development", "Cloud Solutions", "Next.js", "Jaipur Tech", "Web Development", "SaaS Engineering", "AI Integration", "AWS", "DevOps"],
  authors: [{ name: "ZuvoCloud Team" }],
  creator: "ZuvoCloud",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://zuvocloud.com",
    title: "ZuvoCloud | Premium Software Development & Cloud Solutions",
    description: "Jaipur's premier software engineering consultancy. Designing and building enterprise SaaS, high-performance APIs, scalable cloud architecture, and AI integrations.",
    siteName: "ZuvoCloud",
  },
  twitter: {
    card: "summary_large_image",
    title: "ZuvoCloud | Premium Software Development & Cloud Solutions",
    description: "Jaipur's premier software engineering consultancy.",
  },
  robots: {
    index: true,
    follow: true,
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
