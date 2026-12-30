import { cn } from "cn";
import { useEffect, useImperativeHandle, useRef, useState, type Ref } from "react";
import { Skeleton } from "../ui/skeleton";

const SCRIPT_SRC =
  "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

interface TurnstileRenderOptions {
  sitekey: string;
  action: string;
  theme: "light" | "dark" | "auto";
  /** `flexible` fills the container's width; Cloudflare keeps a 300px minimum. */
  size: "normal" | "compact" | "flexible";
  callback: (token: string) => void;
  "expired-callback": () => void;
  "error-callback": () => void;
  "timeout-callback": () => void;
}

interface TurnstileApi {
  render: (container: HTMLElement, options: TurnstileRenderOptions) => string;
  reset: (widgetId: string) => void;
  remove: (widgetId: string) => void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

let scriptPromise: Promise<TurnstileApi> | undefined;

/** Load Cloudflare's script once, then reuse the global it installs. */
function loadTurnstile() {
  if (window.turnstile) return Promise.resolve(window.turnstile);

  scriptPromise ??= new Promise<TurnstileApi>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = SCRIPT_SRC;
    script.async = true;
    script.defer = true;
    script.addEventListener(
      "load",
      () => {
        if (window.turnstile) resolve(window.turnstile);
        else reject(new Error("Turnstile did not initialize"));
      },
      { once: true },
    );
    script.addEventListener(
      "error",
      () => reject(new Error("Turnstile script failed to load")),
      {
        once: true,
      },
    );
    document.head.appendChild(script);
  }).catch((cause: unknown) => {
    scriptPromise = undefined;
    throw cause;
  });

  return scriptPromise;
}

interface TurnstileWidgetProps {
  siteKey: string;
  action: string;
  onVerify: (token: string) => void;
  /** The current token expired, errored, or timed out and can no longer be redeemed. */
  onClear: () => void;
  ref?: Ref<TurnstileWidgetHandle>;
}

export interface TurnstileWidgetHandle {
  reset: () => void;
}

function TurnstileWidget({
  siteKey,
  action,
  onVerify,
  onClear,
  ref,
}: TurnstileWidgetProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);
  const [loading, setLoading] = useState(true);

  // Cloudflare calls back outside React's render cycle, so keep the latest
  // handlers reachable without tearing the widget down on every render.
  const handlers = useRef({ onVerify, onClear });
  useEffect(() => {
    handlers.current = { onVerify, onClear };
  });

  useImperativeHandle(
    ref,
    () => ({
      reset() {
        const widgetId = widgetIdRef.current;
        if (widgetId !== null) window.turnstile?.reset(widgetId);
      },
    }),
    [],
  );

  useEffect(() => {
    let cancelled = false;
    let widgetId: string | null = null;

    loadTurnstile()
      .then((turnstile) => {
        const container = containerRef.current;
        if (cancelled || container === null) return undefined;

        widgetId = turnstile.render(container, {
          sitekey: siteKey,
          action,
          theme: "auto",
          size: "flexible",
          callback: (token) => handlers.current.onVerify(token),
          "expired-callback": () => handlers.current.onClear(),
          "error-callback": () => handlers.current.onClear(),
          "timeout-callback": () => handlers.current.onClear(),
        });
        widgetIdRef.current = widgetId;
        setLoading(false);
        return undefined;
      })
      .catch(() => {
        if (cancelled) return;
        // Nothing to show if Cloudflare never loads; stop the skeleton and let
        // the form explain the missing bot check.
        setLoading(false);
        handlers.current.onClear();
      });

    return () => {
      cancelled = true;
      if (widgetId !== null) window.turnstile?.remove(widgetId);
      widgetIdRef.current = null;
    };
  }, [siteKey, action]);

  return (
    <div className="relative min-h-16.25 w-full overflow-hidden bg-background">
      <div ref={containerRef} className="size-full leading-none" />
      {loading ? (
        <TurnstileSkeleton className="pointer-events-none absolute inset-0 z-10 size-full" />
      ) : null}
    </div>
  );
}

export function TurnstileSkeleton({ className }: { className?: string }) {
  return (
    <div
      aria-busy="true"
      className={cn(
        "flex items-center justify-between border bg-background px-2.5",
        className,
      )}
    >
      <div className="flex items-center gap-2">
        <Skeleton className="size-7 shrink-0 rounded-full" />
        <Skeleton className="h-3.5 w-28" />
      </div>
      <div className="mt-4 flex flex-col items-end gap-1">
        <Skeleton className="h-3.5 w-18" />
        <Skeleton className="h-2.5 w-16" />
      </div>
      <span className="sr-only">Loading security check</span>
    </div>
  );
}

export { TurnstileWidget };
