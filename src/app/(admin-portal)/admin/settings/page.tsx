"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Shield, Bell, Palette, Database, Globe } from "lucide-react";

export default function AdminSettingsPage() {
  const settingSections = [
    {
      title: "Security & Authentication",
      description: "Manage session policies, password rules, and admin access controls.",
      icon: Shield,
      color: "text-emerald-400",
      bg: "bg-emerald-400/10",
    },
    {
      title: "Notification Preferences",
      description: "Configure push notifications, email templates, and alert thresholds.",
      icon: Bell,
      color: "text-blue-400",
      bg: "bg-blue-400/10",
    },
    {
      title: "Storefront Appearance",
      description: "Customize branding, logo, colors, and the public shop theme.",
      icon: Palette,
      color: "text-purple-400",
      bg: "bg-purple-400/10",
    },
    {
      title: "Database & Storage",
      description: "Manage Supabase connection, backups, and media storage settings.",
      icon: Database,
      color: "text-amber-400",
      bg: "bg-amber-400/10",
    },
    {
      title: "Domain & Deployment",
      description: "Configure custom domain, Vercel deployment, and environment variables.",
      icon: Globe,
      color: "text-indigo-400",
      bg: "bg-indigo-400/10",
    },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">Platform Settings</h1>
        <p className="text-neutral-400 mt-1">Configure your Melotonics admin environment.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {settingSections.map((section) => (
          <Card
            key={section.title}
            className="bg-neutral-900/50 border-neutral-800 backdrop-blur-sm hover:border-emerald-500/30 transition-colors cursor-pointer group"
          >
            <CardHeader className="flex flex-row items-start gap-4 space-y-0">
              <div className={`p-3 rounded-xl ${section.bg} shrink-0`}>
                <section.icon className={`size-6 ${section.color}`} />
              </div>
              <div>
                <CardTitle className="text-white text-base group-hover:text-emerald-400 transition-colors">
                  {section.title}
                </CardTitle>
                <CardDescription className="text-neutral-400 mt-1 text-sm">
                  {section.description}
                </CardDescription>
              </div>
            </CardHeader>
          </Card>
        ))}
      </div>

      <Card className="bg-neutral-900/50 border-neutral-800 mt-8">
        <CardContent className="py-8 text-center">
          <p className="text-neutral-500 text-sm">
            Full settings management will be available in the next iteration.
            <br />
            <span className="text-neutral-600 text-xs">Contact the development team for configuration changes.</span>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
