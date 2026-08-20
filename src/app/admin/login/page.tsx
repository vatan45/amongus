import { Suspense } from "react";
import { Starfield } from "@/components";
import LoginForm from "./LoginForm";

export default function AdminLoginPage() {
  return (
    <>
      <Starfield />

      <main className="relative z-10 min-h-screen flex items-center justify-center px-4 py-8">
        <Suspense
          fallback={
            <div className="w-full max-w-sm text-center">
              <p className="font-display text-crew-white/50 animate-pulse">
                Loading…
              </p>
            </div>
          }
        >
          <LoginForm />
        </Suspense>
      </main>
    </>
  );
}
