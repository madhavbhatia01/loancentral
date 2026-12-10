import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import CookieConsent from "@/components/CookieConsent";
import "./globals.css";
import "./hum-theme.css";
import ClientLayoutWrapper from "@/components/ClientLayoutWrapper";
import GoogleTagManager from "@/components/GoogleTagManager";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://loancentral.in"),
  title: "LoanCentral | Personal Loans for Salaried Professionals",
  description: "Digital personal loan platform for salaried Indian residents with paperless KYC, consent-first checks, and zero advance fees.",
  keywords: ["personal loans for salaried", "salaried loans India", "LoanCentral", "salary cycle loans", "quick personal loan", "LSP digital lending"],
  authors: [{ name: "LoanCentral Technologies" }],
  openGraph: {
    title: "LoanCentral | Personal Loans for Salaried Professionals",
    description: "Digital personal loan platform for salaried Indian residents with consent-first checks and zero advance fees.",
    url: "https://loancentral.in",
    siteName: "LoanCentral",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/assets/guides/loan-amount.jpg", width: 1200, height: 630, alt: "LoanCentral personal loans for salaried professionals" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "LoanCentral | Personal Loans for Salaried Professionals",
    description: "Digital personal loan platform for salaried Indian residents with consent-first checks and zero advance fees.",
    images: ["/assets/guides/loan-amount.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${inter.variable} ${outfit.variable} overflow-x-clip`}>
      <body className="hum-site antialiased hm-bg-paper hm-text-ink min-h-screen flex flex-col overflow-x-clip w-full">
        <GoogleTagManager />
        <ClientLayoutWrapper>{children}</ClientLayoutWrapper>
        <CookieConsent />
      </body>
    </html>
  );
}
