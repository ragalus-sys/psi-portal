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

const signUpSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  name: z.string().min(2, "Name must be at least 2 characters"),
  terms: z.boolean().refine((val) => val === true, {
    message: "You must accept the terms and conditions",
  }),
});

type SignUpFormValues = z.infer<typeof signUpSchema>;

export function SignUpForm() {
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
  } = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      terms: false,
    },
  });

  const onSubmit = async (data: SignUpFormValues) => {
    setFormError(null);

    if (!supabase) {
      router.push(redirectTo);
      return;
    }

    try {
      const { email, password, name } = data;

      const { data: userData, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            name,
          },
        },
      });

      if (error) throw error;

      if (userData.user) {
        await supabase.from("users").insert({
          id: userData.user.id,
          email,
          name,
          avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random`,
        });
      }

      router.push(redirectTo);
      router.refresh();
    } catch (error) {
      setFormError((error as Error)?.message || "Nie udało się założyć konta.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="name">Imię i nazwisko</Label>
        <Input
          id="name"
          type="text"
          placeholder="Jan Kowalski"
          {...register("name")}
          className={errors.name ? "border-destructive" : ""}
        />
        {errors.name && (
          <p className="text-sm text-destructive">{errors.name.message}</p>
        )}
      </div>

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

      <div className="grid gap-2">
        <div className="flex items-center space-x-3">
          <Checkbox id="terms" {...register("terms")} />
          <Label htmlFor="terms" className="text-sm text-muted-foreground">
            Akceptuję{" "}
            <Link
              href="/regulamin"
              className="text-primary underline"
              target="_blank"
            >
              regulamin
            </Link>
            {" "}i{" "}
            <Link
              href="/polityka-prywatnosci"
              className="text-primary underline"
              target="_blank"
            >
              politykę prywatności
            </Link>
          </Label>
        </div>
        {errors.terms && (
          <p className="text-sm text-destructive">{errors.terms.message}</p>
        )}
      </div>

      {demoMode ? (
        <p className="rounded-md border bg-secondary p-3 text-sm text-muted-foreground">
           Tryb demo: dodaj zmienne Supabase w `.env.local`, aby włączyć prawdziwą
           rejestrację. Teraz formularz przejdzie do dashboardu.
        </p>
      ) : null}

      {formError ? (
        <p className="rounded-md border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
          {formError}
        </p>
      ) : null}

      <Button type="submit" disabled={isSubmitting} className="w-full">
        {isSubmitting ? "Tworzenie konta..." : "Załóż konto"}
      </Button>

      <div className="text-center">
        <p className="text-sm text-muted-foreground">
          Masz już konto?{" "}
          <Link
            href="/auth/login"
            className="text-primary hover:underline"
          >
            Zaloguj
          </Link>
        </p>
      </div>
    </form>
  );
}
