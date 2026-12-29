"use client";

import { AccountMenu } from "../account-menu";
import { Netflix } from "../icons/logo";
import { MenuIcon } from "../icons/general";
import { NavbarItem } from "../navbar-item";
import { Notifications } from "../notification";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { SearchInput } from "../search-input";
import { ThemeToggle } from "../theme-toggle";
import { Suspense, useEffect, useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export const Header = () => {
  const [showBackground, setShowBackground] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackground(window.scrollY >= 100);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header className="sticky top-0 z-20">
      <nav
        className={cn(
          "w-full border-b transition-[background-color,border-color,box-shadow] duration-300",
          showBackground
            ? "border-border bg-background/90 shadow-sm backdrop-blur-xl"
            : "border-transparent bg-background/80 backdrop-blur-md",
        )}
      >
        <div className="relative mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-3 px-4 sm:px-5">
          <div className="flex min-w-0 items-center gap-2 md:gap-6">
            <Link
              href="/"
              aria-label="Notflox home"
              title="Notflox home"
              className="flex shrink-0 items-center rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Netflix className="h-4 w-fit sm:h-5 lg:h-7" />
            </Link>
            <NavbarItem className="hidden md:flex" />
          </div>

          <div className="flex items-center gap-0.5 sm:gap-1">
            <Suspense fallback={<div className="size-9" aria-hidden="true" />}>
              <SearchInput />
            </Suspense>
            <Notifications />
            <ThemeToggle />
            <AccountMenu />
            <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
              <SheetTrigger
                type="button"
                aria-label="Open navigation menu"
                className="inline-flex size-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring md:hidden"
              >
                <MenuIcon className="size-5" />
              </SheetTrigger>
              <SheetContent side="left" className="w-[min(20rem,85vw)] p-0 sm:max-w-xs">
                <SheetHeader className="border-b border-border p-5 pr-14 text-left">
                  <Link
                    href="/"
                    onClick={() => setMenuOpen(false)}
                    aria-label="Notflox home"
                    className="mb-4 inline-flex w-fit items-center rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <Netflix className="h-5 w-fit" />
                  </Link>
                  <SheetTitle className="text-base font-semibold">Navigation</SheetTitle>
                  <SheetDescription>Browse movies, TV shows, and anime.</SheetDescription>
                </SheetHeader>
                <div className="p-4">
                  <NavbarItem variant="mobile" onNavigate={() => setMenuOpen(false)} />
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>
    </header>
  );
};
