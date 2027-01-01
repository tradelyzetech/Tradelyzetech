"use client";

import { useState } from "react";
import Link from "next/link";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export default function AdminResetPasswordPage() {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg(null);
    setError(null);
    const supabase = createSupabaseBrowserClient();
    const { error: err } = await supabase.auth.resetPasswordForEmail(email);
    if (err) setError(err.message);
    else setMsg("Reset instructions sent to your email.");
  };

  return (
    <div className="flex min-h-svh items-center justify-center px-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md border border-border-pearl bg-pure-white p-8 space-y-4"
      >
        <h1 className="font-serif text-3xl text-ink text-center">
          Admin Password Reset
        </h1>
        <input
          required
          type="email"
          placeholder="Admin Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border border-border-pearl px-4 py-3 text-sm focus:border-plum-noir focus:outline-none"
        />
        {error ? <p className="text-xs text-plum-noir">{error}</p> : null}
        {msg ? <p className="text-xs text-plum-noir font-medium">{msg}</p> : null}
        <button
          type="submit"
          className="w-full bg-plum-noir py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-pure-white hover:bg-velvet-noir"
        >
          Send Reset Link
        </button>
        <Link
          href="/admin/login"
          className="block text-center text-xs text-muted underline underline-offset-4"
        >
          Back to Admin Login
        </Link>
      </form>
    </div>
  );
}
