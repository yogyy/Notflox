import type { Metadata } from "next";
import RootLayout from "@/components/layouts/layout";
import { createMetadata } from "@/lib/metadata";
import { MoviesPage } from "./movies-page";

export const metadata: Metadata = createMetadata({ title: "Movies", path: "/movie" });

export default function Page() {
  return (
    <RootLayout>
      <MoviesPage />
    </RootLayout>
  );
}
