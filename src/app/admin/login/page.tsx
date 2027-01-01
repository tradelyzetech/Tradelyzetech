"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock } from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export default function AdminLoginPage() {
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
        return;
      }

      const verifyRes = await fetch("/api/admin/verify");
      if (!verifyRes.ok) {
        await supabase.auth.signOut();
        setError("This account does not have admin access.");
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("Unable to sign in right now.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-svh items-center justify-center px-6 py-20">
      <div className="w-full max-w-md border border-border-pearl bg-pure-white p-8 shadow-sm">
        <div className="text-center mb-8">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-plum-noir text-pure-white">
            <Lock className="h-5 w-5" />
          </div>
          <h1 className="font-serif text-3xl text-ink">
            {BRAND_CONFIG.name} Admin
          </h1>
          <p className="mt-1 text-xs uppercase tracking-[0.18em] text-muted">
            Authorized Atelier Access
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <input
            required
            type="email"
            placeholder="Admin Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-border-pearl px-4 py-3 text-sm focus:border-plum-noir focus:outline-none"
          />
          <input
            required
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border border-border-pearl px-4 py-3 text-sm focus:border-plum-noir focus:outline-none"
          />
          {error ? <p className="text-xs text-plum-noir">{error}</p> : null}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-plum-noir py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-pure-white hover:bg-velvet-noir disabled:opacity-50"
          >
            {loading ? "Verifying..." : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}
