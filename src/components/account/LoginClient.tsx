"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { BRAND_CONFIG } from "@/config/brand";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export default function LoginClient() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const [unconfirmedEmail, setUnconfirmedEmail] = useState("");
  const [resendLoading, setResendLoading] = useState(false);
  const [resendMsg, setResendMsg] = useState("");

  const [showReset, setShowReset] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [resetLoading, setResetLoading] = useState(false);
  const [resetMsg, setResetMsg] = useState("");
  const [resetError, setResetError] = useState("");

  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectRaw = searchParams.get("redirect") || "/account";
  const redirect =
    redirectRaw.startsWith("/") && !redirectRaw.startsWith("//")
      ? redirectRaw
      : "/account";

  useEffect(() => {
    let active = true;
    const supabase = createSupabaseBrowserClient();
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (active && session) {
        router.push(redirect);
      }
    });
    return () => {
      active = false;
    };
  }, [router, redirect]);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");
    setUnconfirmedEmail("");
    setResendMsg("");

    try {
      const supabase = createSupabaseBrowserClient();
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        if (error.message.includes("Email not confirmed")) {
          setErrorMsg(
            "Please confirm your email before logging in. Check your inbox for the confirmation link."
          );
          setUnconfirmedEmail(email);
        } else {
          setErrorMsg(error.message);
        }
      } else if (data.session) {
        router.push(redirect);
        router.refresh();
      }
    } catch {
      setErrorMsg("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleResendConfirmation = async () => {
    setResendLoading(true);
    setResendMsg("");
    setErrorMsg("");

    try {
      const supabase = createSupabaseBrowserClient();
      const { error } = await supabase.auth.resend({
        type: "signup",
        email: unconfirmedEmail,
      });

      if (error) {
        setErrorMsg(error.message);
      } else {
        setResendMsg("Confirmation email sent! Please check your inbox.");
      }
    } catch {
      setErrorMsg("Failed to resend confirmation email. Please try again.");
    } finally {
      setResendLoading(false);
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
        redirectTo: `${window.location.origin}/account/reset-password`,
      });

      if (error) {
        setResetError(error.message);
      } else {
        setResetMsg(
          "If an account exists with this email, a reset link has been sent."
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
    <div className="max-w-md w-full bg-pure-white p-8 sm:p-10 border border-border-pearl shadow-sm rounded-none">
      <div className="text-center mb-8">
        <h1 className="font-cormorant text-[28px] font-normal tracking-[0.2em] text-ink uppercase mb-2">
          {BRAND_CONFIG.name}
        </h1>
        <p className="font-inter text-sm text-muted">
          {showReset ? "Reset your password" : "Sign in to your account"}
        </p>
      </div>

      {showReset ? (
        <div className="space-y-6">
          <form className="space-y-6" onSubmit={handleResetPassword}>
            <div>
              <label
                htmlFor="resetEmail"
                className="block font-inter text-[12px] uppercase tracking-wider text-ink mb-2 font-medium"
              >
                Email
              </label>
              <input
                id="resetEmail"
                name="resetEmail"
                type="email"
                required
                value={resetEmail}
                onChange={(e) => setResetEmail(e.target.value)}
                className="w-full bg-pure-white border border-ink font-inter text-[15px] p-3 focus:outline-none focus:border-plum-noir transition-colors duration-300 rounded-none text-ink"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <button
                type="submit"
                disabled={resetLoading}
                className="w-full bg-plum-noir text-pure-white font-inter font-medium text-[13px] tracking-[2px] uppercase py-3.5 hover:bg-velvet-noir transition-colors duration-300 disabled:opacity-50"
              >
                {resetLoading ? "SENDING..." : "SEND RESET LINK"}
              </button>
            </div>

            {resetError && (
              <p className="text-red-700 text-sm mt-2 text-center font-inter font-medium">
                {resetError}
              </p>
            )}
            {resetMsg && (
              <p className="text-plum-noir text-sm mt-2 text-center font-inter font-medium">
                {resetMsg}
              </p>
            )}
          </form>

          <div className="mt-4 text-center">
            <button
              type="button"
              onClick={() => {
                setShowReset(false);
                setResetError("");
                setResetMsg("");
                setResetEmail("");
              }}
              className="font-inter text-[11px] text-muted hover:text-plum-noir underline transition-colors"
            >
              Back to Sign In
            </button>
          </div>
        </div>
      ) : (
        <>
          <form className="space-y-6" onSubmit={handleSignIn}>
            <div>
              <label
                htmlFor="email"
                className="block font-inter text-[12px] uppercase tracking-wider text-ink mb-2 font-medium"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-pure-white border border-ink font-inter text-[15px] p-3 focus:outline-none focus:border-plum-noir transition-colors duration-300 rounded-none text-ink"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block font-inter text-[12px] uppercase tracking-wider text-ink mb-2 font-medium"
              >
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-pure-white border border-ink font-inter text-[15px] p-3 focus:outline-none focus:border-plum-noir transition-colors duration-300 rounded-none text-ink"
                placeholder="••••••••"
              />
            </div>

            <div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-plum-noir text-pure-white font-inter font-medium text-[13px] tracking-[2px] uppercase py-3.5 hover:bg-velvet-noir transition-colors duration-300 disabled:opacity-50"
              >
                {loading ? "SIGNING IN..." : "SIGN IN"}
              </button>
            </div>

            {errorMsg && (
              <p className="text-red-700 text-sm mt-2 text-center font-inter font-medium">
                {errorMsg}
              </p>
            )}

            {unconfirmedEmail && !resendMsg && (
              <div className="mt-4 text-center">
                <button
                  type="button"
                  onClick={handleResendConfirmation}
                  disabled={resendLoading}
                  className="text-ink font-inter font-medium text-[12px] uppercase tracking-wider underline hover:text-plum-noir transition-colors disabled:opacity-50"
                >
                  {resendLoading ? "Sending..." : "Resend confirmation email"}
                </button>
              </div>
            )}

            {resendMsg && (
              <p className="text-plum-noir text-sm mt-4 text-center font-inter font-medium">
                {resendMsg}
              </p>
            )}
          </form>

          <div className="mt-4 text-center">
            <button
              type="button"
              onClick={() => setShowReset(true)}
              className="font-inter text-[11px] text-muted hover:text-plum-noir underline transition-colors"
            >
              Forgot Password?
            </button>
          </div>

          <div className="mt-8 pt-6 border-t border-border-pearl text-center space-y-4">
            <p className="font-inter text-xs text-muted">
              Don&apos;t have an account?{" "}
              <Link
                href={
                  redirect !== "/account"
                    ? `/account/register?redirect=${encodeURIComponent(redirect)}`
                    : "/account/register"
                }
                className="font-medium text-ink hover:text-plum-noir underline transition-colors"
              >
                Create one
              </Link>
            </p>
            <p className="font-inter text-xs">
              <Link
                href="/shop"
                className="font-medium text-muted hover:text-plum-noir transition-colors uppercase tracking-wider text-[10px]"
              >
                Continue as Guest
              </Link>
            </p>
          </div>
        </>
      )}
    </div>
  );
}
