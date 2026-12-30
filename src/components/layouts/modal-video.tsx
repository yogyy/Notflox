"use client";

import React from "react";
import { toast } from "sonner";
import { cn, fetcher } from "@/lib/utils";
import { Movie } from "~/types/tmdb-type";
import { NextImage } from "../next-image";
import ReactPlayer from "react-player/youtube";
import { useQuery } from "@tanstack/react-query";
import { baseUrl, imgUrl } from "~/constants/movie";
import { ModalVidDetails } from "./modal-video-details";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { useModalStore } from "@/store/modal-store";
import { XIcon } from "../icons/general";

const ModalVid = ({ showDetail }: { showDetail?: boolean }) => {
  const showModal = useModalStore((state) => state.showModal);
  const setShowModal = useModalStore((state) => state.setShowModal);
  const movie = useModalStore((state) => state.movie);
  const setMovie = useModalStore((state) => state.setMovie);
  const [trailer, setTrailer] = React.useState("");
  const [videoError, setVideoError] = React.useState(false);

  const handleClose = () => {
    setShowModal(false);
    setMovie(null);
  };

  const { data, isLoading } = useQuery({
    queryKey: ["movie", movie?.id],
    queryFn: () =>
      fetcher<Movie>(
        `${baseUrl}/${movie?.first_air_date ? "/tv" : "/movie"}/${
          movie?.id
        }?language=en-US&append_to_response=videos`,
      ),
    enabled: !!movie?.id,
  });

  React.useEffect(() => {
    if (data?.videos) {
      const index = data.videos.results.findIndex(
        (element) => element.type === "Trailer",
      );
      const trailerKey = data.videos.results[index]?.key ?? "";
      // oxlint-disable-next-line react/set-state-in-effect
      setTrailer(trailerKey);
      setVideoError(!trailerKey);
      if (!trailerKey) {
        toast.error("Error", { description: "Trailer not available" });
      }
    }
  }, [data]);

  const title = movie?.title || movie?.name || "Trailer";

  return (
    <Dialog open={showModal} onOpenChange={(open) => !open && handleClose()}>
      <DialogContent
        showCloseButton={false}
        className={cn(
          "flex flex-col gap-0 overflow-hidden border-0 p-0",
          "max-h-[calc(100dvh_-_2rem_-_env(safe-area-inset-top,0px)_-_env(safe-area-inset-bottom,0px))] rounded-2xl shadow-2xl ring-1 ring-foreground/10",
          "sm:max-h-[calc(100dvh-2rem)] sm:max-w-5xl",
          showDetail ? "bg-background/95" : "bg-black",
        )}
      >
        <DialogTitle className="sr-only">{title}</DialogTitle>
        <DialogDescription className="sr-only">
          Watch the trailer for {title}.
        </DialogDescription>

        <DialogClose
          className={cn(
            "absolute top-3 right-3 z-20 grid size-10 touch-manipulation place-content-center rounded-full bg-black/60 text-white backdrop-blur-sm select-none [-webkit-tap-highlight-color:transparent]",
            "transition-[background-color,transform] duration-150 ease-out hover:bg-black/80 focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:outline-none active:scale-95",
          )}
        >
          <XIcon />
          <span className="sr-only">Close trailer</span>
        </DialogClose>

        <div className="relative aspect-video w-full shrink-0 overflow-hidden bg-black">
          {trailer && !videoError ? (
            <ReactPlayer
              url={`https://www.youtube.com/watch?v=${trailer}`}
              width="100%"
              height="100%"
              controls
              playsinline
              style={{ background: "#121212" }}
              playing
              volume={0.3}
              onError={() => {
                setVideoError(true);
              }}
            />
          ) : (
            <NextImage
              src={`${imgUrl}/w1280/${movie?.backdrop_path || movie?.poster_path}`}
              className="object-cover"
              alt={`${title} thumbnail`}
            />
          )}
        </div>

        {showDetail && (
          <div className="scrollbar-hide min-h-0 flex-1 overflow-y-auto overscroll-contain">
            <ModalVidDetails loading={isLoading} movie={data} />
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default ModalVid;
