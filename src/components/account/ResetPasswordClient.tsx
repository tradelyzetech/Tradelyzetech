"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export default function ResetPasswordClient() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [isRecoveryFlow, setIsRecoveryFlow] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const supabase = createSupabaseBrowserClient();
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY") {
        setIsRecoveryFlow(true);
        setCheckingAuth(false);
      }
    });

    const timer = setTimeout(() => {
      setCheckingAuth(false);
    }, 1200);

    return () => {
      clearTimeout(timer);
      subscription.unsubscribe();
    };
  }, []);

  const handleRequestReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");
    setSuccessMsg("");

    try {
      const supabase = createSupabaseBrowserClient();
      const { error } = await supabase.auth.resetPasswordForEmail(
        email.trim(),
        {
          redirectTo: `${window.location.origin}/account/reset-password`,
        }
      );

      if (error) {
        setErrorMsg(error.message);
      } else {
        setSuccessMsg(
          "If an account exists with this email, a password reset link has been sent."
        );
        setEmail("");
      }
    } catch {
      setErrorMsg("Unable to send reset email right now.");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");
    setSuccessMsg("");

    if (password.length < 6) {
      setErrorMsg("Password must be at least 6 characters long.");
      setLoading(false);
      return;
    }

    if (password !== confirmPassword) {
      setErrorMsg("Passwords do not match.");
      setLoading(false);
      return;
    }

    try {
      const supabase = createSupabaseBrowserClient();
      const { error } = await supabase.auth.updateUser({ password });

      if (error) {
        setErrorMsg(error.message);
      } else {
        setSuccessMsg("Password updated successfully! Redirecting to login...");
        setTimeout(() => {
          router.push("/account/login");
        }, 2500);
      }
    } catch {
      setErrorMsg("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md w-full bg-pure-white p-8 sm:p-10 border border-border-pearl shadow-sm rounded-none">
      <div className="text-center mb-8">
        <h1 className="font-cormorant text-[28px] font-normal tracking-[0.2em] text-ink uppercase mb-2">
          Reset Password
        </h1>
        <p className="font-inter text-sm text-muted">
          {isRecoveryFlow
            ? "Enter your new password below."
            : "Enter your email to receive a password reset link."}
        </p>
      </div>

      {checkingAuth ? (
        <div className="text-center text-muted font-inter text-sm mt-8 mb-8 animate-pulse">
          Checking session...
        </div>
      ) : isRecoveryFlow ? (
        <form className="space-y-6" onSubmit={handleUpdatePassword}>
          <div>
            <label
              htmlFor="password"
              className="block font-inter text-[12px] uppercase tracking-wider text-ink mb-2 font-medium"
            >
              New Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-pure-white border border-ink font-inter text-[15px] p-3 focus:outline-none focus:border-plum-noir transition-colors duration-300 rounded-none text-ink"
              placeholder="••••••••"
            />
          </div>

          <div>
            <label
              htmlFor="confirmPassword"
              className="block font-inter text-[12px] uppercase tracking-wider text-ink mb-2 font-medium"
            >
              Confirm New Password
            </label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              required
              minLength={6}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full bg-pure-white border border-ink font-inter text-[15px] p-3 focus:outline-none focus:border-plum-noir transition-colors duration-300 rounded-none text-ink"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-plum-noir text-pure-white font-inter font-medium text-[13px] tracking-[2px] uppercase py-3.5 hover:bg-velvet-noir transition-colors duration-300 disabled:opacity-50"
          >
            {loading ? "UPDATING..." : "UPDATE PASSWORD"}
          </button>

          {errorMsg && (
            <p className="text-red-700 text-sm mt-2 text-center font-inter font-medium">
              {errorMsg}
            </p>
          )}
          {successMsg && (
            <p className="text-plum-noir text-sm mt-2 text-center font-inter font-medium">
              {successMsg}
            </p>
          )}
        </form>
      ) : (
        <form className="space-y-6" onSubmit={handleRequestReset}>
          <div>
            <label
              htmlFor="email"
              className="block font-inter text-[12px] uppercase tracking-wider text-ink mb-2 font-medium"
            >
              Email Address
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

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-plum-noir text-pure-white font-inter font-medium text-[13px] tracking-[2px] uppercase py-3.5 hover:bg-velvet-noir transition-colors duration-300 disabled:opacity-50"
          >
            {loading ? "SENDING..." : "SEND RESET LINK"}
          </button>

          {errorMsg && (
            <p className="text-red-700 text-sm mt-2 text-center font-inter font-medium">
              {errorMsg}
            </p>
          )}
          {successMsg && (
            <p className="text-plum-noir text-sm mt-2 text-center font-inter font-medium">
              {successMsg}
            </p>
          )}

          <p className="pt-2 text-center font-inter text-xs text-muted">
            <Link
              href="/account/login"
              className="text-ink hover:text-plum-noir underline underline-offset-4"
            >
              Back to Sign In
            </Link>
          </p>
        </form>
      )}
    </div>
  );
}
