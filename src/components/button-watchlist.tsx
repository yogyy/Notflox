"use client";

import { cn } from "@/lib/utils";
import { PlayListAdd, PlayListRemove } from "./icons/general";
import { toast } from "sonner";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { usePathname } from "next/navigation";
import { Button } from "./ui/button";
import { Spinner } from "./icons/spinner";

interface Props {
  title: string;
  showId: string;
  backdropPath: string | null;
  posterPath: string | null;
  releaseDate: string | undefined;
}

export const ButtonWatchlists = (props: Props) => {
  const queryClient = useQueryClient();
  const pathname = usePathname();
  const showType = pathname.split("/")[1];
  const key = `${showType}/${props.showId}`;

  const { data, isLoading: loadingQuery } = useQuery<{ in_list: boolean }>({
    queryKey: ["watchlist", key],
    queryFn: () => fetch(`/api/watchlist/${key}`).then((res) => res.json()),
  });
  const { mutate, isPending: loadingMutate } = useMutation<{
    message?: string;
  }>({
    onSuccess: (result) => {
      queryClient.invalidateQueries({ queryKey: ["watchlist", key] });
      toast(result?.message, {
        classNames: {
          toast: "!justify-center !border-border !bg-background/80 !text-foreground",
        },
        position: "top-center",
      });
    },
    mutationFn: async () => {
      return fetch(`/api/watchlist/${key}`, {
        method: "POST",
        body: JSON.stringify({ ...props }),
        headers: { "Content-Type": "application/json" },
      }).then((res) => res.json());
    },
  });

  return (
    <Button
      variant="ghost"
      type="button"
      title={data?.in_list ? "Remove from Watchlist" : "Add to Watchlist"}
      disabled={loadingQuery || loadingMutate}
      className={cn(
        data?.in_list
          ? "bg-primary/70 text-primary-foreground hover:bg-primary"
          : "bg-card/70 text-card-foreground hover:bg-card",
        "w-32 justify-between sm:w-40",
      )}
      onClick={() => mutate()}
    >
      {loadingQuery ? (
        <Spinner className="w-full animate-spin place-self-center" />
      ) : (
        <>
          {data?.in_list ? "Remove" : "Add"}
          {data?.in_list ? (
            <PlayListRemove className="h-5 w-5" />
          ) : (
            <PlayListAdd className="h-5 w-5" />
          )}
        </>
      )}
    </Button>
  );
};
