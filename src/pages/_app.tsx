import nProgress from "nprogress";
import "@/styles/globals.css";
import "@/styles/nprogress.css";
import { Router } from "next/router";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { type AppProps } from "next/app";
import { Toaster } from "sonner";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { NuqsAdapter } from "nuqs/adapters/next/pages";
import { NextPage } from "next";
import { ReactElement, ReactNode } from "react";
import { ThemeProvider, useTheme } from "@/components/theme-provider";

Router.events.on("routeChangeStart", (url) => {
  if (String(url).startsWith("/search")) return;
  nProgress.start();
});
Router.events.on("routeChangeError", (url) => {
  if (String(url).startsWith("/search")) return;
  nProgress.done();
});
Router.events.on("routeChangeComplete", (url) => {
  if (String(url).startsWith("/search")) return;
  nProgress.done();
});

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
    },
  },
});

export type NextPageWithLayout<P = {}, IP = P> = NextPage<P, IP> & {
  getLayout?: (page: ReactElement<any>) => ReactNode;
};

type AppPropsWithLayout = AppProps & {
  Component: NextPageWithLayout;
};

function ThemedToaster() {
  const { resolvedTheme } = useTheme();
  return <Toaster theme={resolvedTheme} />;
}

export default function App({ Component, pageProps }: AppPropsWithLayout) {
  const getLayout = Component.getLayout ?? ((page) => page);
  const component = getLayout(<Component {...pageProps} />);
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        {process.env.NODE_ENV === "development" && (
          <ReactQueryDevtools initialIsOpen={false} />
        )}
        <NuqsAdapter>{component}</NuqsAdapter>
        <ThemedToaster />
      </ThemeProvider>
    </QueryClientProvider>
  );
}
