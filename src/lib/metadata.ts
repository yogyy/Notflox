import type { Metadata } from "next";

const DEFAULT_TITLE = "TMDB Client Web App";
const DEFAULT_DESCRIPTION = "Discover your next watchlist movie / tv show today!";
const DEFAULT_OG_IMAGE =
  "https://res.cloudinary.com/dpegakmzh/image/upload/v1683377050/Group-3copyhero_wlchnc.jpg";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.NODE_ENV === "development"
    ? "http://localhost:3000"
    : "https://notflox.vercel.app");

interface MetadataInput {
  title?: string;
  description?: string;
  image?: string;
  path?: string;
}

export function createMetadata({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  image = DEFAULT_OG_IMAGE,
  path = "/",
}: MetadataInput = {}): Metadata {
  const fullTitle = `${title} | Notflox`;

  return {
    metadataBase: new URL(siteUrl),
    title: fullTitle,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      url: path,
      type: "website",
      title: fullTitle,
      description,
      images: [{ url: image }],
    },
    twitter: {
      card: "summary_large_image",
      creator: "@yogyyconst",
      title: fullTitle,
      description,
      images: [image],
    },
    verification: {
      google: "i4B2HfZkJ5OMpMb2g_Wl_f1FhG20vVeosG16Pd3jBqU",
    },
  };
}
