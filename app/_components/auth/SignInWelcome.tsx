import { Orbit } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SignInButton } from "@clerk/nextjs";

export const SignInWelcome = () => (
  <main className="grid min-h-dvh place-items-center bg-[#091414] px-6 text-center">
    <section className="max-w-md">
      <div className="mb-6 flex justify-center">
        <Orbit className="size-6 shrink-0 text-teal-300" strokeWidth={2} />
      </div>

      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Welcome to AI Assistant</h1>
      <p className="mt-4 leading-7 text-zinc-300">Sign in to chat with your AI assistant and create images.</p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <SignInButton mode="modal">
          <Button typeof="button" className="rounded-xl font-semibold text-4 w-25 h-12 bg-[#99F6E4] text-[#042F2E] transition-colors duration-300 hover:bg-[#B9FFF1]">Sign in</Button>
        </SignInButton>
        <SignInButton mode="modal">
          <Button typeof="button" className="rounded-xl h-12 font-medium text-4 transition-colors hover:bg-[#99F6E4]/10 hover:text-[#99F6E4] text-[#99F6E4]">Create account</Button>
        </SignInButton>
      </div>
    </section>
  </main>
);
