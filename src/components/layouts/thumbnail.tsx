"use client";

import Link from "next/link";
import * as React from "react";
import { Movie } from "~/types/tmdb-type";
import { cn } from "@/lib/utils";
import { ImageNotFound, NextImage } from "../next-image";
import { imgUrl } from "~/constants/movie";
import { type VariantProps, cva } from "class-variance-authority";
import { useModalStore } from "@/store/modal-store";

export interface ThumbnailProps
  extends
    React.HTMLAttributes<HTMLAnchorElement | HTMLButtonElement>,
    VariantProps<typeof thumbnailVariants> {
  movie: Movie;
  type: "to-page" | "play";
}

const thumbnailVariants = cva("relative h-full min-w-full rounded", {
  variants: {
    variant: {
      portrait: "aspect-poster w-[92px]",
      landscape: "aspect-video w-[96.43px]",
    },
  },
  defaultVariants: {
    variant: "portrait",
  },
});

const InnerThumbnail = ({
  movie,
  variant,
}: Pick<ThumbnailProps, "variant" | "movie">) => {
  const thumbnailUrl =
    variant === "portrait"
      ? movie.poster_path && `${imgUrl}/w220_and_h330_bestv2${movie.poster_path}`
      : movie.backdrop_path && `${imgUrl}/w500/${movie.backdrop_path}`;

  return (
    <div
      className={cn(
        thumbnailVariants({ variant }),
        "bg-muted transition duration-300 group-focus-visible:bg-background hover:bg-background",
      )}
    >
      {thumbnailUrl ? (
        <NextImage
          src={thumbnailUrl}
          className="rounded-sm object-fill md:rounded"
          alt={`thumbnail ${movie.name || movie.title}`}
        />
      ) : (
        <ImageNotFound className={cn(variant === "portrait" ? "text-base" : "text-xl")} />
      )}
    </div>
  );
};
export const Thumbnail = ({
  type,
  movie,
  variant,
  className,
  ...props
}: ThumbnailProps) => {
  const setMovie = useModalStore((state) => state.setMovie);
  const setShowModal = useModalStore((state) => state.setShowModal);
  return type === "to-page" ? (
    <Link
      href={`/${movie?.release_date ? "movie" : "tv"}/${movie?.id}`}
      title={movie.name || movie.title}
      className={cn("moviecard group w-full rounded outline-none", className)}
      {...props}
    >
      <InnerThumbnail movie={movie} variant={variant} />
    </Link>
  ) : (
    <button
      onClick={() => {
        setMovie(movie);
        setShowModal(true);
      }}
      title={movie.name || movie.title}
      type="button"
      className={cn("moviecard group w-full rounded outline-none", className)}
      {...props}
    >
      <InnerThumbnail movie={movie} variant={variant} />
    </button>
  );
};
