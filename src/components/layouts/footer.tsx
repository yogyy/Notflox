import Link from "next/link";
import { Github, Netflix } from "../icons/logo";

const date = new Date().getFullYear();

const footerSections = [
  {
    title: "Browse",
    links: [
      { label: "Home", href: "/" },
      { label: "Movies", href: "/movie" },
      { label: "TV Shows", href: "/tv" },
      { label: "Anime", href: "/anime" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Profile", href: "/profiles" },
      { label: "Search", href: "/search" },
      { label: "Sign in", href: "/auth" },
    ],
  },
  {
    title: "Project",
    links: [
      {
        label: "Source code",
        href: "https://github.com/yogyy/Notflox",
        external: true,
      },
      { label: "Live demo", href: "https://notflox.vercel.app", external: true },
      { label: "TMDB API", href: "https://www.themoviedb.org/", external: true },
    ],
  },
];

export const Footer = () => {
  return (
    <footer className="relative z-2 mt-16 border-t border-border bg-background/80 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-5 md:py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-12">
          <div className="flex max-w-sm flex-col gap-4 sm:col-span-2 lg:col-span-1">
            <Link
              href="/"
              aria-label="Notflox home"
              className="w-fit rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Netflix className="h-5 w-fit" />
            </Link>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Discover trending movies, TV shows, and anime. Watch trailers and keep track
              of everything you want to watch.
            </p>
            <div className="flex items-center gap-2">
              <Link
                href="https://github.com/yogyy"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex size-8 items-center justify-center rounded-md border border-border bg-card text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Github className="size-4" />
              </Link>
            </div>
          </div>

          {footerSections.map((section) => (
            <div key={section.title} className="flex flex-col gap-3">
              <h3 className="text-sm font-semibold text-foreground">{section.title}</h3>
              <ul className="flex flex-col gap-2.5">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      {...("external" in link && link.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="rounded-sm text-sm text-muted-foreground transition-colors hover:text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>
            &copy; {date} Notflox. Built by{" "}
            <Link
              href="https://github.com/yogyy"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-foreground transition-colors hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              yogyy
            </Link>
            .
          </p>
          <p>
            Movie data from{" "}
            <Link
              href="https://www.themoviedb.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-foreground transition-colors hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              TMDB
            </Link>
            .
          </p>
        </div>
      </div>
    </footer>
  );
};
