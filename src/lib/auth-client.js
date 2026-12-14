"use client";

import { createAuthClient } from "better-auth/react";
import { jwtClient } from "better-auth/client/plugins";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

if (!API_BASE_URL) {
  throw new Error(
    "NEXT_PUBLIC_API_BASE_URL is not configured."
  );
}

export const authClient = createAuthClient({
  baseURL: API_BASE_URL,

  // Allow session cookies across frontend/backend ports
  fetchOptions: {
    credentials: "include",
  },

  // JWT plugin for protected Express APIs
  plugins: [
    jwtClient(),
  ],

  sessionOptions: {
    refetchOnWindowFocus: true,
    refetchInterval: 0,
    refetchWhenOffline: false,
  },
});

// Export reusable auth methods
export const {
  signIn,
  signUp,
  signOut,
  useSession,
} = authClient;
