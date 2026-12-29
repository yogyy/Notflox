import { Html, Head, Main, NextScript } from "next/document";
import Script from "next/script";

const themeScript = `(function(){try{var k="notflox-theme";var t=localStorage.getItem(k);var s=window.matchMedia("(prefers-color-scheme: dark)").matches;var d=t==="dark"||((t===null||t==="system")&&s);var e=document.documentElement;e.classList.toggle("dark",d);e.style.colorScheme=d?"dark":"light";}catch(e){}})();`;

export default function Document() {
  return (
    <Html lang="en" suppressHydrationWarning>
      <Head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {process.env.NODE_ENV === "development" && (
          <script async src="https://unpkg.com/react-scan/dist/auto.global.js" />
        )}
      </Head>
      <body>
        <Main />
        <NextScript />
        <Script
          defer
          src="/script.analytics.js"
          strategy="beforeInteractive"
          data-website-id={process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID}
        />
      </body>
    </Html>
  );
}
