"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export default function AccountLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const supabase = createSupabaseBrowserClient();
      const { error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (authError) {
        setError(authError.message);
      } else {
        router.push("/account");
        router.refresh();
      }
    } catch {
      setError("Unable to sign in right now.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-md px-6 py-20">
      <div className="text-center mb-8">
        <p className="text-[11px] uppercase tracking-[0.24em] text-muted">
          Client Portal
        </p>
        <h1 className="mt-2 font-serif text-4xl font-light text-ink">
          Sign In
        </h1>
      </div>

      <form
        onSubmit={handleLogin}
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
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border border-border-pearl bg-pure-white px-4 py-3 text-sm focus:border-plum-noir focus:outline-none"
        />
        {error ? <p className="text-xs text-plum-noir">{error}</p> : null}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-plum-noir py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-pure-white hover:bg-velvet-noir disabled:opacity-50"
        >
          {loading ? "Signing In..." : "Sign In"}
        </button>
        <div className="flex items-center justify-between pt-2 text-xs text-muted">
          <Link href="/account/reset-password" className="hover:text-plum-noir">
            Forgot password?
          </Link>
          <Link href="/account/register" className="hover:text-plum-noir underline underline-offset-4">
            Create Account
          </Link>
        </div>
      </form>
    </div>
  );
}
