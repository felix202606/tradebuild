import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { SITE } from "@/lib/site";

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-1JQ8E0D0BQ";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "数字资产交易所与交易系统搭建 | tradebuild",
    template: "%s",
  },
  description:
    "tradebuild 提供白标虚拟币交易所、RWA 代币化、MPC 托管钱包，以及股票、期货、外汇和电商系统，帮助机构安全、合规、快速上线。",
  applicationName: "tradebuild",
  openGraph: {
    type: "website",
    locale: "zh_CN",
    siteName: "tradebuild",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#06080c",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="zh-CN">
      <body>
        {children}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="ga4" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
          `}
        </Script>
      </body>
    </html>
  );
}
