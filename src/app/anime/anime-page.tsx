"use client";

import { useCustomQuery } from "@/hooks/use-custom-query";
import { baseUrl } from "~/constants/movie";
import { today } from "@/lib/get-date";
import { PopularAnime } from "@/components/layouts/anime/popular";
import { AiringAnime } from "@/components/layouts/anime/airing";
import { TopAnime } from "@/components/layouts/anime/top";

export const AnimePage = () => {
  const { data: bannerAnime, isLoading: isLoadingBannerAnime } = useCustomQuery(
    ["anime-popular"],
    `${baseUrl}/discover/tv?air_date.gte=${today}&with_keywords=210024&with_original_language=ja|zh`,
  );

  return (
    <section className="relative mx-auto flex max-w-7xl flex-col gap-4 scroll-smooth p-3 pb-16 sm:pt-16 xl:flex-row">
      <div className="mt-3 flex w-full flex-col gap-4">
        <div className="relative mx-auto w-full max-w-[948px]">
          {isLoadingBannerAnime ? (
            <div className="aspect-video h-full w-full animate-pulse rounded-sm bg-muted lg:w-[948px]" />
          ) : (
            <PopularAnime anime={bannerAnime?.slice(0, 10)} aria-label="Popular Anime" />
          )}
        </div>
        <AiringAnime aria-label="Airing Anime" />
      </div>
      <aside className="relative mx-auto w-full max-w-[948px] rounded bg-card/60 p-2 xl:mt-3 xl:w-[380px]">
        <TopAnime aria-label="Top Leaderboards Anime" />
      </aside>
    </section>
  );
};
