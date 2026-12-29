"use client";

import { useEffect } from "react";
import { Movie } from "~/types/tmdb-type";
import dynamic from "next/dynamic";
import { Keywords } from "@/components/keywords";
import { NextImage } from "@/components/next-image";
import { imgUrl } from "~/constants/movie";
import { ShowDetails } from "@/components/layouts/show-details";
import { useModalStore } from "@/store/modal-store";
import { SimilarShow } from "@/components/layouts/similar-show";

const DynamicModalVideo = dynamic(() => import("@/components/layouts/modal-video"), {
  ssr: false,
});

export function TvDetails({ tv }: { tv: Movie }) {
  const showModal = useModalStore((state) => state.showModal);
  const setShowModal = useModalStore((state) => state.setShowModal);
  const setMovie = useModalStore((state) => state.setMovie);

  useEffect(() => {
    setShowModal(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tv.id]);

  function playTrailer() {
    setMovie(tv);
    setShowModal(true);
  }

  return (
    <div key={tv.id} className="bg-background/60">
      <div className="relative flex aspect-video w-full items-center justify-center sm:h-[56.25vw]">
        <span className="absolute top-[14%] left-[20%] z-10 hidden cursor-default font-mono text-xl text-white drop-shadow-lg select-none sm:block md:text-[2vw]">
          {tv.tagline}
        </span>
        {tv.backdrop_path !== null || tv.poster_path !== null ? (
          <NextImage
            src={`${imgUrl}/original${tv.backdrop_path || tv.poster_path}`}
            className="bg-muted brightness-50"
            alt={`banner ${tv.name}`}
            priority
          />
        ) : (
          <div className="absolute">
            <p className="z-[-1] -rotate-6 text-[4vw] text-primary">
              background not available!
            </p>
          </div>
        )}
        <div className="absolute bottom-0 h-full w-full bg-linear-to-b from-transparent to-background" />
      </div>
      <ShowDetails show={tv} playFunc={playTrailer} />
      <div className="relative mx-auto max-w-7xl space-y-8">
        <Keywords type="tv" showId={tv.id} />
        <SimilarShow type="tv" showId={tv.id} genres={tv.genres} />
      </div>
      {showModal && <DynamicModalVideo showDetail={false} />}
    </div>
  );
}
