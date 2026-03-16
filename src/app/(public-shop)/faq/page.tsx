import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function FAQPage() {
  const faqs = [
    {
      question: "Do you ship internationally?",
      answer: "Yes, we ship to over 150 countries worldwide using reliable carriers like DHL, FedEx, and UPS to ensure safe delivery of sensitive electronic components.",
    },
    {
      question: "Are your components guaranteed authentic?",
      answer: "Absolutely. We are an authorized distributor for all brands we carry. Every single component in our inventory is procured directly from the manufacturer or their authorized master distributors. We maintain a strict zero-tolerance policy for counterfeit parts.",
    },
    {
      question: "What is your return policy?",
      answer: "We accept returns on un-opened, non-ESD-sensitive components within 30 days of purchase. Static-sensitive devices (like ICs and Mosfets) cannot be returned once their protective shielding has been breached due to quality control safety.",
    },
    {
      question: "Do you offer wholesale or bulk discounts?",
      answer: "Yes! If you are transitioning from prototype to production runs, please reach out to our enterprise sales team via the Contact page to discuss custom tier pricing and scheduled tape-and-reel deliveries.",
    },
    {
      question: "How long does order processing take?",
      answer: "Orders placed before 2 PM EST are processed and shipped the exact same business day. Delivery times depend on the shipping method selected at checkout.",
    }
  ];

  return (
    <div className="min-h-screen bg-neutral-950 px-4 py-20 text-neutral-50 selection:bg-blue-500/30">
      <div className="container mx-auto max-w-3xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold tracking-tight mb-4">Frequently Asked Questions</h1>
          <p className="text-neutral-400">Everything you need to know about purchasing and shipping.</p>
        </div>

        <div className="bg-neutral-900/30 border border-neutral-800 rounded-2xl p-6 md:p-8 backdrop-blur-sm">
          <Accordion className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-neutral-800">
                <AccordionTrigger className="text-left font-medium text-[15px] hover:text-blue-400 transition-colors">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-neutral-400 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </div>
  );
}
