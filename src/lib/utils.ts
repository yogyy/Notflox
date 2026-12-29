import { createFetch, type BetterFetchOption } from "@better-fetch/fetch";
import { imgUrl, genreMovie, genreTv } from "~/constants/movie";

export { cn } from "cn";

type ImageVariant = "portrait" | "lanscape";
export function getImageUrl({
  size,
  path,
}: {
  size: ImageVariant;
  path: string | null | undefined;
}) {
  const width = size === "portrait" ? 220 : 300;
  const height = size === "portrait" ? 330 : 450;
  return `${imgUrl}/w${width}_and_h${height}_bestv2${path}`;
}

const clientFetch = createFetch({
  throw: true,
  headers: {
    accept: "application/json",
  },
});

export async function fetcher<T>(
  endpoint: string,
  options?: Omit<BetterFetchOption, "method" | "throw">,
): Promise<T> {
  return clientFetch<T>(endpoint, {
    ...options,
    method: "GET",
  });
}

export const convertGenreIdsToNames = (genreIds: number[], type: "movie" | "tv") => {
  const genreNames = genreIds.map((genreId: number) => {
    const matchingGenre = (type === "tv" ? genreTv : genreMovie).find(
      (genre) => genre.id === genreId,
    );
    return matchingGenre ? matchingGenre.name : "";
  });
  return genreNames.join(", ");
};
