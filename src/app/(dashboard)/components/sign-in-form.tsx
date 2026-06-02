"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  createSupabaseBrowserClient,
  isSupabaseConfigured,
} from "@/lib/supabase/client";

const signInSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

type SignInFormValues = z.infer<typeof signInSchema>;

export function SignInForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("redirect") || "/dashboard";
  const [formError, setFormError] = useState<string | null>(null);
  const supabase = createSupabaseBrowserClient();
  const demoMode = !isSupabaseConfigured();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignInFormValues>({
    resolver: zodResolver(signInSchema),
  });

  const onSubmit = async (data: SignInFormValues) => {
    setFormError(null);

    if (!supabase) {
      router.push(redirectTo);
      return;
    }

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: data.email,
        password: data.password,
      });

      if (error) throw error;

      router.push(redirectTo);
      router.refresh();
    } catch (error) {
      setFormError((error as Error)?.message || "Nie udało się zalogować.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="email">Adres email</Label>
        <Input
          id="email"
          type="email"
          placeholder="hodowca@example.com"
          {...register("email")}
          className={errors.email ? "border-destructive" : ""}
        />
        {errors.email && (
          <p className="text-sm text-destructive">{errors.email.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="password">Hasło</Label>
        <Input
          id="password"
          type="password"
          placeholder="Minimum 8 znaków"
          {...register("password")}
          className={errors.password ? "border-destructive" : ""}
        />
        {errors.password && (
          <p className="text-sm text-destructive">{errors.password.message}</p>
        )}
      </div>

      <div className="flex items-center space-x-3">
        <Checkbox id="remember-me" defaultChecked />
        <Label htmlFor="remember-me" className="text-sm text-muted-foreground">
          Zapamiętaj mnie
        </Label>
      </div>

      {demoMode ? (
        <p className="rounded-md border bg-secondary p-3 text-sm text-muted-foreground">
           Tryb demo: dodaj zmienne Supabase w `.env.local`, aby włączyć prawdziwe
          logowanie. Teraz formularz przejdzie do dashboardu.
        </p>
      ) : null}

      {formError ? (
        <p className="rounded-md border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
          {formError}
        </p>
      ) : null}

      <Button type="submit" disabled={isSubmitting} className="w-full">
        {isSubmitting ? "Logowanie..." : "Zaloguj"}
      </Button>

      <div className="text-center">
        <p className="text-sm text-muted-foreground">
          Nie pamiętasz hasła?{" "}
          <Link href="/auth/reset-hasla" className="text-primary hover:underline">
            Zresetuj je
          </Link>
        </p>
      </div>
    </form>
  );
}
