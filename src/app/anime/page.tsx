import type { Metadata } from "next";
import RootLayout from "@/components/layouts/layout";
import { createMetadata } from "@/lib/metadata";
import { AnimePage } from "./anime-page";

export const metadata: Metadata = createMetadata({
  title: "Anime",
  description: "Discover the latest anime releases and updates.",
  path: "/anime",
});

export default function Page() {
  return (
    <RootLayout>
      <AnimePage />
    </RootLayout>
  );
}
