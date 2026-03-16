export default function TermsPage() {
  return (
    <div className="min-h-screen bg-neutral-950 px-4 py-20 text-neutral-50 selection:bg-blue-500/30">
      <div className="container mx-auto max-w-3xl prose prose-invert prose-neutral">
        <h1 className="text-4xl font-bold tracking-tight mb-8">Terms of Service</h1>
        <p className="text-neutral-400 mb-8">Last updated: {new Date().toLocaleDateString()}</p>
        
        <div className="space-y-6 text-neutral-300 leading-relaxed">
          <section>
            <h2 className="text-2xl font-semibold text-white mb-4 mt-8">1. Agreement to Terms</h2>
            <p>By accessing or using our platform, you agree to be bound by these Terms of Service. If you disagree with any part of the terms, then you may not access the service.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4 mt-8">2. Product Availability</h2>
            <p>Melotonics strives to keep inventory synchronized in real-time. However, due to the rapid nature of supply chains, an item may occasionally become backordered after purchasing. In such cases, we will issue a full refund or provide ship-date estimates immediately.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4 mt-8">3. Returns & Warranties</h2>
            <p>Because static-sensitive electronics can be damaged through mishandling (ESD), we cannot accept returns on ICs or sensors whose antistatic packaging has been opened. Please test your boards thoroughly. Hardware defects will be honored up to 30 days from delivery.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4 mt-8">4. Limitation of Liability</h2>
            <p>Melotonics shall not be held liable for any damages resulting from the use or inability to use our components in your projects. Our parts are not certified for use in life-support or mission-critical medical applications without explicit written consent from the manufacturers.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
