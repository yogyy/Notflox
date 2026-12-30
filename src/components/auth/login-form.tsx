"use client";

import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { LoginSchema } from "@/lib/client/schema";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
  FormLabel,
} from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { FormError } from "./form-error";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/auth-store";
import { Spinner } from "../icons/spinner";
import { cn } from "@/lib/utils";
import { Social } from "./social-auth";
import { authClient } from "@/lib/auth-client";
import { TurnstileWidget, type TurnstileWidgetHandle } from "./turnstile-widget";
import { useCallback, useRef, useState, type FormEvent } from "react";

export const LoginForm = ({ turnstileSiteKey }: { turnstileSiteKey: string | null }) => {
  const router = useRouter();
  const state = useAuthStore((s) => s.state);
  const setState = useAuthStore((s) => s.setState);
  const providerLogin = useAuthStore((s) => s.provider);
  const captchaTokenRef = useRef<string | null>(null);
  const captchaRef = useRef<TurnstileWidgetHandle>(null);
  const [hasCaptchaToken, setHasCaptchaToken] = useState(false);
  const handleCaptchaToken = useCallback((token: string) => {
    captchaTokenRef.current = token;
    setHasCaptchaToken(true);
  }, []);
  const clearCaptchaToken = useCallback(() => {
    captchaTokenRef.current = null;
    setHasCaptchaToken(false);
  }, []);

  const form = useForm<z.infer<typeof LoginSchema>>({
    resolver: zodResolver(LoginSchema),
    defaultValues: { email: "", password: "", username: "Lex Luthor" },
  });

  const onSubmit = async (values: z.infer<typeof LoginSchema>) => {
    const captchaToken = captchaTokenRef.current;
    if (!captchaToken) return;

    const fetchOptions = {
      headers: { "x-captcha-response": captchaToken },
      onSuccess: () => {
        setState("login");
        router.push("/profiles");
        toast.success("Welcome To Notflox");
      },
    };

    try {
      const response =
        state === "register"
          ? await authClient.signUp.email({
              email: values.email,
              password: values.password,
              name: values.username || "",
              fetchOptions,
            })
          : await authClient.signIn.email({
              email: values.email,
              password: values.password,
              fetchOptions,
            });

      if (response.error) {
        form.setError("root", { message: response.error.message });
      }
    } finally {
      clearCaptchaToken();
      captchaRef.current?.reset();
    }
  };

  const handleFormSubmit = (event: FormEvent<HTMLFormElement>) =>
    form.handleSubmit(onSubmit)(event);

  return (
    <div>
      <Form {...form}>
        <form onSubmit={handleFormSubmit} className="space-y-5">
          <div className="space-y-4">
            {state === "register" && (
              <FormField
                control={form.control}
                name="username"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs font-medium text-muted-foreground">
                      Name
                    </FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        className="min-h-12 rounded-lg bg-background/70 px-4"
                        disabled={form.formState.isSubmitting}
                        placeholder="John Constantine"
                        type="text"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs font-medium text-muted-foreground">
                    Email address
                  </FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      className={cn(
                        "min-h-12 rounded-lg bg-background/70 px-4",
                        form.getFieldState("email").invalid && "border-destructive",
                      )}
                      autoComplete="email"
                      inputMode="email"
                      disabled={form.formState.isSubmitting}
                      placeholder="you@example.com"
                      type="email"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs font-medium text-muted-foreground">
                    Password
                  </FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      className={cn(
                        "min-h-12 rounded-lg bg-background/70 px-4",
                        form.getFieldState("password").invalid && "border-destructive",
                      )}
                      autoComplete={
                        state === "login" ? "current-password" : "new-password"
                      }
                      disabled={form.formState.isSubmitting}
                      placeholder="Password"
                      type="password"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          {turnstileSiteKey ? (
            <TurnstileWidget
              key={state}
              ref={captchaRef}
              siteKey={turnstileSiteKey}
              action="auth"
              onVerify={handleCaptchaToken}
              onClear={clearCaptchaToken}
            />
          ) : (
            <FormError message="Security check is not configured. Please try again later." />
          )}
          <FormError message={form.formState.errors.root?.message} />
          {/* {!authState && (
            <FormError message="registration currently disabled" />
          )} */}
          <Button
            data-umami-event="Signin button"
            disabled={
              form.formState.isSubmitting || providerLogin !== null || !hasCaptchaToken
            }
            type="submit"
            className={cn(
              "min-h-12 w-full rounded-lg font-semibold tracking-wide focus-visible:bg-primary/90",
              form.formState.isSubmitting && "opacity-70",
            )}
          >
            {form.formState.isSubmitting ? (
              <Spinner className="h-5 w-5 animate-spin" />
            ) : (
              <span>{state === "login" ? "Sign In" : "Sign Up"}</span>
            )}
          </Button>
        </form>
      </Form>
      <div
        className="my-5 flex items-center gap-3 text-[11px] font-medium tracking-[0.12em] text-muted-foreground uppercase"
        aria-hidden="true"
      >
        <span className="h-px flex-1 bg-border" />
        Or continue with
        <span className="h-px flex-1 bg-border" />
      </div>
      <Social disabled={form.formState.isSubmitting} />
    </div>
  );
};
