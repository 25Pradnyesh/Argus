"use client";

import { AnimatedMark } from "@/components/animated-mark";

import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Alert, AlertDescription } from "@workspace/ui/components/alert";
import { safeNextPath } from "@/lib/safe-redirect";
import { validateEmail, validatePassword } from "@/lib/auth/validation";

const inputClass = "h-10 w-full rounded-sm border border-border bg-background px-3.5 text-sm text-foreground placeholder:text-muted-foreground/80 transition-colors focus:border-brass focus:outline-none focus-visible:ring-2 focus-visible:ring-brass";

type FormError = { message: string; field?: "email" | "password" };

function LoginPageForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<FormError | null>(null);
  const [loading, setLoading] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (error?.field) formRef.current?.querySelector<HTMLInputElement>(`input[name="${error.field}"]`)?.focus();
  }, [error]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // noValidate turns off the browser's stricter email check, so ask for it here.
    const badEmail = formRef.current?.querySelector<HTMLInputElement>('input[name="email"]')?.validity.typeMismatch;
    const emailError = validateEmail(email).error ?? (badEmail ? "Invalid email address format." : undefined);
    if (emailError) return setError({ field: "email", message: emailError });
    const passwordError = password ? validatePassword(password).error : "Password is required.";
    if (passwordError) return setError({ field: "password", message: passwordError });

    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError({ message: data.error || "Login failed. Please try again." });
        return;
      }

      router.push(safeNextPath(searchParams.get("next")));
      router.refresh();
    } catch {
      setError({ message: "An unexpected network error occurred." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col ">

      <div className="flex flex-1 flex-col items-center justify-center px-4 py-8 sm:px-6 sm:py-12">
        <div className="w-full max-w-md rounded-sm border border-border bg-surface p-6">
          <div className="text-left">
            <AnimatedMark className="mb-3 size-14" />
            <h1 className="text-3xl font-serif font-bold tracking-tight text-foreground">Welcome back.</h1>
            <p className="mt-2 text-xs text-muted-foreground">
              Log in to run analyses and see your history.
            </p>
          </div>

          {error && (
            <Alert id="login-error" variant="destructive" className="mt-6 flex items-start gap-2.5 rounded-sm">
              <svg aria-hidden="true" className="h-4 w-4 shrink-0 text-destructive mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <AlertDescription>{error.message}</AlertDescription>
            </Alert>
          )}

          <form ref={formRef} noValidate onSubmit={handleSubmit} className="mt-5 space-y-3">
            <div>
              <label
                htmlFor="login-email"
                className="block text-xs font-medium text-foreground/80 mb-1.5"
              >
                Email address
              </label>
              <input
                id="login-email"
                name="email"
                type="email"
                required
                aria-invalid={error?.field === "email" || undefined}
                aria-describedby={error?.field === "email" ? "login-error" : undefined}
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="block text-xs font-medium text-foreground/80 mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="login-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  required
                  aria-invalid={error?.field === "password" || undefined}
                  aria-describedby={error?.field === "password" ? "login-error" : undefined}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className={`${inputClass} pr-12`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors text-xs p-1"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 rounded-sm bg-foreground py-2.5 text-sm font-bold text-background transition-colors hover:bg-foreground/90 disabled:cursor-not-allowed disabled:opacity-50 mt-4"
            >
              {loading && (
                <svg className="h-4 w-4 animate-spin text-background" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
              )}
              {loading ? "Logging in…" : "Log in"}
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-muted-foreground">
            Don&apos;t have an account?{" "}
            <Link
              href="/signup"
              className="font-semibold text-foreground hover:underline"
            >
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginPageForm />
    </Suspense>
  );
}
