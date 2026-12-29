import type { Metadata } from "next";
import RootLayout from "@/components/layouts/layout";
import { createMetadata } from "@/lib/metadata";
import { TvPage } from "./tv-page";

export const metadata: Metadata = createMetadata({ title: "TV Show", path: "/tv" });

export default function Page() {
  return (
    <RootLayout>
      <TvPage />
    </RootLayout>
  );
}
