import Link from "next/link";
import { Github, Twitter, Youtube, MapPin, Mail, Phone } from "lucide-react";
import { MelotonicsLogo } from "@/components/layout/logo";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-neutral-950 border-t border-neutral-900 pt-16 pb-8 text-neutral-400">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="space-y-4">
            <MelotonicsLogo href="/" textClassName="text-2xl font-bold tracking-tight text-neutral-50" />
            <p className="text-sm text-neutral-500 leading-relaxed max-w-xs">
              Empowering innovators and makers globally with the highest-grade precision electronic components, sensors, and development boards.
            </p>
            <div className="flex items-center gap-4 pt-4">
              <Link href="#" className="flex size-10 items-center justify-center rounded-full bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white hover:border-blue-500 transition-colors"><Twitter className="size-4" /></Link>
              <Link href="#" className="flex size-10 items-center justify-center rounded-full bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white hover:border-blue-500 transition-colors"><Github className="size-4" /></Link>
              <Link href="#" className="flex size-10 items-center justify-center rounded-full bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white hover:border-blue-500 transition-colors"><Youtube className="size-4" /></Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold tracking-wider text-neutral-50 uppercase">Explore</h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/products" className="hover:text-blue-400 transition-colors">All Components</Link></li>
              <li><Link href="/category/sensors" className="hover:text-blue-400 transition-colors">Sensors & Modules</Link></li>
              <li><Link href="/category/microcontrollers" className="hover:text-blue-400 transition-colors">Microcontrollers</Link></li>
              <li><Link href="/about" className="hover:text-blue-400 transition-colors">Our Story</Link></li>
              <li><Link href="/contact" className="hover:text-blue-400 transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold tracking-wider text-neutral-50 uppercase">Customer Service</h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/faq" className="hover:text-blue-400 transition-colors">Help Center & FAQ</Link></li>
              <li><Link href="/orders" className="hover:text-blue-400 transition-colors">Track your Order</Link></li>
              <li><Link href="/returns" className="hover:text-blue-400 transition-colors">Return Policy</Link></li>
              <li><Link href="/cancellation" className="hover:text-blue-400 transition-colors">Order Cancellation</Link></li>
              <li><Link href="/privacy" className="hover:text-blue-400 transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-blue-400 transition-colors">Terms of Service</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold tracking-wider text-neutral-50 uppercase">Contact Info</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="size-5 text-neutral-500 shrink-0" />
                <span>123 Silicon Valley Road<br />San Jose, CA 95131</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="size-5 text-neutral-500 shrink-0" />
                <span>1-800-MELOTONICS</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="size-5 text-neutral-500 shrink-0" />
                <span>support@melotonics.com</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-neutral-900 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <p>&copy; {currentYear} Melotonics. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span>Designed for Engineers.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
