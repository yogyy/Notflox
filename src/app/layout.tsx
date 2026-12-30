import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "@/styles/globals.css";
import "@/styles/nprogress.css";
import { Providers } from "./providers";
import { createMetadata } from "@/lib/metadata";

const themeScript = `(function(){try{var k="notflox-theme";var t=localStorage.getItem(k);var s=window.matchMedia("(prefers-color-scheme: dark)").matches;var d=t==="dark"||((t===null||t==="system")&&s);var e=document.documentElement;e.classList.toggle("dark",d);e.style.colorScheme=d?"dark":"light";}catch(e){}})();`;

export const metadata: Metadata = createMetadata();

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFF8F8" },
    { media: "(prefers-color-scheme: dark)", color: "#1F0609" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {process.env.NODE_ENV === "development" && (
          <Script
            src="//unpkg.com/react-scan/dist/auto.global.js"
            crossOrigin="anonymous"
            strategy="beforeInteractive"
          />
        )}
      </head>
      <body>
        <Providers>{children}</Providers>
        {process.env.NODE_ENV !== "development" && (
          <Script
            defer
            src="/script.analytics.js"
            strategy="beforeInteractive"
            data-website-id={process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID}
          />
        )}
      </body>
    </html>
  );
}
