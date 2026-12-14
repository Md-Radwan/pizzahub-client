
"use client";

import { useState } from "react";

import Link from "next/link";

import {
  UserRound,
  Store,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ImagePlus,
  CheckCircle2,
} from "lucide-react";

import { authClient } from "@/lib/auth-client";

import AuthShell from "@/components/auth/auth-shell";

const PasswordRequirement = ({
  valid,
  children,
}) => (
  <div
    className={`flex items-center gap-1.5 text-[11px] ${
      valid ? "text-[#56805A]" : "text-[#999188]"
    }`}
  >
    <CheckCircle2 size={13} />
    {children}
  </div>
);

export default function SignUpPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    image: "",
    password: "",
    role: "customer",
  });

  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const hasMinLength = formData.password.length >= 6;
  const hasUppercase = /[A-Z]/.test(formData.password);
  const hasLowercase = /[a-z]/.test(formData.password);

  const passwordValid =
    hasMinLength &&
    hasUppercase &&
    hasLowercase;

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleRoleChange = (role) => {
    setFormData((previous) => ({
      ...previous,
      role,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setSuccess("");

    if (!passwordValid) {
      setError(
        "Please fulfill all password requirements."
      );

      return;
    }

    setLoading(true);

    try {
      const { data, error: authError } =
        await authClient.signUp.email({
          name: formData.name.trim(),
          email: formData.email.trim(),
          password: formData.password,
          image: formData.image.trim() || undefined,
          role: formData.role,
        });

      if (authError) {
        throw new Error(authError.message);
      }

      const { data: sessionData } =
        await authClient.getSession();

      const userName =
        sessionData?.user?.name ||
        data?.user?.name ||
        formData.name;

      setSuccess(
        `Welcome to PizzaHub, ${userName}! Your ${formData.role} account has been created successfully.`
      );

    } catch (err) {
      setError(
        err.message || "Unable to create your account."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignUp = async () => {
    setError("");
    setSuccess("");
    setGoogleLoading(true);

    try {
      const { error: authError } =
        await authClient.signIn.social({
          provider: "google",
          callbackURL: "/",
          errorCallbackURL: "/sign-up",
        });

      if (authError) {
        throw new Error(authError.message);
      }

    } catch (err) {
      setError(
        err.message || "Google registration failed."
      );

      setGoogleLoading(false);
    }
  };

  return (
    <AuthShell
      heroImage="https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=1200&q=85"
      heading="Join the PizzaHub Community"
      description="Order fresh brick-oven pizzas from neighborhood kitchens or grow your own pizzeria storefront online."
      footerText="Free for Customers · Flexible Vendor Plans"
    >

      <div className="rounded-2xl border border-[#EDE6DC] bg-white p-5 shadow-[0_8px_30px_rgba(40,37,34,0.05)] sm:p-6">

        {/* Heading */}
        <div className="mb-5">

          <h2 className="text-2xl font-bold tracking-tight text-[#282522]">
            Create Your Account
          </h2>

          <p className="mt-1 text-xs leading-5 text-[#858078]">
            Select your account type and fill in your details to get started.
          </p>

        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >

          {/* Account Role */}
          <div>

            <label className="mb-2 block text-xs font-semibold text-[#35312D]">
              Account Role <span className="text-[#B92F20]">*</span>
            </label>

            <div className="grid grid-cols-2 gap-3">

              {/* Customer */}
              <button
                type="button"
                aria-pressed={formData.role === "customer"}
                onClick={() => handleRoleChange("customer")}
                className={`rounded-xl border p-3 text-left transition ${
                  formData.role === "customer"
                    ? "border-[#B92F20] bg-[#FFF4F1] ring-1 ring-[#B92F20]/20"
                    : "border-[#E5DED4] hover:border-[#C8BDB0]"
                }`}
              >

                <div className="mb-2 flex items-center justify-between">

                  <UserRound
                    size={19}
                    className={
                      formData.role === "customer"
                        ? "text-[#B92F20]"
                        : "text-[#817A71]"
                    }
                  />

                  {formData.role === "customer" && (
                    <CheckCircle2
                      size={16}
                      className="text-[#B92F20]"
                    />
                  )}

                </div>

                <p className="text-sm font-semibold text-[#282522]">
                  Customer
                </p>

                <p className="mt-1 text-[10px] leading-4 text-[#817A71]">
                  Discover and order delicious pizzas.
                </p>

              </button>

              {/* Vendor */}
              <button
                type="button"
                aria-pressed={formData.role === "vendor"}
                onClick={() => handleRoleChange("vendor")}
                className={`rounded-xl border p-3 text-left transition ${
                  formData.role === "vendor"
                    ? "border-[#B92F20] bg-[#FFF4F1] ring-1 ring-[#B92F20]/20"
                    : "border-[#E5DED4] hover:border-[#C8BDB0]"
                }`}
              >

                <div className="mb-2 flex items-center justify-between">

                  <Store
                    size={19}
                    className={
                      formData.role === "vendor"
                        ? "text-[#B92F20]"
                        : "text-[#817A71]"
                    }
                  />

                  {formData.role === "vendor" && (
                    <CheckCircle2
                      size={16}
                      className="text-[#B92F20]"
                    />
                  )}

                </div>

                <p className="text-sm font-semibold text-[#282522]">
                  Vendor / Owner
                </p>

                <p className="mt-1 text-[10px] leading-4 text-[#817A71]">
                  Manage your restaurant and pizza menu.
                </p>

              </button>

            </div>

          </div>

          {/* Name and Email */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

            <div>

              <label
                htmlFor="name"
                className="mb-1.5 block text-xs font-semibold text-[#35312D]"
              >
                Full Name <span className="text-[#B92F20]">*</span>
              </label>

              <input
                id="name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your full name"
                autoComplete="name"
                required
                className="text-black h-11 w-full rounded-lg border border-[#DDD7CE] px-3 text-sm outline-none transition placeholder:text-[#A7A098] focus:border-[#B92F20] focus:ring-2 focus:ring-[#B92F20]/10"
              />

            </div>

            <div>

              <label
                htmlFor="email"
                className="mb-1.5 block text-xs font-semibold text-[#35312D]"
              >
                Email Address <span className="text-[#B92F20]">*</span>
              </label>

              <input
                id="email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                autoComplete="email"
                required
                className="text-black h-11 w-full rounded-lg border border-[#DDD7CE] px-3 text-sm outline-none transition placeholder:text-[#A7A098] focus:border-[#B92F20] focus:ring-2 focus:ring-[#B92F20]/10"
              />

            </div>

          </div>

          {/* Profile Image */}
          <div>

            <div className="mb-1.5 flex items-center justify-between">

              <label
                htmlFor="image"
                className="text-xs font-semibold text-[#35312D]"
              >
                Profile Image URL
                <span className="ml-1 font-normal text-[#999188]">
                  (Optional)
                </span>
              </label>

              <button
                type="button"
                onClick={() =>
                  setFormData((previous) => ({
                    ...previous,
                    image: "",
                  }))
                }
                className="text-[11px] font-medium text-[#B92F20] hover:underline"
              >
                Skip
              </button>

            </div>

            <div className="relative">

              <ImagePlus
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999188]"
              />

              <input
                id="image"
                type="url"
                name="image"
                value={formData.image}
                onChange={handleChange}
                placeholder="https://example.com/profile.jpg"
                className="text-black h-11 w-full rounded-lg border border-[#DDD7CE] pl-10 pr-3 text-sm outline-none transition placeholder:text-[#A7A098] focus:border-[#B92F20] focus:ring-2 focus:ring-[#B92F20]/10"
              />

            </div>

            <p className="mt-1 text-[10px] text-[#999188]">
              Paste a public image URL or skip this field.
              Image uploads will be connected through ImgBB.
            </p>

          </div>

          {/* Password */}
          <div>

            <label
              htmlFor="password"
              className="mb-1.5 block text-xs font-semibold text-[#35312D]"
            >
              Password <span className="text-[#B92F20]">*</span>
            </label>

            <div className="relative">

              <LockKeyhole
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999188]"
              />

              <input
                id="password"
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Create a strong password"
                autoComplete="new-password"
                minLength={6}
                required
                className="text-black h-11 w-full rounded-lg border border-[#DDD7CE] pl-10 pr-12 text-sm outline-none transition placeholder:text-[#A7A098] focus:border-[#B92F20] focus:ring-2 focus:ring-[#B92F20]/10"
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword(!showPassword)
                }
                aria-label={
                  showPassword
                    ? "Hide password"
                    : "Show password"
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#999188]"
              >

                {showPassword ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}

              </button>

            </div>

            {/* Password Requirements */}
            <div className="mt-2 grid grid-cols-1 gap-1">

              <PasswordRequirement valid={hasMinLength}>
                Minimum 6 characters
              </PasswordRequirement>

              <div className="grid grid-cols-2 gap-2">

                <PasswordRequirement valid={hasUppercase}>
                  One uppercase letter
                </PasswordRequirement>

                <PasswordRequirement valid={hasLowercase}>
                  One lowercase letter
                </PasswordRequirement>

              </div>

            </div>

          </div>

          {/* Error */}
          {error && (
            <div
              role="alert"
              className="rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-xs text-red-700"
            >
              {error}
            </div>
          )}

          {/* Success */}
          {success && (
            <div
              role="status"
              className="rounded-lg border border-green-200 bg-green-50 px-3 py-2.5 text-xs leading-5 text-green-700"
            >
              {success}
            </div>
          )}

          {/* Create Account */}
          <button
            type="submit"
            disabled={loading || googleLoading}
            className="flex h-11 w-full items-center justify-center rounded-lg bg-[#B92F20] text-sm font-semibold text-white transition hover:bg-[#9F261B] disabled:cursor-not-allowed disabled:opacity-60"
          >

            {loading ? "Creating Account..." : "Create Account"}

          </button>

        </form>

        {/* Divider */}
        <div className="my-4 flex items-center gap-3">

          <div className="h-px flex-1 bg-[#EAE4DC]" />

          <span className="text-[11px] text-[#999188]">
            Or sign up with
          </span>

          <div className="h-px flex-1 bg-[#EAE4DC]" />

        </div>

        {/* Google Sign Up */}
        <button
          type="button"
          onClick={handleGoogleSignUp}
          disabled={loading || googleLoading}
          className="flex h-11 w-full items-center justify-center gap-3 rounded-lg border border-[#DDD7CE] bg-white text-sm font-semibold text-[#393530] transition hover:bg-[#FAF8F5] disabled:opacity-60"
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

        {/* Sign In Link */}
        <p className="mt-5 text-center text-xs text-[#77716A]">

          Already have an account?

          <Link
            href="/sign-in"
            className="ml-1 font-semibold text-[#B92F20] hover:underline"
          >
            Sign In
          </Link>

        </p>

      </div>

    </AuthShell>
  );
}
