import type { Metadata } from "next";
import RootLayout from "@/components/layouts/layout";
import { createMetadata } from "@/lib/metadata";
import { ProfilesPage } from "./profiles-page";

export const metadata: Metadata = createMetadata({ title: "Profile", path: "/profiles" });

export default function Page() {
  return (
    <RootLayout footer={false}>
      <ProfilesPage />
    </RootLayout>
  );
}
