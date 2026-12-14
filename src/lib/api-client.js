import { authClient } from "./auth-client";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export const apiRequest = async (endpoint, options = {}) => {
  if (!API_BASE_URL) {
    throw new Error("API base URL is not configured.");
  }

  // Get current JWT from Better Auth
  const { data, error } = await authClient.token();

  if (error || !data?.token) {
    throw new Error(
      error?.message || "Unable to retrieve authentication token."
    );
  }

  const isFormData =
    typeof FormData !== "undefined" &&
    options.body instanceof FormData;

  const headers = new Headers(options.headers || {});

  headers.set("Authorization", `Bearer ${data.token}`);

  headers.set("Accept", "application/json");

  if (options.body && !isFormData) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(
    `${API_BASE_URL}${endpoint}`,
    {
      ...options,
      headers,
    }
  );

  const responseText = await response.text();

  let result;

  try {
    result = responseText
      ? JSON.parse(responseText)
      : null;
  } catch {
    result = responseText;
  }

  if (!response.ok) {
    throw new Error(
      result?.message || `API request failed: ${response.status}`
    );
  }

  return result;
};
