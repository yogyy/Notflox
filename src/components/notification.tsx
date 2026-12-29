"use client";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useNotificationStore } from "@/store/notification-store";
import { BellIcon } from "./icons/general";

export const Notifications = () => {
  const clicked = useNotificationStore((state) => state.clicked);
  const setClicked = useNotificationStore((state) => state.setClicked);

  return (
    <TooltipProvider delay={200}>
      <Tooltip>
        <TooltipTrigger
          type="button"
          onClick={() => setClicked(true)}
          className="group relative inline-flex size-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span className="sr-only">Notifications</span>
          <BellIcon className="size-5" />
          <div
            className={
              clicked
                ? ""
                : "absolute top-2 right-2 size-2 animate-pulse rounded-full bg-destructive ring-2 ring-background"
            }
          />
        </TooltipTrigger>
        <TooltipContent
          align="end"
          sideOffset={10}
          className="rounded border-border bg-popover/95 p-0"
        >
          <div className="rounded-sm p-4">
            <span className="flex items-center">
              <span className="text-sm font-medium text-popover-foreground">
                Greetings!
              </span>
            </span>
            <span className="block text-sm text-muted-foreground">
              Welcome to Notflox, enjoy surfing~
            </span>
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};
