"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signUp } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { Mail, Lock, User, ArrowRight, Loader2 } from "lucide-react";
import Link from "next/link";
import { MelotonicsLogo } from "@/components/layout/logo";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const { data, error } = await signUp.email({
        email,
        password,
        name,
        image: "",
      });

      if (error) {
        toast.error(error.message || "Failed to create account");
      } else {
        toast.success("Account created successfully!");
        router.push("/shop");
        router.refresh();
      }
    } catch (err) {
      toast.error("An unexpected error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-50 flex flex-col md:flex-row-reverse font-sans selection:bg-indigo-500/30">
      {/* Right side: Technical / Branding Aesthetic */}
      <div className="relative hidden md:flex flex-1 flex-col justify-between overflow-hidden p-10 bg-neutral-950 border-l border-neutral-900/50">
        <div className="absolute inset-0 z-0 opacity-20">
          <div className="h-full w-full bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
          <div className="absolute right-0 bottom-0 -z-10 m-auto h-[400px] w-[400px] rounded-full bg-indigo-500 opacity-20 blur-[120px]"></div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="z-10 flex items-center justify-end"
        >
          <MelotonicsLogo href="/" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="z-10 mt-auto text-right"
        >
          <h1 className="text-4xl lg:text-5xl font-semibold tracking-tighter leading-tight text-neutral-200">
            Power your next <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-l from-indigo-400 to-purple-600">
              hardware innovation.
            </span>
          </h1>
          <p className="mt-4 text-base text-neutral-400 max-w-sm ml-auto">
            Join thousands of makers and engineers sourcing the highest quality components worldwide.
          </p>
        </motion.div>
      </div>

      {/* Left side: Register Form */}
      <div className="flex flex-1 items-center justify-center p-6 md:p-10 relative">
        <div className="absolute inset-0 z-0 bg-neutral-950/80 md:hidden"></div>
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="w-full max-w-md z-10"
        >
          <Card className="border-neutral-800 bg-neutral-900/50 backdrop-blur-xl shadow-2xl">
            <CardHeader className="space-y-1 pb-6">
              <div className="flex items-center gap-2 mb-2 md:hidden">
                <MelotonicsLogo href="/" size="sm" />
              </div>
              <CardTitle className="text-2xl tracking-tight text-white">Create an account</CardTitle>
              <CardDescription className="text-neutral-400">
                Enter your details to get started with Melotonics
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-neutral-300">Full Name</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 h-4 w-4 text-neutral-500" />
                    <Input
                      id="name"
                      type="text"
                      placeholder="Jane Doe"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="pl-9 bg-neutral-950/50 border-neutral-800 focus-visible:ring-indigo-500"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-neutral-300">Email Address</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-neutral-500" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="name@example.com"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-9 bg-neutral-950/50 border-neutral-800 focus-visible:ring-indigo-500"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password" className="text-neutral-300">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-neutral-500" />
                    <Input
                      id="password"
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-9 bg-neutral-950/50 border-neutral-800 focus-visible:ring-indigo-500"
                      placeholder="Create a strong password"
                    />
                  </div>
                </div>

                <Button 
                  type="submit" 
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-900/20 mt-2 transition-all active:scale-[0.98]"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <>
                      Create Account
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>
              </form>

              <div className="mt-6 text-center text-sm text-neutral-400">
                Already have an account?{" "}
                <Link href="/login" className="font-medium text-indigo-400 hover:text-indigo-300 transition-colors">
                  Sign in
                </Link>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
