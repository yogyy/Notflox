"use client";

import { cn } from "@/lib/utils";
import { SearchIcon } from "./icons/general";
import { useQueryState } from "nuqs";
import { ChangeEvent, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

export const SearchInput = () => {
  const [query, setQuery] = useQueryState("q");
  const pathname = usePathname();
  const { push } = useRouter();
  const searchRef = useRef<HTMLInputElement>(null);
  const [focused, setFocused] = useState(false);

  const hasQuery = !!query && query.length > 0;
  const onSearchPage = pathname === "/search";
  const expanded = focused || hasQuery || onSearchPage;

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value, { shallow: true });
  };

  useEffect(() => {
    if (focused) {
      searchRef.current?.focus();
    }
  }, [focused]);

  useEffect(() => {
    if (pathname === "/search") {
      searchRef.current?.focus();
    }

    if (query && query.length > 0 && pathname !== "/search") {
      const params = new URLSearchParams({ q: query });
      push(`/search?${params.toString()}`);
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, pathname]);

  return (
    <div
      className={cn(
        "flex items-center",
        focused &&
          "max-md:absolute max-md:inset-x-4 max-md:top-1/2 max-md:z-20 max-md:-translate-y-1/2",
      )}
    >
      <div
        className={cn(
          "flex h-9 items-center overflow-hidden rounded-md border transition-[width,background-color,border-color,color] duration-200",
          focused
            ? "max-md:w-full max-md:border-border max-md:bg-card max-md:text-foreground max-md:shadow-sm"
            : "max-md:w-9 max-md:justify-center max-md:border-transparent max-md:text-muted-foreground max-md:hover:bg-accent max-md:hover:text-foreground",
          expanded
            ? "md:w-48 md:border-border md:bg-card md:text-foreground md:shadow-sm lg:w-60"
            : "md:w-9 md:justify-center md:border-transparent md:text-muted-foreground md:hover:bg-accent md:hover:text-foreground",
        )}
      >
        <button
          type="button"
          onClick={() => setFocused(true)}
          aria-label="Search by title"
          className="inline-flex size-9 shrink-0 items-center justify-center rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <SearchIcon className="size-5" />
        </button>
        <input
          type="text"
          ref={searchRef}
          placeholder="Search titles..."
          value={query || ""}
          onChange={handleInputChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              e.currentTarget.blur();
            }
          }}
          aria-label="Search by title"
          className={cn(
            "h-full w-full min-w-0 bg-transparent pr-3 text-sm text-foreground outline-none placeholder:text-muted-foreground",
            expanded ? "block" : "hidden",
          )}
        />
      </div>
    </div>
  );
};
