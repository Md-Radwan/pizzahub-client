"use client";

import { useState } from "react";

import { authClient } from "@/lib/auth-client";
import { apiRequest } from "@/lib/api-client";

export default function AuthTestPage() {
  const {
    data: session,
    isPending,
    error: sessionError,
    refetch,
  } = authClient.useSession();

  const [mode, setMode] = useState("signup");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "customer",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [apiResult, setApiResult] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setLoading(true);
    setMessage("");
    setApiResult(null);

    try {
      let result;

      if (mode === "signup") {
        result = await authClient.signUp.email({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          role: formData.role,
        });
      } else {
        result = await authClient.signIn.email({
          email: formData.email,
          password: formData.password,
          rememberMe: true,
        });
      }

      if (result.error) {
        throw new Error(result.error.message);
      }

      await refetch();

      setMessage(
        mode === "signup"
          ? "Registration successful!"
          : "Login successful!"
      );

    } catch (error) {
      setMessage(error.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const handleGetProfile = async () => {
    setLoading(true);
    setMessage("");
    setApiResult(null);

    try {
      const result = await apiRequest(
        "/api/v1/users/me"
      );

      setApiResult(result);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDashboardTest = async () => {
    setLoading(true);
    setMessage("");
    setApiResult(null);

    try {
      const role = session?.user?.role;

      if (!role) {
        throw new Error("User role was not found.");
      }

      const result = await apiRequest(
        `/api/v1/dashboard/${role}`
      );

      setApiResult(result);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    setLoading(true);
    setMessage("");

    try {
      const result = await authClient.signOut();

      if (result.error) {
        throw new Error(result.error.message);
      }

      await refetch();

      setMessage("Successfully signed out.");
      setApiResult(null);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  if (isPending) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        Loading authentication status...
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#FFF7EC] px-4 py-12 text-[#282522]">
      <div className="mx-auto max-w-xl">

        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-[#D94332]">
            PizzaHub
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Authentication Integration Test
          </p>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-lg sm:p-8">

          {session?.user ? (
            <div className="space-y-5">

              <div>
                <p className="text-sm text-gray-500">
                  Authentication Status
                </p>

                <h2 className="text-2xl font-bold text-green-600">
                  Logged In
                </h2>
              </div>

              <div className="space-y-2 rounded-xl bg-gray-50 p-4">
                <p>
                  <strong>Name:</strong>{" "}
                  {session.user.name}
                </p>

                <p>
                  <strong>Email:</strong>{" "}
                  {session.user.email}
                </p>

                <p>
                  <strong>Role:</strong>{" "}
                  {session.user.role}
                </p>

                <p>
                  <strong>User ID:</strong>{" "}
                  {session.user.id}
                </p>
              </div>

              <button
                onClick={handleGetProfile}
                disabled={loading}
                className="w-full rounded-lg bg-[#D94332] px-5 py-3 font-semibold text-white disabled:opacity-50"
              >
                Get Current User Profile
              </button>

              <button
                onClick={handleDashboardTest}
                disabled={loading}
                className="w-full rounded-lg border border-[#D94332] px-5 py-3 font-semibold text-[#D94332] disabled:opacity-50"
              >
                Test My Dashboard API
              </button>

              <button
                onClick={handleLogout}
                disabled={loading}
                className="w-full rounded-lg bg-gray-800 px-5 py-3 font-semibold text-white disabled:opacity-50"
              >
                Sign Out
              </button>

            </div>
          ) : (
            <>
              <div className="mb-6 flex rounded-lg bg-gray-100 p-1">

                <button
                  onClick={() => {
                    setMode("signup");
                    setMessage("");
                  }}
                  className={`flex-1 rounded-md py-2 font-semibold ${
                    mode === "signup"
                      ? "bg-white shadow"
                      : "text-gray-500"
                  }`}
                >
                  Sign Up
                </button>

                <button
                  onClick={() => {
                    setMode("signin");
                    setMessage("");
                  }}
                  className={`flex-1 rounded-md py-2 font-semibold ${
                    mode === "signin"
                      ? "bg-white shadow"
                      : "text-gray-500"
                  }`}
                >
                  Sign In
                </button>

              </div>

              <h2 className="mb-6 text-2xl font-bold">
                {mode === "signup"
                  ? "Create an account"
                  : "Welcome back"}
              </h2>

              <form
                onSubmit={handleSubmit}
                className="space-y-4"
              >
                {mode === "signup" && (
                  <>
                    <div>
                      <label className="mb-2 block text-sm font-medium">
                        Full Name
                      </label>

                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className="w-full rounded-lg border px-4 py-3 outline-none focus:border-[#D94332]"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-medium">
                        Account Role
                      </label>

                      <select
                        name="role"
                        value={formData.role}
                        onChange={handleChange}
                        className="w-full rounded-lg border px-4 py-3 outline-none focus:border-[#D94332]"
                      >
                        <option value="customer">
                          Customer
                        </option>

                        <option value="vendor">
                          Vendor
                        </option>
                      </select>
                    </div>
                  </>
                )}

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Email
                  </label>

                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full rounded-lg border px-4 py-3 outline-none focus:border-[#D94332]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Password
                  </label>

                  <input
                    type="password"
                    name="password"
                    required
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    className="w-full rounded-lg border px-4 py-3 outline-none focus:border-[#D94332]"
                  />
                </div>

                {mode === "signup" && (
                  <p className="text-xs text-gray-500">
                    Minimum 6 characters, including uppercase
                    and lowercase letters.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-lg bg-[#D94332] px-5 py-3 font-semibold text-white hover:bg-[#BA3528] disabled:opacity-50"
                >
                  {loading
                    ? "Please wait..."
                    : mode === "signup"
                      ? "Create Account"
                      : "Sign In"}
                </button>
              </form>
            </>
          )}

          {message && (
            <div
              role="status"
              className="mt-5 rounded-lg bg-gray-100 p-3 text-sm"
            >
              {message}
            </div>
          )}

          {sessionError && (
            <p className="mt-4 text-sm text-red-600">
              Session error: {sessionError.message}
            </p>
          )}

          {apiResult && (
            <div className="mt-5 overflow-x-auto rounded-lg bg-gray-900 p-4">
              <h3 className="mb-3 font-semibold text-white">
                API Response
              </h3>

              <pre className="text-xs text-green-400">
                {JSON.stringify(apiResult, null, 2)}
              </pre>
            </div>
          )}

        </div>
      </div>
    </main>
  );
}
