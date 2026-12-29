import Link from "next/link";
import Image from "next/image";
import { DEFAULT_USER_IMAGE } from "@/constants/user";
import RootLayout from "@/components/layouts/layout";
import { ReactElement } from "react";
import { authClient } from "@/lib/auth-client";
import { useQuery } from "@tanstack/react-query";
import { Watchlist } from "@/db/type";
import { UserWatchlist } from "@/components/user-watchlist";

const Profiles = () => {
  const { data: session } = authClient.useSession();
  const user = session?.user;

  const { data, isLoading } = useQuery<{ watchlist: Watchlist[] }>({
    queryKey: ["watchlist", user?.id],
    queryFn: () => fetch("/api/watchlist").then((res) => res.json()),
    enabled: !!user,
  });

  return (
    <div className="relative z-[2] mx-auto mt-5 max-w-7xl space-y-7 pb-16 sm:mt-16">
      <div className="flex flex-col">
        <h1 className="text-center text-3xl text-foreground">Who&#39;s watching?</h1>
        <p className="text-center text-muted-foreground">Choose a profile to watch.</p>
        <Link
          href="/"
          className="group mx-auto mt-10 w-fit flex-col overflow-hidden rounded-lg ring-2 ring-transparent transition duration-300 ease-out hover:ring-primary"
        >
          <div className="relative flex flex-col items-center justify-center overflow-hidden border border-transparent group-hover:cursor-pointer">
            <Image
              width={170}
              height={170}
              unoptimized
              draggable={false}
              className="w-32 md:w-44"
              src={user?.image || DEFAULT_USER_IMAGE}
              alt={user?.name ? `${user.name}'s picture` : "user"}
              priority
            />
          </div>
        </Link>
        <p className="mt-4 text-center text-lg font-semibold tracking-wide text-muted-foreground">
          {user?.name || "Anonymous"}
        </p>
      </div>

      {user && (
        <div className="mx-4">
          <h2 className="text-2xl">Your Watchlist</h2>
          {isLoading ? (
            <ul className="moviecard-container relative mt-6 grid grid-cols-2 gap-y-[4vw] min-[460px]:grid-cols-3 sm:grid-cols-4 lg:grid-cols-5">
              {[...Array(8)].map((_, index) => (
                <li key={index} className="relative overflow-hidden px-[.2vw]">
                  <div className="relative aspect-poster animate-pulse rounded bg-muted"></div>
                </li>
              ))}
            </ul>
          ) : (
            <UserWatchlist data={data?.watchlist || []} />
          )}
        </div>
      )}
    </div>
  );
};

Profiles.getLayout = function getLayout(page: ReactElement<any>) {
  return (
    <RootLayout title="Profile" footer={false}>
      {page}
    </RootLayout>
  );
};

export default Profiles;
