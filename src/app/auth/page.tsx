import type { Metadata } from "next";
import Image from "next/image";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/auth/login-form";
import { CardWrapper } from "@/components/auth/card-wrapper";
import { Netflix } from "@/components/icons/logo";
import { auth } from "@/lib/auth";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({ title: "Login", path: "/auth" });

export default async function AuthPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (session) {
    redirect("/profiles");
  }

  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_KEY?.trim() || null;

  return (
    <main className="auth-page relative min-h-svh w-full overflow-hidden">
      <Image
        src="https://res.cloudinary.com/dpegakmzh/image/upload/v1711799337/notflox/auth-background_wx9vbo.webp"
        alt=""
        fill
        sizes="100vw"
        className="absolute inset-0 hidden h-full w-full object-cover md:block"
      />
      <div className="pointer-events-none absolute inset-0 hidden bg-black/60 backdrop-blur-xs md:block" />
      <div className="relative flex min-h-svh w-full items-center justify-center bg-background px-5 pt-24 pb-10 md:bg-transparent md:px-8 md:pt-24 md:pb-12">
        <header className="absolute top-0 left-0 z-10 w-full px-5 py-6 sm:px-8 md:px-12">
          <div className="mx-auto max-w-7xl">
            <div className="w-fit">
              <Netflix className="h-6 w-20 md:h-10 md:w-32" />
            </div>
          </div>
        </header>
        <CardWrapper>
          <LoginForm turnstileSiteKey={turnstileSiteKey} />
        </CardWrapper>
      </div>
    </main>
  );
}
