import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient({
  // baseURL is optional in most Next.js setups when called from client components on the same domain
  // But explicitly setting it helps
  // baseURL: process.env.NEXT_PUBLIC_BETTER_AUTH_URL || "http://localhost:3000"
});

export const { signIn, signUp, signOut, useSession } = authClient;
