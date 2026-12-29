import type { Metadata } from "next";
import RootLayout from "@/components/layouts/layout";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({ title: "Page not found" });

export default function NotFound() {
  return (
    <RootLayout footer={false}>
      <div className="flex min-h-screen items-center justify-center font-mono">
        <h1 className="mr-4 text-3xl text-primary">404</h1>
        <div>
          <h2>This page could not be found </h2>
        </div>
      </div>
    </RootLayout>
  );
}
