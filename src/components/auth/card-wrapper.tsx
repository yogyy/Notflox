"use client";

import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/store/auth-store";

export const CardWrapper = ({ children }: { children: React.ReactNode }) => {
  const state = useAuthStore((s) => s.state);
  const setState = useAuthStore((s) => s.setState);

  const isLogin = state === "login";

  return (
    <Card className="w-full max-w-110 rounded-2xl border border-border/70 bg-card p-6 text-card-foreground shadow-xl shadow-black/10 sm:p-10 md:border-white/15 md:bg-card/95 md:shadow-2xl md:shadow-black/30 md:backdrop-blur-xl">
      <CardHeader className="p-0">
        <div className="flex w-full flex-col items-start gap-2">
          <p className="text-xs font-semibold tracking-[0.22em] text-primary uppercase">
            Welcome to Notflox
          </p>
          <h1 className="text-3xl font-semibold tracking-tight">
            {isLogin ? "Sign in" : "Create your account"}
          </h1>
          <p className="text-sm text-muted-foreground">
            {isLogin
              ? "Continue watching your favorites."
              : "Join in and keep your watchlist close."}
          </p>
        </div>
      </CardHeader>
      <CardContent className="mt-7 gap-3 p-0">{children}</CardContent>
      <CardFooter className="mt-6 flex flex-col gap-2 border-t border-border/70 pt-5 pb-0">
        {isLogin ? (
          <Button
            onClick={() => setState("register")}
            variant="link"
            className="h-auto min-h-11 w-full font-normal"
          >
            New to Notflox? <span className="ml-1 font-semibold">Create an account</span>
          </Button>
        ) : (
          <Button
            onClick={() => setState("login")}
            variant="link"
            className="h-auto min-h-11 w-full font-normal"
          >
            Already have an account? <span className="ml-1 font-semibold">Sign in</span>
          </Button>
        )}
      </CardFooter>
    </Card>
  );
};
