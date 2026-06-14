import type { AuthResponse, MeResponse, User } from "../types/auth";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:8000";

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const headers = new Headers(init?.headers);
  const token =
    typeof window !== "undefined" ? window.localStorage.getItem("praxis_token") : null;

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  if (!headers.has("Content-Type") && !(init?.body instanceof FormData)) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers,
    body:
      init?.body && typeof init.body === "object" && !(init.body instanceof FormData)
        ? JSON.stringify(init.body)
        : init?.body,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const message =
      typeof data?.message === "string"
        ? data.message
        : "Request failed. Please try again.";
    throw new Error(message);
  }

  return data as T;
}

export async function loginUser(email: string, password: string): Promise<AuthResponse> {
  return request<AuthResponse>("/api/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

export async function registerUser(
  name: string,
  email: string,
  password: string,
  passwordConfirmation: string,
): Promise<AuthResponse> {
  return request<AuthResponse>("/api/register", {
    method: "POST",
    body: JSON.stringify({ name, email, password, password_confirmation: passwordConfirmation }),
  });
}

export async function fetchMe(): Promise<MeResponse> {
  return request<MeResponse>("/api/me", {
    method: "GET",
  });
}

export async function logoutUser(): Promise<{ message: string }> {
  return request<{ message: string }>("/api/logout", {
    method: "POST",
  });
}

export function getRoleLabel(role: string): string {
  switch (role) {
    case "administrator":
      return "Administrator";
    case "instructor":
      return "Instructor";
    default:
      return "Student";
  }
}

export function getDashboardPath(role: string): string {
  if (role === "administrator") {
    return "/dashboard";
  }

  if (role === "instructor") {
    return "/dashboard";
  }

  return "/dashboard";
}

export function persistSession(token: string, user: User): void {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem("praxis_token", token);
  window.localStorage.setItem("praxis_user", JSON.stringify(user));
}

export function clearSession(): void {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.removeItem("praxis_token");
  window.localStorage.removeItem("praxis_user");
}
