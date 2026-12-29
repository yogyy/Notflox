"use client";

import { SVGProps } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { DEFAULT_USER_IMAGE } from "@/constants/user";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { authClient } from "@/lib/auth-client";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LogInIcon, LogOutIcon } from "@/components/icons/general";

export const AccountMenu = () => {
  const { data: session } = authClient.useSession();
  const { push } = useRouter();
  const defaultPict = DEFAULT_USER_IMAGE;
  const sessionUser = session?.user;
  const userImage = sessionUser?.image || defaultPict;
  const userName = sessionUser?.name || "Profile";

  async function logOut() {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          push("/auth"); // redirect to login page
        },
      },
    });
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label="Account menu"
        className="group relative inline-flex h-9 cursor-pointer items-center gap-1 rounded-md px-1 text-foreground transition-colors hover:bg-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-ring data-popup-open:bg-accent"
      >
        <Avatar className="size-7 rounded-md">
          <AvatarImage src={userImage} alt={sessionUser?.name || "user"} />
          <AvatarFallback className="bg-muted text-xs text-muted-foreground">
            {sessionUser?.name.slice(0, 3) || "lex"}
          </AvatarFallback>
        </Avatar>
        <CaretIcon className="hidden size-5 shrink-0 transition-transform duration-300 group-data-popup-open:rotate-180 sm:block" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" sideOffset={10} className="w-60">
        <DropdownMenuGroup>
          <DropdownMenuItem className="gap-2" onClick={() => push("/profiles")}>
            <Image
              width={32}
              height={32}
              className="size-8 rounded-md object-cover"
              unoptimized
              src={userImage}
              alt={sessionUser?.name || "Anonymous User"}
            />
            <span className="truncate font-medium">{userName}</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          {session ? (
            <DropdownMenuItem variant="destructive" onClick={logOut}>
              <LogOutIcon />
              Logout
            </DropdownMenuItem>
          ) : (
            <DropdownMenuItem render={<Link href="/auth" />} nativeButton={false}>
              <LogInIcon />
              Login
            </DropdownMenuItem>
          )}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

function CaretIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 15 15"
      {...props}
    >
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M4.182 6.182a.45.45 0 0 1 .636 0L7.5 8.864l2.682-2.682a.45.45 0 0 1 .636.636l-3 3a.45.45 0 0 1-.636 0l-3-3a.45.45 0 0 1 0-.636"
        clipRule="evenodd"
      />
    </svg>
  );
}
