import React from "react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { useRouter } from "next/router";

interface NavbarItemProps extends Omit<React.ComponentProps<"ul">, "onSelect"> {
  onNavigate?: () => void;
  variant?: "desktop" | "mobile";
}

export const NavbarItem = ({
  className,
  onNavigate,
  variant = "desktop",
  ...props
}: NavbarItemProps) => {
  const router = useRouter();

  const isActive = (url: string) =>
    url === "/"
      ? router.pathname === "/"
      : router.pathname === url || router.pathname.startsWith(`${url}/`);

  return (
    <ul
      className={cn(
        "flex",
        variant === "mobile"
          ? "flex-col items-stretch gap-1"
          : "flex-row items-center gap-1",
        className,
      )}
      {...props}
    >
      {links.map((link) => {
        const active = isActive(link.url);

        return (
          <li key={link.name} className={cn(variant === "mobile" && "w-full")}>
            <Link
              href={link.url}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex items-center rounded-md text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                variant === "mobile" ? "px-3 py-2.5" : "px-3 py-2",
                active
                  ? "bg-accent text-foreground"
                  : "text-muted-foreground hover:bg-accent/60 hover:text-foreground",
              )}
            >
              {link.name}
            </Link>
          </li>
        );
      })}
    </ul>
  );
};

const links = [
  { name: "Home", url: "/" },
  { name: "TV", url: "/tv" },
  { name: "Movies", url: "/movie" },
  { name: "Anime", url: "/anime" },
];
