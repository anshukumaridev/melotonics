"use client";

import { useSession, signOut } from "@/lib/auth-client";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { useEffect } from "react";
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Users, 
  Settings, 
  LogOut, 
  Menu,
  Loader2,
  FolderTree,
  Bell,
  Star,
  MessageCircle,
} from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { MelotonicsLogo } from "@/components/layout/logo";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { data: session, isPending } = useSession();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!isPending) {
       // @ts-ignore - Temporary bypass until BetterAuth types sync the role correctly via Prisma
      const isAdmin = session?.user?.role === "ADMIN";
      
      if (!session || !isAdmin) {
        router.push("/admin/login");
      }
    }
  }, [session, isPending, router]);

  if (isPending || !session) {
    return (
      <div className="min-h-screen bg-neutral-950 flex flex-col items-center justify-center">
        <Loader2 className="size-8 text-emerald-500 animate-spin mb-4" />
        <p className="text-neutral-400">Verifying administrator credentials...</p>
      </div>
    );
  }

  const routes = [
    { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/admin/products", label: "Products", icon: Package },
    { href: "/admin/categories", label: "Categories", icon: FolderTree },
    { href: "/admin/orders", label: "Orders", icon: ShoppingCart },
    { href: "/admin/users", label: "Users", icon: Users },
    { href: "/admin/notifications", label: "Notifications", icon: Bell },
    { href: "/admin/reviews", label: "Reviews", icon: Star },
    { href: "/admin/feedback", label: "Feedback", icon: MessageCircle },
    { href: "/admin/settings", label: "Settings", icon: Settings },
  ];

  const handleSignOut = async () => {
    await signOut();
    router.push("/admin/login");
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-neutral-950 border-r border-neutral-800">
      <div className="h-16 flex items-center px-6 border-b border-neutral-800">
        <MelotonicsLogo href="/admin/dashboard" size="sm" textClassName="text-lg font-bold tracking-tight text-white" />
      </div>

      <nav className="flex-1 py-6 px-4 space-y-1 overflow-y-auto">
        {routes.map((route) => {
          const isActive = pathname === route.href || pathname.startsWith(route.href + "/");
          return (
            <Link
              key={route.href}
              href={route.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive 
                  ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" 
                  : "text-neutral-400 hover:bg-neutral-900 hover:text-white"
              }`}
            >
              <route.icon className={`size-5 ${isActive ? "text-emerald-400" : "text-neutral-500"}`} />
              {route.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-neutral-800">
        <div className="flex items-center gap-3 px-3 py-3 rounded-lg bg-neutral-900 border border-neutral-800 mb-4">
          <div className="size-8 rounded-full bg-neutral-800 flex items-center justify-center text-sm font-medium text-white">
            {session.user.name.charAt(0)}
          </div>
          <div className="flex flex-col overflow-hidden">
            <span className="text-sm font-medium text-white truncate">{session.user.name}</span>
            <span className="text-xs text-neutral-500 truncate">{session.user.email}</span>
          </div>
        </div>
        <Button 
          variant="destructive" 
          className="w-full justify-start bg-red-950/20 text-red-500 hover:bg-red-950/40 hover:text-red-400 border border-red-900/50" 
          onClick={handleSignOut}
        >
          <LogOut className="mr-2 size-4" /> Sign Out
        </Button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-neutral-950 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden md:block w-64 shrink-0 fixed inset-y-0 left-0 z-50">
        <SidebarContent />
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 md:ml-64 flex flex-col min-h-screen relative">
        {/* Mobile Header */}
        <header className="md:hidden sticky top-0 z-40 h-16 border-b border-neutral-800 bg-neutral-950/80 backdrop-blur-md flex items-center justify-between px-4">
          <MelotonicsLogo href="/admin/dashboard" size="sm" showText={false} />
          <span className="font-bold text-white">Admin</span>
          <Sheet>
            <SheetTrigger className={buttonVariants({ variant: "ghost", size: "icon" }) + " text-neutral-400 hover:text-white"}>
                <Menu className="size-6" />
            </SheetTrigger>
            <SheetContent side="left" className="p-0 border-r border-neutral-800 bg-neutral-950 w-72">
              <SidebarContent />
            </SheetContent>
          </Sheet>
        </header>

        {/* Page Content */}
        <div className="flex-1 p-4 md:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}