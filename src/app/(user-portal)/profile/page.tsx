import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { User, Mail, Shield, KeyRound } from "lucide-react";

export default async function ProfilePage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    redirect("/login");
  }

  const user = session.user;
  const isEmailVerified = user.emailVerified;

  return (
    <div className="min-h-screen bg-neutral-950 px-4 py-8 md:py-16 text-neutral-50">
      <div className="container mx-auto max-w-4xl">
        <h1 className="text-3xl font-bold tracking-tight mb-8">Account Settings</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="md:col-span-1 space-y-4">
            <Card className="bg-neutral-900/50 border-neutral-800 backdrop-blur-sm shadow-none">
              <CardContent className="p-6 flex flex-col items-center text-center">
                <div className="size-24 rounded-full bg-blue-600/20 border border-blue-500/30 flex items-center justify-center mb-4">
                  <User className="size-10 text-blue-500" />
                </div>
                <h2 className="text-xl font-bold text-white mb-1">{user.name}</h2>
                <p className="text-sm text-neutral-400 mb-4">{user.email}</p>
                <div className="flex items-center gap-2 justify-center w-full mt-2 pt-4 border-t border-neutral-800">
                  <Shield className="size-4 text-emerald-400" />
                  <span className="text-xs font-medium text-emerald-400 uppercase tracking-wider">
                    {(user as any).role || "Member"} Account
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="md:col-span-2 space-y-6">
            <Card className="bg-neutral-900/50 border-neutral-800 backdrop-blur-sm shadow-none">
              <CardHeader>
                <CardTitle>Personal Information</CardTitle>
                <CardDescription className="text-neutral-400">Your basic account details.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-2">
                  <label className="text-sm font-medium text-neutral-300">Full Name</label>
                  <div className="flex items-center gap-3 px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-md text-neutral-300">
                    <User className="size-4 text-neutral-500" />
                    {user.name}
                  </div>
                </div>

                <div className="grid gap-2">
                  <label className="text-sm font-medium text-neutral-300">Email Address</label>
                  <div className="flex items-center gap-3 px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-md text-neutral-300">
                    <Mail className="size-4 text-neutral-500" />
                    <span className="flex-1">{user.email}</span>
                    {isEmailVerified ? (
                      <span className="text-xs bg-emerald-500/10 text-emerald-500 px-2 py-0.5 rounded-full border border-emerald-500/20">Verified</span>
                    ) : (
                      <span className="text-xs bg-yellow-500/10 text-yellow-500 px-2 py-0.5 rounded-full border border-yellow-500/20">Pending</span>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-neutral-900/50 border-neutral-800 backdrop-blur-sm shadow-none">
              <CardHeader>
                <CardTitle>Security</CardTitle>
                <CardDescription className="text-neutral-400">Manage your password and security settings.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between p-4 bg-neutral-950 border border-neutral-800 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-neutral-900 rounded-md border border-neutral-800">
                      <KeyRound className="size-4 text-neutral-400" />
                    </div>
                    <div>
                      <p className="font-medium text-sm text-neutral-200">Password Authentication</p>
                      <p className="text-xs text-neutral-500 hidden sm:block">You sign in with an email and password.</p>
                    </div>
                  </div>
                  <span className="text-xs font-medium text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded-md">Active</span>
                </div>
              </CardContent>
            </Card>

          </div>
        </div>
      </div>
    </div>
  );
}
