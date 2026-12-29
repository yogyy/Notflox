import type { Metadata } from "next";
import RootLayout from "@/components/layouts/layout";
import { createMetadata } from "@/lib/metadata";
import { HomePage } from "./home-page";

export const metadata: Metadata = createMetadata({ title: "Home", path: "/" });

export default function Page() {
  return (
    <RootLayout>
      <HomePage />
    </RootLayout>
  );
}
