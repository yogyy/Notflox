import type { Metadata } from "next";
import { Suspense } from "react";
import RootLayout from "@/components/layouts/layout";
import { createMetadata } from "@/lib/metadata";
import { SearchPage } from "./search-page";

export const metadata: Metadata = createMetadata({
  title: "Search Movie or TV Show",
  description: "Search for your favorite movies or TV shows",
  path: "/search",
});

export default function Page() {
  return (
    <RootLayout>
      <Suspense fallback={<div className="min-h-svh" />}>
        <SearchPage />
      </Suspense>
    </RootLayout>
  );
}
