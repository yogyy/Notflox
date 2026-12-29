import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import { Movie } from "~/types/tmdb-type";
import { imageOg } from "~/constants/movie";
import { isTmdbNotFoundError, tmdbServerFetch } from "@/lib/tmdb-server";
import RootLayout from "@/components/layouts/layout";
import { createMetadata } from "@/lib/metadata";
import { MovieDetails } from "./movie-details";

interface MoviePageProps {
  params: Promise<{ movieId: string }>;
}

const getMovie = cache((movieId: number) => tmdbServerFetch<Movie>(`/movie/${movieId}`));

export async function generateMetadata({ params }: MoviePageProps): Promise<Metadata> {
  const { movieId: rawMovieId } = await params;
  const movieId = parseInt(rawMovieId);
  if (!Number.isInteger(movieId)) {
    return createMetadata({ title: "Page not found", path: "/movie" });
  }

  try {
    const movie = await getMovie(movieId);
    const image = movie.backdrop_path ? `${imageOg}${movie.backdrop_path}` : undefined;
    return createMetadata({
      title: movie.title,
      description: movie.overview,
      image,
      path: `/movie/${movie.id}`,
    });
  } catch (err) {
    if (isTmdbNotFoundError(err)) {
      return createMetadata({ title: "Page not found", path: "/movie" });
    }
    throw err;
  }
}

export default async function MoviePage({ params }: MoviePageProps) {
  const { movieId: rawMovieId } = await params;
  const movieId = parseInt(rawMovieId);
  if (!Number.isInteger(movieId)) {
    notFound();
  }

  let movie: Movie;
  try {
    movie = await getMovie(movieId);
  } catch (err) {
    if (isTmdbNotFoundError(err)) {
      notFound();
    }
    throw err;
  }

  return (
    <RootLayout>
      <MovieDetails movie={movie} />
    </RootLayout>
  );
}
