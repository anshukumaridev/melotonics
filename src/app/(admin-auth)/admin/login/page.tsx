"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { KeyRound, Loader2, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { MelotonicsLogo } from "@/components/layout/logo";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const { data, error } = await signIn.email({
        email,
        password,
      });

      if (error) {
        toast.error(error.message || "Authentication failed");
      } else {
        toast.success("Admin authenticated successfully!");
        router.push("/admin/dashboard");
        router.refresh();
      }
    } catch (err) {
      toast.error("An unexpected error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 flex flex-col items-center justify-center font-sans p-4 relative overflow-hidden">
      {/* Background technical styling */}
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
        <Card className="border-neutral-800 bg-neutral-900/80 shadow-2xl shadow-emerald-900/10 backdrop-blur-xl">
          <CardHeader className="space-y-4 pb-6 text-center">
            <div className="mx-auto flex size-12 items-center justify-center rounded-xl bg-blue-600/20 border border-blue-500/30 overflow-hidden">
              <Image src="/icons/icon-192.png" alt="Melotonics" width={32} height={32} className="object-contain" />
            </div>
            <div className="space-y-2">
              <CardTitle className="text-2xl font-bold tracking-tight text-white">Admin Portal</CardTitle>
              <CardDescription className="text-neutral-400">
                Authorized personnel only. Please verify your identity.
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-neutral-300">Administrator Email</Label>
                <div className="relative">
                  <Input
                    id="email"
                    type="email"
                    placeholder="admin@melotonics.com"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-neutral-950/50 border-neutral-800 focus-visible:ring-emerald-500 font-mono text-sm"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password" className="text-neutral-300">Security Key</Label>
                  <Link href="/admin/forgot-password" className="text-xs text-emerald-400 hover:text-emerald-300 transition-colors">
                    Forgot password?
                  </Link>
                </div>
                <div className="relative">
                  <Input
                    id="password"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="bg-neutral-950/50 border-neutral-800 focus-visible:ring-emerald-500 font-mono text-sm"
                  />
                  <KeyRound className="absolute right-3 top-2.5 h-4 w-4 text-neutral-500" />
                </div>
              </div>

              <Button 
                type="submit" 
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg mt-4 transition-all active:scale-[0.98]"
                disabled={isLoading}
              >
                {isLoading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <>
                    Initialize Session
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </>
                )}
              </Button>
            </form>
          </CardContent>
          <CardFooter className="flex flex-col gap-3 border-t border-neutral-800 pt-6 px-6 pb-6">
            <p className="text-xs text-neutral-500 text-center flex items-center gap-1.5">
               <Image src="/icons/icon-192.png" alt="" width={12} height={12} /> Secure connection established
            </p>
            <p className="text-xs text-neutral-600 text-center">
              Need setup? <Link href="/admin/register" className="text-emerald-500 hover:underline">Create admin account</Link>
            </p>
          </CardFooter>
        </Card>
      </motion.div>
    </div>
  );
}
