"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ShoppingCart, Menu, User, LayoutDashboard, LogOut, Package } from "lucide-react";
import { MelotonicsLogo } from "@/components/layout/logo";
import { Button, buttonVariants } from "@/components/ui/button";
import { useSession, signOut } from "@/lib/auth-client";
import { useCart } from "@/store/use-cart";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const cartItemsCount = useCart((state) => state.totalItems);

  const routes = [
    { href: "/", label: "Home" },
    { href: "/products", label: "Catalog" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  const handleCartClick = () => {
    if (!session?.user) {
      router.push("/login"); // Only logged-in users get a cart!
    } else {
      router.push("/cart");
    }
  };

  const handleSignOut = async () => {
    await signOut();
    router.push("/login");
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Brand & Desktop Nav */}
        <div className="flex items-center gap-8">
          <MelotonicsLogo href="/" textClassName="text-xl font-bold tracking-tight text-foreground hidden sm:inline-block" />

          <nav className="hidden md:flex items-center gap-6">
            {routes.map((route) => (
              <Link
                key={route.href}
                href={route.href}
                className={`text-sm font-medium transition-colors hover:text-foreground relative ${
                  pathname === route.href ? "text-foreground" : "text-muted-foreground"
                }`}
              >
                {route.label}
                {pathname === route.href && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute -bottom-[21px] left-0 right-0 h-[2px] bg-blue-500"
                    transition={{ type: "spring", bounce: 0.25, duration: 0.5 }}
                  />
                )}
              </Link>
            ))}
          </nav>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-4">
          
          {/* Cart Icon */}
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={handleCartClick}
            className="relative"
            aria-label="Shopping Cart"
          >
            <ShoppingCart className="size-5" />
            {cartItemsCount > 0 && session?.user && (
              <span className="absolute top-1 right-1 flex size-4 items-center justify-center rounded-full bg-blue-600 text-[10px] font-bold text-white">
                {cartItemsCount}
              </span>
            )}
          </Button>

          {/* User Auth Nav */}
          {isPending ? (
            <div className="h-9 w-20 animate-pulse rounded-md bg-muted"></div>
          ) : session?.user ? (
            <DropdownMenu>
              <DropdownMenuTrigger className={buttonVariants({ variant: "outline", size: "sm" }) + " hidden sm:flex gap-2"}>
                <User className="size-4" />
                <span className="truncate max-w-[100px]">{session.user.name.split(" ")[0]}</span>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuGroup>
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="p-0">
                    <Link href="/profile" className="flex items-center w-full px-2 py-1.5 cursor-pointer">
                      <User className="mr-2 size-4" /> Profile
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="p-0">
                    <Link href="/orders" className="flex items-center w-full px-2 py-1.5 cursor-pointer">
                      <Package className="mr-2 size-4" /> Orders
                    </Link>
                  </DropdownMenuItem>
                  {(session.user as any)?.role === "ADMIN" && (
                    <DropdownMenuItem className="p-0">
                      <Link href="/admin/dashboard" className="flex items-center w-full px-2 py-1.5 text-emerald-500 cursor-pointer">
                        <LayoutDashboard className="mr-2 size-4" /> Admin Portal
                      </Link>
                    </DropdownMenuItem>
                  )}
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleSignOut} className="cursor-pointer text-red-500 focus:text-red-500">
                  <LogOut className="mr-2 size-4" /> Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="hidden sm:flex items-center gap-2">
              <Link href="/login">
                <Button variant="ghost">Log in</Button>
              </Link>
              <Link href="/register">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">Sign up</Button>
              </Link>
            </div>
          )}

          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger className={buttonVariants({ variant: "ghost", size: "icon" }) + " md:hidden"}>
              <Menu className="size-5" />
              <span className="sr-only">Toggle mobile menu</span>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="flex flex-col gap-6 py-4">
                <MelotonicsLogo href="/" />
                <nav className="flex flex-col gap-4 mt-8">
                  {routes.map((route) => (
                    <Link
                      key={route.href}
                      href={route.href}
                      className={`text-lg font-medium ${
                        pathname === route.href ? "text-blue-500" : "text-muted-foreground"
                      }`}
                    >
                      {route.label}
                    </Link>
                  ))}
                </nav>

                <div className="mt-auto border-t pt-6">
                  {!session?.user ? (
                    <div className="flex flex-col gap-3">
                      <Link href="/login" className="w-full">
                        <Button variant="outline" className="w-full">Log in</Button>
                      </Link>
                      <Link href="/register" className="w-full">
                        <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">Sign up</Button>
                      </Link>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-3">
                      <Link href="/profile" className="w-full">
                        <Button variant="outline" className="w-full justify-start"><User className="mr-2 size-4"/> Profile</Button>
                      </Link>
                      <Link href="/orders" className="w-full">
                        <Button variant="outline" className="w-full justify-start"><Package className="mr-2 size-4"/> Orders</Button>
                      </Link>
                      <Button variant="destructive" className="w-full justify-start" onClick={handleSignOut}>
                        <LogOut className="mr-2 size-4"/> Log out
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>

        </div>
      </div>
    </header>
  );
}
