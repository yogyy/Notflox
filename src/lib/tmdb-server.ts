import { BetterFetchError, createFetch } from "@better-fetch/fetch";
import { tmdbApiUrl } from "~/constants/movie";

const serverFetch = createFetch({
  baseURL: tmdbApiUrl,
  throw: true,
  headers: {
    accept: "application/json",
  },
  auth: {
    type: "Bearer",
    token: () => process.env.TMDB_ACCESS_TOKEN,
  },
});

export async function tmdbServerFetch<T>(endpoint: string): Promise<T> {
  return serverFetch<T>(endpoint, {
    method: "GET",
  });
}

export function isTmdbNotFoundError(error: unknown): boolean {
  return error instanceof BetterFetchError && error.status === 404;
}
