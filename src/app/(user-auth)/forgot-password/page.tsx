"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { Cpu, Mail, Loader2, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await (authClient as any).forgetPassword({
        email,
        redirectTo: "/reset-password",
      });
      setSubmitted(true);
      toast.success("Reset instructions sent to your email.");
    } catch (err) {
      toast.error("Failed to send reset link. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 flex flex-col items-center justify-center font-sans p-4 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[500px] w-[500px] rounded-full bg-blue-500/10 opacity-20 blur-[120px]"></div>
        <div className="h-full w-full bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-[420px] z-10"
      >
        <Card className="border-neutral-800 bg-neutral-900/80 shadow-2xl shadow-blue-900/10 backdrop-blur-xl">
          <CardHeader className="space-y-4 pb-6 text-center">
            <div className="mx-auto flex size-12 items-center justify-center rounded-xl bg-blue-600/20 border border-blue-500/30">
              <Mail className="size-6 text-blue-400" />
            </div>
            <div className="space-y-2">
              <CardTitle className="text-2xl font-bold tracking-tight text-white">Forgot Password</CardTitle>
              <CardDescription className="text-neutral-400">
                {submitted
                  ? "Check your inbox for a password reset link."
                  : "Enter your email and we'll send you a reset link."}
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-neutral-300">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-neutral-950/50 border-neutral-800 focus-visible:ring-blue-500"
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white shadow-lg mt-2 transition-all active:scale-[0.98]"
                  disabled={isLoading}
                >
                  {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Send Reset Link"}
                </Button>
              </form>
            ) : (
              <div className="py-4 text-center">
                <div className="size-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto mb-4">
                  <Mail className="size-7 text-emerald-400" />
                </div>
                <p className="text-sm text-neutral-400">
                  We sent a password reset link to <span className="text-white font-medium">{email}</span>.
                  Please check your inbox and spam folder.
                </p>
              </div>
            )}
          </CardContent>
          <CardFooter className="flex justify-center border-t border-neutral-800 pt-6 px-6 pb-6">
            <Link href="/login" className="text-sm text-neutral-500 hover:text-blue-400 transition-colors flex items-center gap-1">
              <ArrowLeft className="size-3" /> Back to Sign In
            </Link>
          </CardFooter>
        </Card>
      </motion.div>
    </div>
  );
}
