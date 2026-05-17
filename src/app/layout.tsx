import type { Metadata } from "next";
import { Plus_Jakarta_Sans, DM_Sans } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  weight: ["700", "800"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Meta Ads Mastery — Learn Meta Ads in 7 Days & Start Earning",
  description: "Learn to run profitable Meta ads and earn ₹50,000+ per month. Complete step-by-step system taught by Saurav Prasad. Start from zero and earn from Day 1.",
  keywords: "meta ads, facebook ads, instagram ads, digital marketing, ads mastery, online course, earn money online",
  authors: [{ name: "Saurav Prasad" }],
  openGraph: {
    title: "Meta Ads Mastery — Learn Meta Ads in 7 Days & Start Earning",
    description: "Learn to run profitable Meta ads and earn ₹50,000+ per month. Complete step-by-step system from zero, earn from Day 1.",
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
      className={`${plusJakartaSans.variable} ${dmSans.variable}`}
    >
      <head>
        {/* Load Razorpay Checkout SDK dynamically */}
        <Script
          src="https://checkout.razorpay.com/v1/checkout.js"
          strategy="lazyOnload"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
