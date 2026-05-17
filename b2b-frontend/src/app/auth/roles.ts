import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth/auth";

export async function getUserRole() {
  const session = await getServerSession(authOptions);
  return session?.user?.role;
}

export async function isAdmin() {
  const role = await getUserRole();
  return role === "admin";
}
