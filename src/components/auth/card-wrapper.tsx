"use client";

import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/store/auth-store";

export const CardWrapper = ({ children }: { children: React.ReactNode }) => {
  const state = useAuthStore((s) => s.state);
  const setState = useAuthStore((s) => s.setState);

  return (
    <Card className="w-full max-w-[450px] rounded border-none bg-card/95 p-0 px-4 pb-4 text-card-foreground shadow-md backdrop-blur-sm max-[400px]:w-screen sm:px-16 sm:py-12">
      <CardHeader className="p-0">
        <div className="mt-3 flex w-full flex-col items-start justify-center gap-y-4">
          <h1 className="text-3xl font-semibold">Sign In</h1>
        </div>
      </CardHeader>
      <CardContent className="mt-8 gap-3 p-0">{children}</CardContent>
      <CardFooter className="mt-3 flex flex-col gap-3 p-0">
        {state === "login" ? (
          <Button
            onClick={() => setState("register")}
            variant="link"
            className="w-fit font-normal"
          >
            First time using Notflox?
          </Button>
        ) : (
          <Button
            onClick={() => setState("login")}
            variant="link"
            className="w-fit font-normal"
          >
            Already have an account?
          </Button>
        )}
      </CardFooter>
    </Card>
  );
};
