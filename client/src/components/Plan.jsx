import { PricingTable } from "@clerk/react";

export default function Plan() {
  return <section id="pricing" className="marketing-section" aria-labelledby="pricing-title">
    <div className="text-center flex flex-col items-center gap-4 mb-10"><h2 id="pricing-title" className="section-title">Choose Your Plan</h2><p className="section-copy">Start for Free and scale as you grow. Find the perfect plan for your career advancement needs.</p></div>
    <div className="rounded-2xl border border-gray-200 bg-[#fafaf8] p-3 sm:p-6"><PricingTable /></div>
  </section>;
}
