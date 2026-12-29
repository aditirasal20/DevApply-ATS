import { PricingTable } from "@clerk/react";

export default function Plan() {
  return <section id="pricing" className="tools" aria-labelledby="pricing-title">
    <div className="tools__intro"><h2 id="pricing-title" className="section-title">Choose Your Plan</h2><p className="lede">Start for Free and scale as you grow. Find the perfect plan for your career advancement needs.</p></div>
    <div className="panel panel__body"><PricingTable /></div>
  </section>;
}
