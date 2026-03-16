import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Zap, Target, ShieldCheck } from "lucide-react";
import Image from "next/image";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-neutral-950 selection:bg-blue-500/30">
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden border-b border-white/10">
        {/* Background Grid & Glows */}
        <div className="absolute inset-0 z-0">
          <div className="absolute left-[50%] top-0 -z-10 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-blue-600/20 blur-[120px]"></div>
          <div className="h-full w-full bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        </div>

        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-5xl">
          <div className="mx-auto flex max-w-fit items-center justify-center gap-2 rounded-full border border-neutral-800 bg-neutral-900/50 px-4 py-1.5 backdrop-blur-md mb-8">
            <span className="flex size-2 rounded-full bg-blue-500 animate-pulse"></span>
            <span className="text-sm font-medium text-neutral-300">Phase 2 Backend Integration Complete</span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-white mb-6">
            Build the Future <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400">
              One Circuit at a Time.
            </span>
          </h1>
          
          <p className="mx-auto max-w-2xl text-lg md:text-xl text-neutral-400 mb-10 leading-relaxed">
            Source high-grade microcontrollers, discrete sensors, and development boards to rapidly prototype your next major hardware innovation.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/products" className="w-full sm:w-auto">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white w-full h-12 px-8 text-base shadow-lg shadow-blue-900/20 transition-all active:scale-95">
                Shop Components <ArrowRight className="ml-2 size-4" />
              </Button>
            </Link>
            <Link href="/category/microcontrollers" className="w-full sm:w-auto">
              <Button size="lg" variant="outline" className="w-full h-12 px-8 text-base border-neutral-700 hover:bg-neutral-800 bg-transparent transition-all active:scale-95">
                View Microcontrollers
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Value Props Section */}
      <section className="py-24 bg-neutral-950">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-neutral-900/40 border border-neutral-800/50">
              <div className="flex size-14 items-center justify-center rounded-xl bg-blue-500/10 border border-blue-500/20 mb-6">
                <Zap className="size-7 text-blue-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Lightning Fast Orders</h3>
              <p className="text-neutral-400 leading-relaxed">Same-day processing for all in-stock components. Because your prototype timeline cannot wait.</p>
            </div>

            <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-neutral-900/40 border border-neutral-800/50">
              <div className="flex size-14 items-center justify-center rounded-xl bg-indigo-500/10 border border-indigo-500/20 mb-6">
                <ShieldCheck className="size-7 text-indigo-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Verified Authenticity</h3>
              <p className="text-neutral-400 leading-relaxed">We source directly from manufacturers. Zero counterfeit risk for mission-critical builds.</p>
            </div>

            <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-neutral-900/40 border border-neutral-800/50">
              <div className="flex size-14 items-center justify-center rounded-xl bg-purple-500/10 border border-purple-500/20 mb-6">
                <Target className="size-7 text-purple-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Volume Discounts</h3>
              <p className="text-neutral-400 leading-relaxed">Moving from prototype to production? Benefit from automatic scaling pricing tiers.</p>
            </div>

          </div>
        </div>
      </section>

      {/* Featured CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-600/5"></div>
        <div className="container relative z-10 mx-auto px-4 text-center">
          <Image src="/icons/icon-192.png" alt="Melotonics" width={64} height={64} className="mx-auto mb-6 opacity-80" />
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight">Ready to build?</h2>
          <Link href="/products">
            <Button size="lg" className="bg-white text-black hover:bg-neutral-200 mt-4 rounded-full px-8 h-14 text-lg">
              Explore the full catalog
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
