"use client";

import { useState } from "react";
import Link from "next/link";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export default function AccountRegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setMessage(null);
    try {
      const supabase = createSupabaseBrowserClient();
      const { error: authError } = await supabase.auth.signUp({
        email,
        password,
      });
      if (authError) {
        setError(authError.message);
      } else {
        setMessage("Account created! Please check your email to verify your address.");
      }
    } catch {
      setError("Unable to register right now.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-md px-6 py-20">
      <div className="text-center mb-8">
        <p className="text-[11px] uppercase tracking-[0.24em] text-muted">
          Join the Atelier
        </p>
        <h1 className="mt-2 font-serif text-4xl font-light text-ink">
          Create Account
        </h1>
      </div>

      <form
        onSubmit={handleRegister}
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
        <input
          required
          minLength={6}
          type="password"
          placeholder="Password (min 6 characters)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border border-border-pearl bg-pure-white px-4 py-3 text-sm focus:border-plum-noir focus:outline-none"
        />
        {error ? <p className="text-xs text-plum-noir">{error}</p> : null}
        {message ? <p className="text-xs text-plum-noir font-medium">{message}</p> : null}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-plum-noir py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-pure-white hover:bg-velvet-noir disabled:opacity-50"
        >
          {loading ? "Creating..." : "Create Account"}
        </button>
        <p className="pt-2 text-center text-xs text-muted">
          Already have an account?{" "}
          <Link href="/account/login" className="text-plum-noir underline underline-offset-4">
            Sign In
          </Link>
        </p>
      </form>
    </div>
  );
}
