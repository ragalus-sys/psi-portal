import { Suspense } from "react";
import { SignUpForm } from "@/app/(dashboard)/components/sign-up-form";

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 to-secondary/50 dark:from-primary/10 dark:to-secondary/30">
      <div className="w-full max-w-md space-y-8 p-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gradient">PSI PORTAL</h1>
          <p className="text-muted-foreground">
            Create your account to start breeding dogs
          </p>
        </div>
        <Suspense fallback={null}>
          <SignUpForm />
        </Suspense>
        <div className="text-center text-sm">
          <p className="text-muted-foreground">
            Already have an account?{" "}
            <a
              href="/auth/login"
              className="text-primary hover:text-primary-foreground"
            >
              Sign in
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
