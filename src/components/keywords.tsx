"use client";

import { fetcher } from "@/lib/utils";
import { useQuery } from "@tanstack/react-query";
import { baseUrl } from "~/constants/movie";

interface Keyword {
  id: number;
  name: string;
}

interface KeywordProps {
  showId: number;
  type: string;
}

interface Response {
  id: number;
  keywords?: Keyword[];
  results?: Keyword[];
}

export const Keywords = ({ showId, type }: KeywordProps) => {
  const { data, isLoading } = useQuery({
    queryKey: [`keywords-${type}`, showId],
    queryFn: () =>
      fetcher<Response>(`${baseUrl}/${type}/${showId}/keywords`).then(
        (res) => res.results || res.keywords,
      ),
  });

  return (
    <div className="mt-5 flex flex-wrap items-center px-3 py-2 xl:mb-52">
      <h1 className="px-3">Keywords :</h1>
      {isLoading &&
        [...Array(12)].map((_, index) => (
          <p
            key={index}
            className="relative m-1 h-5 w-20 animate-pulse bg-muted text-transparent first:ml-0 md:h-6"
            aria-label="keyword loading"
          ></p>
        ))}
      {data?.map((keyword) => (
        <p
          key={keyword.id}
          className="m-1 w-max cursor-default rounded-sm bg-secondary px-2 text-sm text-secondary-foreground hover:bg-accent hover:text-accent-foreground md:text-base"
        >
          {keyword.name}
        </p>
      ))}
      {data?.length === 0 && <p>keywords no available</p>}
    </div>
  );
};
