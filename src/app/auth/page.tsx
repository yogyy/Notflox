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

  return (
    <div className="relative w-full">
      <Image
        src="https://res.cloudinary.com/dpegakmzh/image/upload/v1711799337/notflox/auth-background_wx9vbo.webp"
        alt="background"
        fill
        className="absolute z-[-10] hidden h-full w-full object-cover md:block lg:bg-cover"
        priority
      />
      <div className="relative flex h-svh w-full justify-center bg-background pt-20 max-[400px]:justify-start sm:items-center sm:pt-0 md:bg-black/70">
        <div className="fixed top-0 left-0 w-full py-6 sm:px-8">
          <div className="m-auto xl:max-w-[calc(83.3333%-6rem)]">
            <div className="mt-2 ml-4">
              <Netflix className="h-6 w-20 md:h-10 md:w-32" />
            </div>
          </div>
        </div>
        <CardWrapper>
          <LoginForm />
        </CardWrapper>
      </div>
    </div>
  );
}
