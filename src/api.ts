export type Role = "ADMIN" | "MANAGER" | "EMPLOYEE";
export type User = {
  id: number;
  name: string;
  email: string;
  role: Role;
  department?: string;
};
export type Expense = {
  id: number;
  title: string;
  amount: number;
  currency: string;
  category: string;
  description?: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
  decisionNote?: string;
  submittedBy: { name: string; email: string; department?: string };
  createdAt: string;
};

const TOKEN_KEY = "flowpay_token";

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token?: string) {
  if (token) localStorage.setItem(TOKEN_KEY, token);
  else localStorage.removeItem(TOKEN_KEY);
}

export async function api<T>(path: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`/api${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(getToken() ? { Authorization: `Bearer ${getToken()}` } : {}),
      ...options.headers
    }
  });
  const data = await response.json();
  if (!response.ok) throw new Error(typeof data.error === "string" ? data.error : "Request failed");
  return data;
}
