import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import { Movie } from "~/types/tmdb-type";
import { imageOg } from "~/constants/movie";
import { isTmdbNotFoundError, tmdbServerFetch } from "@/lib/tmdb-server";
import RootLayout from "@/components/layouts/layout";
import { createMetadata } from "@/lib/metadata";
import { TvDetails } from "./tv-details";

interface TvPageProps {
  params: Promise<{ tvId: string }>;
}

const getTv = cache((tvId: number) => tmdbServerFetch<Movie>(`/tv/${tvId}`));

export async function generateMetadata({ params }: TvPageProps): Promise<Metadata> {
  const { tvId: rawTvId } = await params;
  const tvId = parseInt(rawTvId);
  if (!Number.isInteger(tvId)) {
    return createMetadata({ title: "Page not found", path: "/tv" });
  }

  try {
    const tv = await getTv(tvId);
    const image = tv.backdrop_path ? `${imageOg}${tv.backdrop_path}` : undefined;
    return createMetadata({
      title: tv.name,
      description: tv.overview,
      image,
      path: `/tv/${tv.id}`,
    });
  } catch (err) {
    if (isTmdbNotFoundError(err)) {
      return createMetadata({ title: "Page not found", path: "/tv" });
    }
    throw err;
  }
}

export default async function TvPage({ params }: TvPageProps) {
  const { tvId: rawTvId } = await params;
  const tvId = parseInt(rawTvId);
  if (!Number.isInteger(tvId)) {
    notFound();
  }

  let tv: Movie;
  try {
    tv = await getTv(tvId);
  } catch (err) {
    if (isTmdbNotFoundError(err)) {
      notFound();
    }
    throw err;
  }

  return (
    <RootLayout>
      <TvDetails tv={tv} />
    </RootLayout>
  );
}
