"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BRAND_CONFIG } from "@/config/brand";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export default function AdminResetPasswordPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [isRecoveryFlow, setIsRecoveryFlow] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);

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
    }, 1500);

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
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/admin/reset-password`,
      });
      if (error) {
        setErrorMsg(error.message);
      } else {
        setSuccessMsg(
          "If an admin account exists with this email, reset instructions have been sent."
        );
        setEmail("");
      }
    } catch {
      setErrorMsg("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");
    setSuccessMsg("");

    if (password.length < 8) {
      setErrorMsg("Password must be at least 8 characters.");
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
          router.push("/admin/login");
        }, 2500);
      }
    } catch {
      setErrorMsg("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-svh items-center justify-center bg-pearl p-6">
      <div className="flex w-full max-w-md flex-col items-center rounded-lg border border-border-pearl bg-pure-white p-8 shadow-xl sm:p-10">
        <h1 className="text-center font-serif text-[32px] font-normal uppercase leading-none tracking-wide text-ink">
          {BRAND_CONFIG.name}
        </h1>
        <p className="mt-2.5 mb-8 text-center text-[12px] font-semibold uppercase tracking-[2px] text-plum-noir">
          Reset Password
        </p>

        {checkingAuth ? (
          <div className="my-8 flex flex-col items-center gap-3 text-center">
            <span className="h-6 w-6 animate-spin rounded-full border-2 border-plum-noir border-t-transparent" />
            <p className="text-[12px] uppercase tracking-[1.5px] text-muted">
              Verifying recovery link...
            </p>
          </div>
        ) : isRecoveryFlow ? (
          <form onSubmit={handleUpdatePassword} className="w-full space-y-5">
            {errorMsg ? (
              <div className="rounded border border-plum-noir/25 bg-pearl px-3 py-2.5 text-center text-[13px] text-plum-noir">
                {errorMsg}
              </div>
            ) : null}
            {successMsg ? (
              <div className="rounded border border-plum-noir/30 bg-plum-noir/5 px-3 py-2.5 text-center text-[13px] font-medium text-plum-noir">
                {successMsg}
              </div>
            ) : null}

            <div className="flex flex-col space-y-1.5">
              <label
                htmlFor="password"
                className="text-[11px] font-semibold uppercase tracking-wider text-muted"
              >
                New Password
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

            <div className="flex flex-col space-y-1.5">
              <label
                htmlFor="confirmPassword"
                className="text-[11px] font-semibold uppercase tracking-wider text-muted"
              >
                Confirm New Password
              </label>
              <input
                id="confirmPassword"
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-md border border-border-pearl bg-pearl/40 px-4 py-3 text-[13px] tracking-wide text-ink transition-all placeholder:text-muted/50 focus:border-plum-noir focus:bg-pure-white focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center rounded-md bg-plum-noir py-3.5 text-[12px] font-semibold uppercase tracking-[2px] text-pure-white shadow-md transition-all duration-300 hover:bg-velvet-noir hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? (
                <span className="h-5 w-5 animate-spin rounded-full border-2 border-pure-white border-t-transparent" />
              ) : (
                "Update Password"
              )}
            </button>
          </form>
        ) : (
          <form onSubmit={handleRequestReset} className="w-full space-y-5">
            <p className="text-center text-[13px] leading-relaxed text-muted">
              Enter your administrator email to receive a secure password reset
              link.
            </p>
            {errorMsg ? (
              <div className="rounded border border-plum-noir/25 bg-pearl px-3 py-2.5 text-center text-[13px] text-plum-noir">
                {errorMsg}
              </div>
            ) : null}
            {successMsg ? (
              <div className="rounded border border-plum-noir/30 bg-plum-noir/5 px-3 py-2.5 text-center text-[13px] font-medium text-plum-noir">
                {successMsg}
              </div>
            ) : null}

            <div className="flex flex-col space-y-1.5">
              <label
                htmlFor="email"
                className="text-[11px] font-semibold uppercase tracking-wider text-muted"
              >
                Admin Email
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

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center rounded-md bg-plum-noir py-3.5 text-[12px] font-semibold uppercase tracking-[2px] text-pure-white shadow-md transition-all duration-300 hover:bg-velvet-noir hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? (
                <span className="h-5 w-5 animate-spin rounded-full border-2 border-pure-white border-t-transparent" />
              ) : (
                "Send Reset Link"
              )}
            </button>
          </form>
        )}

        <Link
          href="/admin/login"
          className="mt-6 text-center text-[12px] text-muted underline underline-offset-4 transition-colors hover:text-plum-noir"
        >
          Back to Admin Login
        </Link>
      </div>
    </div>
  );
}
