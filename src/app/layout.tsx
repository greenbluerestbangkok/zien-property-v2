import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "ZIEN PROPERTY | ซื้อ ขาย เช่า อสังหาริมทรัพย์",
    template: "%s | ZIEN PROPERTY"
  },
  description: "ZIEN PROPERTY - ศูนย์รวมอสังหาริมทรัพย์คุณภาพ บ้าน คอนโด ทาวน์เฮาส์ ที่ดิน ในกรุงเทพและปริมณฑล บริการครบวงจร",
  keywords: ["อสังหาริมทรัพย์", "บ้าน", "คอนโด", "ทาวน์เฮาส์", "ที่ดิน", "ซื้อบ้าน", "เช่าคอนโด", "ZIEN PROPERTY"],
  authors: [{ name: "ZIEN PROPERTY" }],
  creator: "ZIEN PROPERTY",
  openGraph: {
    type: "website",
    locale: "th_TH",
    url: process.env.NEXT_PUBLIC_APP_URL,
    siteName: "ZIEN PROPERTY",
    title: "ZIEN PROPERTY | ซื้อ ขาย เช่า อสังหาริมทรัพย์",
    description: "ศูนย์รวมอสังหาริมทรัพย์คุณภาพ บ้าน คอนโด ทาวน์เฮาส์ ที่ดิน ในกรุงเทพและปริมณฑล",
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
    <html lang="th" suppressHydrationWarning>
      <body
        className={`${inter.variable} antialiased`}
        style={{ fontFamily: "'Google Sans', 'Inter', sans-serif" }}
        suppressHydrationWarning
      >
        {children}
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
