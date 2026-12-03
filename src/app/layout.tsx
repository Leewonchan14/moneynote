import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { Providers } from "@/components/providers";
import { TooltipProvider } from "@/components/ui/tooltip";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://moneynote.wonchan.kr"),
  title: "머니노트",
  description: "혼자 쓰는 가계부. 수입·지출·고정비·자산을 한 화면에서.",
  applicationName: "머니노트",
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: "https://moneynote.wonchan.kr/",
    siteName: "머니노트",
    title: "머니노트",
    description: "혼자 쓰는 가계부. 수입·지출·고정비·자산을 한 화면에서.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "머니노트" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "머니노트",
    description: "혼자 쓰는 가계부. 수입·지출·고정비·자산을 한 화면에서.",
    images: ["/og.png"],
  },
  robots: { index: false, follow: false },
};

const RootLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => (
  <html
    lang="ko"
    className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
  >
    <body className="flex h-full flex-col overflow-hidden">
      <Providers>
        <TooltipProvider>{children}</TooltipProvider>
      </Providers>
    </body>
  </html>
);

export default RootLayout;
