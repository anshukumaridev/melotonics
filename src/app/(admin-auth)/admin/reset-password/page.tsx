"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { KeyRound, Loader2, ArrowLeft, CheckCircle } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";

function AdminResetForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token") || "";
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }
    if (password.length < 8) {
      toast.error("Password must be at least 8 characters.");
      return;
    }
    setIsLoading(true);

    try {
      await authClient.resetPassword({
        newPassword: password,
        token,
      });
      setSuccess(true);
      toast.success("Admin password reset successfully!");
      setTimeout(() => router.push("/admin/login"), 2000);
    } catch (err) {
      toast.error("Failed to reset password. The token may have expired.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="border-neutral-800 bg-neutral-900/80 shadow-2xl shadow-emerald-900/10 backdrop-blur-xl">
      <CardHeader className="space-y-4 pb-6 text-center">
        <div className="mx-auto flex size-12 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-500/20">
          {success ? <CheckCircle className="size-6 text-emerald-400" /> : <KeyRound className="size-6 text-emerald-400" />}
        </div>
        <div className="space-y-2">
          <CardTitle className="text-2xl font-bold tracking-tight text-white">
            {success ? "Password Updated" : "Reset Admin Password"}
          </CardTitle>
          <CardDescription className="text-neutral-400">
            {success ? "Redirecting to admin login..." : "Enter a new secure password for your admin account."}
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        {!success && (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="password" className="text-neutral-300">New Security Key</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-neutral-950/50 border-neutral-800 focus-visible:ring-emerald-500 font-mono text-sm"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirmPassword" className="text-neutral-300">Confirm Security Key</Label>
              <Input
                id="confirmPassword"
                type="password"
                placeholder="••••••••"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="bg-neutral-950/50 border-neutral-800 focus-visible:ring-emerald-500 font-mono text-sm"
              />
            </div>
            <Button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg mt-2 transition-all active:scale-[0.98]"
              disabled={isLoading}
            >
              {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Update Admin Password"}
            </Button>
          </form>
        )}
      </CardContent>
      <CardFooter className="flex justify-center border-t border-neutral-800 pt-6 px-6 pb-6">
        <Link href="/admin/login" className="text-sm text-neutral-500 hover:text-emerald-400 transition-colors flex items-center gap-1">
          <ArrowLeft className="size-3" /> Back to Admin Login
        </Link>
      </CardFooter>
    </Card>
  );
}

export default function AdminResetPasswordPage() {
  return (
    <div className="min-h-screen bg-neutral-950 flex flex-col items-center justify-center font-sans p-4 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[500px] w-[500px] rounded-full bg-emerald-500/10 opacity-20 blur-[120px]"></div>
        <div className="h-full w-full bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-[420px] z-10"
      >
        <Suspense fallback={<div className="text-neutral-400 text-center">Loading...</div>}>
          <AdminResetForm />
        </Suspense>
      </motion.div>
    </div>
  );
}
