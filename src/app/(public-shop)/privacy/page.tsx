export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-neutral-950 px-4 py-20 text-neutral-50 selection:bg-blue-500/30">
      <div className="container mx-auto max-w-3xl prose prose-invert prose-neutral">
        <h1 className="text-4xl font-bold tracking-tight mb-8">Privacy Policy</h1>
        <p className="text-neutral-400 mb-8">Last updated: {new Date().toLocaleDateString()}</p>
        
        <div className="space-y-6 text-neutral-300 leading-relaxed">
          <section>
            <h2 className="text-2xl font-semibold text-white mb-4 mt-8">1. Information We Collect</h2>
            <p>We collect information you provide directly to us when you create an account, purchase products, request customer support, or otherwise communicate with us. This includes:</p>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li>Name, email address, and phone number</li>
              <li>Shipping and billing addresses</li>
              <li>Payment information (processed securely through our providers)</li>
              <li>Order history and component preferences</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4 mt-8">2. How We Use Your Information</h2>
            <p>We use the information we collect to:</p>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li>Process your transactions and automatically fulfill your component orders</li>
              <li>Send you technical notices, updates, security alerts, and support messages</li>
              <li>Respond to your comments, questions, and requests</li>
              <li>Analyze trends and track platform usage to improve our store</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4 mt-8">3. Data Security</h2>
            <p>We implement strict security measures to protect your personal information. All sessions are cryptographically signed using Better Auth. We do not store full credit card details on our servers; payments are processed entirely through certified PCI-compliant gateways.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4 mt-8">4. Contact Us</h2>
            <p>If you have any questions about this Privacy Policy, please contact us at <a href="mailto:privacy@melotonics.com" className="text-blue-400 hover:underline">privacy@melotonics.com</a>.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
