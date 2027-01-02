"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { BRAND_CONFIG } from "@/config/brand";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

function AdminLoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const unauthorizedError =
    searchParams.get("error") === "unauthorized"
      ? "Access denied. This account does not have administrator privileges."
      : "";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const [showReset, setShowReset] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [resetLoading, setResetLoading] = useState(false);
  const [resetMsg, setResetMsg] = useState("");
  const [resetError, setResetError] = useState("");

  const displayedError = errorMsg || unauthorizedError;

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSubmitting(true);

    try {
      const supabase = createSupabaseBrowserClient();
      const { error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (authError) {
        setErrorMsg("Invalid email or password.");
        return;
      }

      const verifyRes = await fetch("/api/admin/verify");
      if (!verifyRes.ok) {
        await supabase.auth.signOut();
        setErrorMsg("Access denied. This account does not have admin access.");
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setErrorMsg("An unexpected error occurred. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setResetLoading(true);
    setResetError("");
    setResetMsg("");

    try {
      const supabase = createSupabaseBrowserClient();
      const { error } = await supabase.auth.resetPasswordForEmail(resetEmail, {
        redirectTo: `${window.location.origin}/admin/reset-password`,
      });
      if (error) {
        setResetError(error.message);
      } else {
        setResetMsg(
          "If an admin account exists with this email, a reset link has been sent."
        );
        setResetEmail("");
      }
    } catch {
      setResetError("An unexpected error occurred. Please try again.");
    } finally {
      setResetLoading(false);
    }
  };

  return (
    <div className="flex min-h-svh items-center justify-center bg-pearl p-6">
      <div className="flex w-full max-w-md flex-col items-center rounded-lg border border-border-pearl bg-pure-white p-8 shadow-xl sm:p-10">
        <h1 className="text-center font-serif text-[32px] font-normal uppercase leading-none tracking-wide text-ink">
          {BRAND_CONFIG.name}
        </h1>
        <p className="mt-2.5 mb-8 text-center text-[12px] font-semibold uppercase tracking-[2px] text-plum-noir">
          {showReset ? "Reset Password" : "Admin Panel"}
        </p>

        {showReset ? (
          <div className="w-full">
            <form onSubmit={handleResetPassword} className="w-full space-y-5">
              {resetError ? (
                <div className="rounded border border-plum-noir/25 bg-pearl px-3 py-2.5 text-center text-[13px] text-plum-noir">
                  {resetError}
                </div>
              ) : null}
              {resetMsg ? (
                <div className="rounded border border-plum-noir/30 bg-plum-noir/5 px-3 py-2.5 text-center text-[13px] font-medium text-plum-noir">
                  {resetMsg}
                </div>
              ) : null}

              <div className="flex flex-col space-y-1.5">
                <label
                  htmlFor="resetEmail"
                  className="text-[11px] font-semibold uppercase tracking-wider text-muted"
                >
                  Email Address
                </label>
                <input
                  id="resetEmail"
                  type="email"
                  required
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  placeholder={BRAND_CONFIG.contact.email}
                  className="w-full rounded-md border border-border-pearl bg-pearl/40 px-4 py-3 text-[13px] tracking-wide text-ink transition-all placeholder:text-muted/50 focus:border-plum-noir focus:bg-pure-white focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={resetLoading}
                className="flex w-full items-center justify-center rounded-md bg-plum-noir py-3.5 text-[12px] font-semibold uppercase tracking-[2px] text-pure-white shadow-md transition-all duration-300 hover:bg-velvet-noir hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
              >
                {resetLoading ? (
                  <span className="h-5 w-5 animate-spin rounded-full border-2 border-pure-white border-t-transparent" />
                ) : (
                  "Send Reset Link"
                )}
              </button>
            </form>

            <div className="mt-5 text-center">
              <button
                type="button"
                onClick={() => {
                  setShowReset(false);
                  setResetError("");
                  setResetMsg("");
                  setResetEmail("");
                }}
                className="text-[12px] text-muted underline underline-offset-4 transition-colors hover:text-plum-noir"
              >
                Back to Sign In
              </button>
            </div>
          </div>
        ) : (
          <>
            <form onSubmit={handleLogin} className="w-full space-y-5">
              {displayedError ? (
                <div className="rounded border border-plum-noir/25 bg-pearl px-3 py-2.5 text-center text-[13px] text-plum-noir">
                  {displayedError}
                </div>
              ) : null}

              <div className="flex flex-col space-y-1.5">
                <label
                  htmlFor="email"
                  className="text-[11px] font-semibold uppercase tracking-wider text-muted"
                >
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={BRAND_CONFIG.contact.email}
                  className="w-full rounded-md border border-border-pearl bg-pearl/40 px-4 py-3 text-[13px] tracking-wide text-ink transition-all placeholder:text-muted/50 focus:border-plum-noir focus:bg-pure-white focus:outline-none"
                />
              </div>

              <div className="flex flex-col space-y-1.5">
                <label
                  htmlFor="password"
                  className="text-[11px] font-semibold uppercase tracking-wider text-muted"
                >
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-md border border-border-pearl bg-pearl/40 px-4 py-3 text-[13px] tracking-wide text-ink transition-all placeholder:text-muted/50 focus:border-plum-noir focus:bg-pure-white focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="flex w-full items-center justify-center rounded-md bg-plum-noir py-3.5 text-[12px] font-semibold uppercase tracking-[2px] text-pure-white shadow-md transition-all duration-300 hover:bg-velvet-noir hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
              >
                {submitting ? (
                  <span className="h-5 w-5 animate-spin rounded-full border-2 border-pure-white border-t-transparent" />
                ) : (
                  "Sign In"
                )}
              </button>
            </form>

            <div className="mt-5 flex w-full items-center justify-between text-[12px]">
              <button
                type="button"
                onClick={() => setShowReset(true)}
                className="text-muted underline underline-offset-4 transition-colors hover:text-plum-noir"
              >
                Forgot Password?
              </button>
              <Link
                href="/"
                className="text-muted transition-colors hover:text-plum-noir"
              >
                Storefront →
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-svh items-center justify-center bg-pearl">
          <div className="h-7 w-7 animate-spin rounded-full border-2 border-plum-noir border-t-transparent" />
        </div>
      }
    >
      <AdminLoginForm />
    </Suspense>
  );
}
