import { Undo2, Clock, ShieldCheck, Mail } from "lucide-react";

export default function ReturnsPage() {
  return (
    <div className="min-h-screen bg-neutral-950 px-4 py-20 text-neutral-50 selection:bg-blue-500/30">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16">
          <div className="flex size-16 items-center justify-center rounded-2xl bg-blue-500/10 border border-blue-500/20 mx-auto mb-6 shadow-inner">
            <Undo2 className="size-8 text-blue-400" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-white">
            Return Policy
          </h1>
          <p className="text-lg text-neutral-400 max-w-2xl mx-auto leading-relaxed">
            We stand behind the quality of our components. If you are not completely satisfied with your purchase, our streamlined return process is here to help.
          </p>
        </div>

        <div className="space-y-12">
          
          <section className="bg-neutral-900/40 border border-neutral-800/50 rounded-2xl p-8 backdrop-blur-sm">
            <h2 className="text-2xl font-semibold mb-6 flex items-center gap-3 border-b border-neutral-800 pb-4">
              <Clock className="size-6 text-blue-400" />
              Return Window
            </h2>
            <p className="text-neutral-300 leading-relaxed mb-4">
              You have <span className="text-white font-medium">30 days</span> from the date of delivery to return eligible items for a full refund or exchange. After 30 days, we cannot offer you a refund or exchange.
            </p>
            <p className="text-neutral-300 leading-relaxed">
              To be eligible for a return, your item must be unused, in the same condition that you received it, and in its original packaging. Sensitive electronic components (like microcontrollers or ICs) must remain in their original anti-static bags.
            </p>
          </section>

          <section className="bg-neutral-900/40 border border-neutral-800/50 rounded-2xl p-8 backdrop-blur-sm">
            <h2 className="text-2xl font-semibold mb-6 flex items-center gap-3 border-b border-neutral-800 pb-4">
              <ShieldCheck className="size-6 text-emerald-400" />
              Non-Returnable Items
            </h2>
            <ul className="list-disc list-inside text-neutral-300 leading-relaxed space-y-2">
              <li>Custom-cut wires, cables, or shrink tubing.</li>
              <li>Components that show signs of soldering, mounting, or physical modification.</li>
              <li>Downloadable software products, licenses, or firmware.</li>
              <li>Any item not in its original condition, damaged, or missing parts for reasons not due to our error.</li>
            </ul>
          </section>

          <section className="bg-neutral-900/40 border border-neutral-800/50 rounded-2xl p-8 backdrop-blur-sm">
            <h2 className="text-2xl font-semibold mb-6 flex items-center gap-3 border-b border-neutral-800 pb-4">
              <Undo2 className="size-6 text-indigo-400" />
              How to Initiate a Return
            </h2>
            <div className="space-y-4 text-neutral-300">
              <p>
                <strong className="text-white">1. Log in to your Account:</strong> Navigate to your <span className="text-blue-400">Orders</span> dashboard.
              </p>
              <p>
                <strong className="text-white">2. Select the Order:</strong> Find the specific order containing the item you wish to return.
              </p>
              <p>
                <strong className="text-white">3. Submit Request:</strong> Click the "Request Return" button next to the item, provide a reason, and submit.
              </p>
              <p>
                <strong className="text-white">4. Await Approval:</strong> Our admin team will review your request within 24-48 hours. Once approved, you will receive an RMA (Return Merchandise Authorization) number and shipping instructions via email.
              </p>
            </div>
          </section>

          <section className="bg-neutral-900/40 border border-neutral-800/50 rounded-2xl p-8 backdrop-blur-sm">
            <h2 className="text-2xl font-semibold mb-6 flex items-center gap-3 border-b border-neutral-800 pb-4">
              <Mail className="size-6 text-purple-400" />
              Refunds Processing
            </h2>
            <p className="text-neutral-300 leading-relaxed">
              Once your return is received and inspected, we will send you an email to notify you that we have received your returned item. We will also notify you of the approval or rejection of your refund.
            </p>
            <p className="text-neutral-300 leading-relaxed mt-4">
              If approved, your refund will be processed, and a credit will automatically be applied to your credit card or original method of payment within <span className="text-white font-medium">5-7 business days</span>. Please note that original shipping costs are non-refundable.
            </p>
          </section>

        </div>
      </div>
    </div>
  );
}
