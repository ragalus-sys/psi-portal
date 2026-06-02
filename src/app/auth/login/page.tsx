import { Suspense } from "react";
import { SignInForm } from "@/app/(dashboard)/components/sign-in-form";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 to-secondary/50 dark:from-primary/10 dark:to-secondary/30">
      <div className="w-full max-w-md space-y-8 p-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gradient">PSI PORTAL</h1>
          <p className="text-muted-foreground">
            Log in to access your dog breeding community
          </p>
        </div>
        <Suspense fallback={null}>
          <SignInForm />
        </Suspense>
        <div className="text-center text-sm">
          <p className="text-muted-foreground">
            Don't have an account?{" "}
            <a
              href="/auth/register"
              className="text-primary hover:text-primary-foreground"
            >
              Sign up
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
