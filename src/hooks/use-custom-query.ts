"use client";

import { fetcher } from "../lib/utils";
import { Movie, MovieResponse } from "~/types/tmdb-type";
import { QueryKey, useQuery, UseQueryOptions } from "@tanstack/react-query";

export function useCustomQuery(
  queryKey: QueryKey,
  url: string,
  options?: Omit<UseQueryOptions<Movie[], Error>, "queryKey" | "queryFn">,
) {
  return useQuery<Movie[], Error>({
    queryKey,
    queryFn: async () => await fetcher<MovieResponse>(url).then((res) => res.results),
    ...options,
  });
}
