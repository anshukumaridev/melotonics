"use client";

import { useSession, signOut } from "@/lib/auth-client";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  User,
  Package,
  Settings,
  LogOut,
  Menu,
  ShoppingCart,
  Loader2,
  Store,
  Bell,
} from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Footer } from "@/components/layout/footer";
import { getUserCart } from "@/actions/cart";
import { MelotonicsLogo } from "@/components/layout/logo";

export default function UserPortalLayout({ children }: { children: React.ReactNode }) {
  const { data: session, isPending } = useSession();
  const router = useRouter();
  const pathname = usePathname();
  const [cartCount, setCartCount] = useState(0);

  // Fetch real cart count from database on mount and when session is available
  useEffect(() => {
    if (session?.user?.id) {
      getUserCart(session.user.id).then((items) => {
        const count = items.reduce((sum: number, item: any) => sum + item.quantity, 0);
        setCartCount(count);
      }).catch(console.error);
    }
  }, [session?.user?.id, pathname]); // Re-fetch on navigation too

  useEffect(() => {
    if (!isPending && !session?.user) {
      router.push("/login");
    }
  }, [session, isPending, router]);

  if (isPending || !session) {
    return (
      <div className="min-h-screen bg-neutral-950 flex flex-col items-center justify-center">
        <Loader2 className="size-8 text-blue-500 animate-spin mb-4" />
        <p className="text-neutral-400">Verifying your session...</p>
      </div>
    );
  }

  const navLinks = [
    { href: "/shop", label: "Products", icon: Store },
    { href: "/profile", label: "Profile", icon: User },
    { href: "/orders", label: "Orders", icon: Package },
    { href: "/notifications", label: "Notifications", icon: Bell },
    { href: "/cart", label: "Cart", icon: ShoppingCart, badge: cartCount },
  ];

  const handleSignOut = async () => {
    await signOut();
    router.push("/login");
  };

  return (
    <>
      {/* User Portal Topbar */}
      <header className="sticky top-0 z-50 w-full border-b border-neutral-800 bg-neutral-950/80 backdrop-blur-md">
        <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand */}
          <MelotonicsLogo href="/" textClassName="text-xl font-bold tracking-tight text-white hidden sm:inline-block" />

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                      : "text-neutral-400 hover:bg-neutral-900 hover:text-white"
                  }`}
                >
                  <link.icon className="size-4" />
                  {link.label}
                  {link.badge && link.badge > 0 && (
                    <span className="absolute -top-1 -right-1 flex size-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                      {link.badge > 99 ? "99+" : link.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-3">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-neutral-900 border border-neutral-800">
                <div className="size-6 rounded-full bg-neutral-800 flex items-center justify-center text-xs font-medium text-white">
                  {session.user.name.charAt(0)}
                </div>
                <span className="text-sm text-neutral-300 truncate max-w-[120px]">{session.user.name}</span>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="text-red-400 hover:text-red-300 hover:bg-red-950/30"
                onClick={handleSignOut}
              >
                <LogOut className="size-4" />
              </Button>
            </div>

            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger className={buttonVariants({ variant: "ghost", size: "icon" }) + " md:hidden text-neutral-400"}>
                <Menu className="size-5" />
              </SheetTrigger>
              <SheetContent side="right" className="w-[280px] bg-neutral-950 border-l border-neutral-800 p-0">
                <div className="flex flex-col h-full">
                  <div className="p-6 border-b border-neutral-800">
                    <div className="flex items-center gap-3">
                      <div className="size-10 rounded-full bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-white font-bold">
                        {session.user.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white">{session.user.name}</p>
                        <p className="text-xs text-neutral-500">{session.user.email}</p>
                      </div>
                    </div>
                  </div>

                  <nav className="flex-1 py-4 px-4 space-y-1">
                    {navLinks.map((link) => {
                      const isActive = pathname === link.href;
                      return (
                        <Link
                          key={link.href}
                          href={link.href}
                          className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium ${
                            isActive
                              ? "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                              : "text-neutral-400 hover:bg-neutral-900 hover:text-white"
                          }`}
                        >
                          <link.icon className="size-5" />
                          {link.label}
                        </Link>
                      );
                    })}
                    <Link
                      href="/"
                      className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-neutral-400 hover:bg-neutral-900 hover:text-white"
                    >
                      <ShoppingCart className="size-5" />
                      Back to Shop
                    </Link>
                  </nav>

                  <div className="p-4 border-t border-neutral-800">
                    <Button
                      variant="destructive"
                      className="w-full justify-start bg-red-950/20 text-red-500 hover:bg-red-950/40 border border-red-900/50"
                      onClick={handleSignOut}
                    >
                      <LogOut className="mr-2 size-4" /> Sign Out
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Page Content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <Footer />
    </>
  );
}