"use client";

import { useState } from "react";
import Link from "next/link";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export default function ResetPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setMessage(null);
    try {
      const supabase = createSupabaseBrowserClient();
      const { error: authError } = await supabase.auth.resetPasswordForEmail(email);
      if (authError) {
        setError(authError.message);
      } else {
        setMessage("Password reset link sent. Please check your inbox.");
      }
    } catch {
      setError("Unable to send reset email right now.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-md px-6 py-20">
      <div className="text-center mb-8">
        <p className="text-[11px] uppercase tracking-[0.24em] text-muted">
          Account Recovery
        </p>
        <h1 className="mt-2 font-serif text-4xl font-light text-ink">
          Reset Password
        </h1>
      </div>

      <form
        onSubmit={handleReset}
        className="border border-border-pearl bg-pearl p-7 space-y-4"
      >
        <input
          required
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border border-border-pearl bg-pure-white px-4 py-3 text-sm focus:border-plum-noir focus:outline-none"
        />
        {error ? <p className="text-xs text-plum-noir">{error}</p> : null}
        {message ? <p className="text-xs text-plum-noir font-medium">{message}</p> : null}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-plum-noir py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-pure-white hover:bg-velvet-noir disabled:opacity-50"
        >
          {loading ? "Sending..." : "Send Reset Link"}
        </button>
        <p className="pt-2 text-center text-xs text-muted">
          <Link href="/account/login" className="text-plum-noir underline underline-offset-4">
            Back to Sign In
          </Link>
        </p>
      </form>
    </div>
  );
}
