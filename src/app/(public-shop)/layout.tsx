"use client";

import { useSession } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Loader2 } from "lucide-react";

export default function PublicShopLayout({ children }: { children: React.ReactNode }) {
  const { data: session, isPending } = useSession();
  const router = useRouter();
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    if (isPending) return;

    if (session?.user) {
      // Redirect logged-in users based on role
      const role = (session.user as any)?.role;
      if (role === "ADMIN") {
        router.replace("/admin/dashboard");
        return;
      } else {
        router.replace("/shop");
        return;
      }
    }

    setChecked(true);
  }, [session, isPending, router]);

  // Show loading while checking auth
  if (isPending || (session?.user && !checked)) {
    return (
      <div className="min-h-screen bg-neutral-950 flex flex-col items-center justify-center">
        <Loader2 className="size-8 text-blue-500 animate-spin mb-4" />
        <p className="text-neutral-400">Loading...</p>
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}