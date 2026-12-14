
"use client";

import { useState } from "react";

import Link from "next/link";

import {
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
} from "lucide-react";

import { authClient } from "@/lib/auth-client";

import AuthShell from "@/components/auth/auth-shell";

export default function SignInPage() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const { data, error: authError } =
        await authClient.signIn.email({
          email: formData.email.trim(),
          password: formData.password,
          rememberMe,
        });

      if (authError) {
        throw new Error(authError.message);
      }

      const { data: sessionData } =
        await authClient.getSession();

      setSuccess(
        `Welcome back, ${sessionData?.user?.name || data?.user?.name || "User"}! You are successfully signed in.`
      );

    } catch (err) {
      setError(
        err.message || "Unable to sign in. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setError("");
    setSuccess("");
    setGoogleLoading(true);

    try {
      const { error: authError } =
        await authClient.signIn.social({
          provider: "google",
          callbackURL: "/",
          errorCallbackURL: "/sign-in",
        });

      if (authError) {
        throw new Error(authError.message);
      }

    } catch (err) {
      setError(
        err.message || "Google sign-in failed."
      );

      setGoogleLoading(false);
    }
  };

  return (
    <AuthShell
      heroImage="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=85"
      heading="Welcome Back to PizzaHub"
      description="Your favorite pizza experiences are just one step away."
    >

      <div className="rounded-2xl border border-[#EDE6DC] bg-white p-6 shadow-[0_8px_30px_rgba(40,37,34,0.05)] sm:p-7">

        {/* Heading */}
        <div className="mb-7">
          <h2 className="text-2xl font-bold tracking-tight text-[#282522]">
            Sign in to your account
          </h2>

          <p className="mt-2 text-sm leading-5 text-[#858078]">
            Enter your email and password to continue to your dashboard.
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-semibold text-[#35312D]"
            >
              Email address
            </label>

            <div className="relative">

              <Mail
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9A948C]"
              />

              <input
                id="email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@pizzahub.com"
                autoComplete="email"
                required
                className="h-12 w-full rounded-lg border border-[#DDD7CE] bg-white pl-10 pr-4 text-sm text-[#282522] outline-none transition placeholder:text-[#A7A098] focus:border-[#B92F20] focus:ring-2 focus:ring-[#B92F20]/10"
              />

            </div>
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-semibold text-[#35312D]"
            >
              Password
            </label>

            <div className="relative">

              <LockKeyhole
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9A948C]"
              />

              <input
                id="password"
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                autoComplete="current-password"
                required
                className="h-12 w-full rounded-lg border border-[#DDD7CE] bg-white pl-10 pr-12 text-sm text-[#282522] outline-none transition placeholder:text-[#A7A098] focus:border-[#B92F20] focus:ring-2 focus:ring-[#B92F20]/10"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={
                  showPassword
                    ? "Hide password"
                    : "Show password"
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8D877F] hover:text-[#282522]"
              >
                {showPassword ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}
              </button>

            </div>
          </div>

          {/* Remember Me */}
          <div className="flex items-center">

            <label className="flex cursor-pointer items-center gap-2 text-sm text-[#625D56]">

              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(event) =>
                  setRememberMe(event.target.checked)
                }
                className="h-4 w-4 accent-[#B92F20]"
              />

              Remember me

            </label>

          </div>

          {/* Error */}
          {error && (
            <div
              role="alert"
              className="rounded-lg border border-red-200 bg-red-50 px-3 py-3 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          {/* Success */}
          {success && (
            <div
              role="status"
              className="rounded-lg border border-green-200 bg-green-50 px-3 py-3 text-sm text-green-700"
            >
              {success}
            </div>
          )}

          {/* Sign In Button */}
          <button
            type="submit"
            disabled={loading || googleLoading}
            className="flex h-12 w-full items-center justify-center rounded-lg bg-[#B92F20] text-sm font-semibold text-white transition hover:bg-[#9F261B] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Signing In..." : "Sign In"}
          </button>

        </form>

        {/* Divider */}
        <div className="my-6 flex items-center gap-3">

          <div className="h-px flex-1 bg-[#EAE4DC]" />

          <span className="text-xs text-[#999188]">
            Or continue with
          </span>

          <div className="h-px flex-1 bg-[#EAE4DC]" />

        </div>

        {/* Google Sign In */}
        <button
          type="button"
          onClick={handleGoogleSignIn}
          disabled={loading || googleLoading}
          className="flex h-12 w-full items-center justify-center gap-3 rounded-lg border border-[#DDD7CE] bg-white text-sm font-semibold text-[#393530] transition hover:bg-[#FAF8F5] disabled:opacity-60"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 48 48"
            aria-hidden="true"
          >
            <path
              fill="#EA4335"
              d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
            />
            <path
              fill="#4285F4"
              d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.74 7.18l7.73 6C44.43 37.79 46.98 31.76 46.98 24.55z"
            />
            <path
              fill="#FBBC05"
              d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.28-3.13.78-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.88.93 7.55 2.56 10.78l7.97-6.19z"
            />
            <path
              fill="#34A853"
              d="M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.73-6c-2.14 1.44-4.88 2.3-8.18 2.3-6.26 0-11.57-4.22-13.46-9.94l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
            />
          </svg>

          {googleLoading
            ? "Connecting to Google..."
            : "Continue with Google"}

        </button>

        {/* Sign Up Link */}
        <p className="mt-7 text-center text-sm text-[#77716A]">

          Don&apos;t have an account?

          <Link
            href="/sign-up"
            className="ml-1 font-semibold text-[#B92F20] hover:underline"
          >
            Create an account
          </Link>

        </p>

      </div>

    </AuthShell>
  );
}
