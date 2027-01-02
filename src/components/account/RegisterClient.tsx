"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { BRAND_CONFIG } from "@/config/brand";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export default function RegisterClient() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [registeredEmail, setRegisteredEmail] = useState("");
  const router = useRouter();

  useEffect(() => {
    let active = true;
    const supabase = createSupabaseBrowserClient();
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (active && session) {
        router.push("/account");
      }
    });
    return () => {
      active = false;
    };
  }, [router]);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");
    setSuccessMsg("");

    if (!fullName.trim() || !email.trim() || !password || !confirmPassword) {
      setErrorMsg("All fields are required.");
      setLoading(false);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setErrorMsg("Please enter a valid email address.");
      setLoading(false);
      return;
    }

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
      const { error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/account`,
          data: {
            full_name: fullName.trim(),
          },
        },
      });

      if (error) {
        setErrorMsg(error.message);
      } else {
        setRegisteredEmail(email.trim());
        setSuccessMsg(
          "Check your email to confirm your account before logging in."
        );
        setFullName("");
        setEmail("");
        setPassword("");
        setConfirmPassword("");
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
          {BRAND_CONFIG.name}
        </h1>
        <p className="font-inter text-sm text-muted">Create your account</p>
      </div>

      {successMsg ? (
        <div className="text-center space-y-6">
          <p className="text-ink font-inter font-medium text-sm leading-relaxed">
            Check your email (
            <span className="font-semibold">{registeredEmail}</span>) to confirm
            your account before logging in.
          </p>
          <div className="pt-4">
            <Link
              href="/account/login"
              className="inline-block bg-plum-noir text-pure-white font-inter font-medium text-[13px] tracking-[2px] uppercase py-3.5 px-8 hover:bg-velvet-noir transition-colors duration-300"
            >
              Sign In
            </Link>
          </div>
        </div>
      ) : (
        <form className="space-y-4" onSubmit={handleRegister}>
          <div>
            <label
              htmlFor="fullName"
              className="block font-inter text-[12px] uppercase tracking-wider text-ink mb-2 font-medium"
            >
              Full Name
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full bg-pure-white border border-ink font-inter text-[15px] p-3 focus:outline-none focus:border-plum-noir transition-colors duration-300 rounded-none text-ink"
              placeholder="Hannah Carter"
            />
          </div>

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
              placeholder="•••••••• (Min 6 characters)"
            />
          </div>

          <div>
            <label
              htmlFor="confirmPassword"
              className="block font-inter text-[12px] uppercase tracking-wider text-ink mb-2 font-medium"
            >
              Confirm Password
            </label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full bg-pure-white border border-ink font-inter text-[15px] p-3 focus:outline-none focus:border-plum-noir transition-colors duration-300 rounded-none text-ink"
              placeholder="••••••••"
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-plum-noir text-pure-white font-inter font-medium text-[13px] tracking-[2px] uppercase py-3.5 hover:bg-velvet-noir transition-colors duration-300 disabled:opacity-50"
            >
              {loading ? "CREATING ACCOUNT..." : "CREATE ACCOUNT"}
            </button>
          </div>

          {errorMsg && (
            <p className="text-red-700 text-sm mt-2 text-center font-inter font-medium">
              {errorMsg}
            </p>
          )}
        </form>
      )}

      <div className="mt-8 pt-6 border-t border-border-pearl text-center">
        <p className="font-inter text-xs text-muted">
          Already have an account?{" "}
          <Link
            href="/account/login"
            className="font-medium text-ink hover:text-plum-noir underline transition-colors"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
