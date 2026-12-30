"use client";

import React from "react";
import { Movie } from "~/types/tmdb-type";
import { tanggal } from "@/lib/get-date";
import { StarIcon } from "../icons/general";

interface ModalVidDetailsProps {
  movie: Movie | undefined;
  loading: boolean;
}

export const ModalVidDetails = ({ movie, loading }: ModalVidDetailsProps) => {
  return (
    <div className="rounded-b-md px-4 py-5 sm:px-8 sm:py-8">
      {loading ? (
        <div className="relative flex w-full flex-col gap-6">
          <div className="h-5 w-1/3 animate-pulse rounded-sm bg-muted" />
          <div className="h-3.5 w-1/6 animate-pulse rounded-sm bg-chart-4" />
          <div className="flex flex-col gap-y-4">
            <div className="h-4 w-1/3 animate-pulse rounded-sm bg-muted" />
            <div className="h-4 w-1/12 animate-pulse rounded-sm bg-muted" />
            <div className="h-4 w-1/4 animate-pulse rounded-sm bg-muted" />
          </div>
          <div className="h-4 w-3/5 animate-pulse rounded-sm bg-muted" />
        </div>
      ) : (
        <div className="flex w-full flex-col gap-4 text-base sm:gap-6 sm:text-lg">
          <h1 className="text-lg font-bold sm:text-xl">{movie?.title || movie?.name}</h1>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
            <p
              className="inline-flex items-center justify-center gap-1 text-sm font-semibold text-chart-4"
              title="average vote"
            >
              <span>
                <StarIcon />
              </span>
              {movie && `${movie.vote_average.toString().slice(0, 3)}/10`}
            </p>
            <p className="font-light">
              {movie?.media_type === "movie"
                ? tanggal(movie?.release_date)
                : tanggal(movie?.first_air_date)}
            </p>
            <div className="flex h-4 items-center justify-center rounded border border-border px-1.5 text-xs text-chart-4">
              HD
            </div>
          </div>
          <div className="flex flex-col justify-between gap-x-10 gap-y-4 font-light sm:flex-row">
            <p className="w-full text-muted-foreground sm:w-5/6">
              {movie?.overview}{" "}
              {!movie?.overview && (
                <>
                  <span className="text-destructive">overview not avaiable.</span> Lorem
                  ipsum dolor sit amet consectetur adipisicing elit. Cumque at illo vero
                  eius doloremque, ut magnam nobis minima, officia odit quia?
                </>
              )}
            </p>
            <div className="flex shrink-0 flex-col gap-3 text-sm">
              <div>
                <p>
                  Genres :&nbsp;
                  <span className="font-semibold">
                    {movie?.genres.map((genre) => genre.name).join(", ")}
                  </span>
                </p>
              </div>
              <div>
                <p>
                  Original language:&nbsp;
                  <span className="font-semibold">
                    {movie?.original_language.toUpperCase()}
                  </span>
                </p>
              </div>
              <div className="flex w-full">
                <p>
                  Sudio :&nbsp;
                  <span className="font-semibold">
                    {movie?.production_companies
                      .map((network) => network.name)
                      .join(", ")}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
