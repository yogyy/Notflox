"use client";

import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/store/auth-store";
import { authClient } from "@/lib/auth-client";
import { Spinner } from "../icons/spinner";
import { Github, Google } from "../icons/logo";

export const Social = ({ disabled }: { disabled: boolean }) => {
  const provider = useAuthStore((s) => s.provider);
  const setProvider = useAuthStore((s) => s.setProvider);
  const socialSignIn = async (providerType: "google" | "github") => {
    const data = await authClient.signIn.social({
      provider: providerType,
      callbackURL: "/profiles",
      fetchOptions: {
        onSuccess: () => setProvider(null),
      },
    });

    return data;
  };

  return (
    <div className="grid w-full grid-cols-2 gap-3">
      <Button
        size="default"
        disabled={disabled || provider !== null}
        className="min-h-12 w-full space-x-1 rounded-lg border border-border bg-background/60 font-medium shadow-none hover:bg-accent"
        variant="outline"
        onClick={() => {
          socialSignIn("google");
          setProvider("google");
        }}
        data-umami-event="Google Signin button"
      >
        {provider === "google" ? (
          <Spinner className="h-5 w-5 animate-spin" />
        ) : (
          <>
            <Google className="h-4 w-4" />
            <span>Google</span>
          </>
        )}
      </Button>
      <Button
        size="default"
        disabled={disabled || provider !== null}
        className="min-h-12 w-full space-x-1 rounded-lg border border-border bg-background/60 font-medium shadow-none hover:bg-accent"
        variant="outline"
        onClick={() => {
          socialSignIn("github");
          setProvider("github");
        }}
        data-umami-event="Github Signin button"
      >
        {provider === "github" ? (
          <Spinner className="h-5 w-5 animate-spin" />
        ) : (
          <>
            <Github className="h-4 w-4" />
            <span>GitHub</span>
          </>
        )}
      </Button>
    </div>
  );
};
