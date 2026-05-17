import NextAuth from "next-auth";
import { authOptions } from "@/lib/auth/auth";

const handler = NextAuth(authOptions);

console.log("Auth API route hit:", authOptions.secret ? "Secret is set" : "Secret is MISSING");

export { handler as GET, handler as POST };