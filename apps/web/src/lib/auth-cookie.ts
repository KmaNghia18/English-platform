/**
 * Server-side helper to get current user from cookies.
 * Use in server components (async functions).
 */
import { cookies } from "next/headers";

export interface NavUser {
  name: string;
  email: string;
  currentLevel?: string;
}

export async function getNavUser(): Promise<NavUser | null> {
  const cookieStore = await cookies();
  const name = cookieStore.get("user_name")?.value;
  if (!name) return null;
  return {
    name,
    email: "",
    currentLevel: cookieStore.get("user_level")?.value ?? "A1",
  };
}
