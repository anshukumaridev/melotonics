import { XCircle, AlertTriangle, CreditCard, HelpCircle } from "lucide-react";

export default function CancellationPage() {
  return (
    <div className="min-h-screen bg-neutral-950 px-4 py-20 text-neutral-50 selection:bg-blue-500/30">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16">
          <div className="flex size-16 items-center justify-center rounded-2xl bg-red-500/10 border border-red-500/20 mx-auto mb-6 shadow-inner">
            <XCircle className="size-8 text-red-500" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-white">
            Cancellation Policy
          </h1>
          <p className="text-lg text-neutral-400 max-w-2xl mx-auto leading-relaxed">
            We process orders rapidly to ensure fast delivery. Here is everything you need to know about canceling an order on Melotonics.
          </p>
        </div>

        <div className="space-y-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <section className="bg-neutral-900/40 border border-neutral-800/50 rounded-2xl p-8 backdrop-blur-sm hover:border-blue-500/30 transition-colors">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-3">
                <AlertTriangle className="size-5 text-amber-500" />
                Pre-Shipment Cancellations
              </h2>
              <p className="text-neutral-300 leading-relaxed text-sm">
                Orders can be canceled directly from your <span className="text-white font-medium">Orders dashboard</span> as long as the status is marked as <span className="bg-neutral-800 px-2 py-0.5 rounded text-xs">PENDING</span> or <span className="bg-neutral-800 px-2 py-0.5 rounded text-xs">PROCESSING</span>. Pre-shipment cancellations are immediate and bypass administrative reviews.
              </p>
            </section>

            <section className="bg-neutral-900/40 border border-neutral-800/50 rounded-2xl p-8 backdrop-blur-sm hover:border-blue-500/30 transition-colors">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-3">
                <XCircle className="size-5 text-red-400" />
                Post-Shipment Cancellations
              </h2>
              <p className="text-neutral-300 leading-relaxed text-sm">
                If the order has already been marked as <span className="bg-neutral-800 px-2 py-0.5 rounded text-xs">SHIPPED</span>, it can no longer be canceled. You will need to wait for the package to arrive and initiate a standard Return request instead.
              </p>
            </section>
          </div>

          <section className="bg-neutral-900/40 border border-neutral-800/50 rounded-2xl p-8 backdrop-blur-sm mt-8">
            <h2 className="text-2xl font-semibold mb-6 flex items-center gap-3 border-b border-neutral-800 pb-4">
              <CreditCard className="size-6 text-emerald-400" />
              Refund Timeline for Cancellations
            </h2>
            <div className="space-y-4 text-neutral-300">
              <p>
                When a successful cancellation request is processed, the refund is initiated automatically to your original payment method. 
              </p>
              <ul className="list-disc list-inside space-y-2 mt-4 ml-2">
                <li><strong>Credit/Debit Cards:</strong> Typically reflect within 3-5 business days depending on your bank.</li>
                <li><strong>Digital Wallets (UPI, PayPal, Apple Pay):</strong> Usually process within 24-48 hours.</li>
                <li><strong>Store Credit:</strong> Instant availability to your Melotonics account balance.</li>
              </ul>
            </div>
          </section>

          <section className="bg-neutral-900/40 border border-neutral-800/50 rounded-2xl p-8 backdrop-blur-sm flex items-start gap-4 border-blue-500/20 bg-blue-500/5">
            <HelpCircle className="size-6 text-blue-400 shrink-0 mt-1" />
            <div>
              <h2 className="text-lg font-semibold text-white mb-2">Need Help Canceling?</h2>
              <p className="text-neutral-300 text-sm">
                If you encounter any issues finding the cancel button or if your order requires immediate attention, please contact our support team immediately at <a href="mailto:support@melotonics.com" className="text-blue-400 hover:underline">support@melotonics.com</a> with the subject line <strong>URGENT CANCELLATION: Order #...</strong>
              </p>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}
