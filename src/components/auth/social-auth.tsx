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
    <div className="mt-3 flex w-full items-center gap-x-2">
      <Button
        size="default"
        disabled={disabled || provider !== null}
        className="w-full rounded"
        variant="secondary"
        onClick={() => {
          socialSignIn("google");
          setProvider("google");
        }}
        data-umami-event="Google Signin button"
      >
        {provider === "google" ? (
          <Spinner className="h-5 w-5 animate-spin" />
        ) : (
          <Google className="h-5 w-5" />
        )}
      </Button>
      <Button
        size="default"
        disabled={disabled || provider !== null}
        className="w-full rounded"
        variant="secondary"
        onClick={() => {
          socialSignIn("github");
          setProvider("github");
        }}
        data-umami-event="Github Signin button"
      >
        {provider === "github" ? (
          <Spinner className="h-5 w-5 animate-spin" />
        ) : (
          <Github className="h-5 w-5" />
        )}
      </Button>
    </div>
  );
};
