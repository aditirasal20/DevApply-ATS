import React from "react";
import { IconCheck, IconPlan } from "../components/icons";
import { PageHeader, Spinner } from "../components/ui";
import axios from "axios";
import toast from "react-hot-toast";
import { useAuth } from "@clerk/react";
import { useState } from "react";

const plans = [
  {
    name: "Free",
    price: "₹0",
    credits: "100 Credits",
    description: "Perfect to explore ResumeLint",
    features: [
      "Resume Analyzer",
      "Basic AI Features",
      "Standard Processing Speed",
    ],
    highlight: false,
  },
  {
    name: "Pro",
    price: "₹499",
    credits: "1000 Credits",
    description: "For serious job hunters",
    features: [
      "Everything in Free",
      "Priority AI Processing",
      "Advanced Resume Insights",
      "Premium Support",
    ],
    highlight: true,
  },
  {
    name: "Premium",
    price: "₹999",
    credits: "Unlimited Credits",
    description: "Unlimited power",
    features: [
      "Everything in Pro",
      "Unlimited AI Usage",
      "Early Feature Access",
      "VIP Experience",
    ],
    highlight: false,
  },
];

export default function Pricing() {
  const { getToken } = useAuth();

  const [loadingPlan, setLoadingPlan] = useState(null);

  const handleUpgrade = async (planType) => {
    try {
      setLoadingPlan(planType); // ⭐ lock button

      const token = await getToken();
      const BASE_URL = import.meta.env.VITE_API_URL;

      const res = await axios.post(
        `${BASE_URL}/api/subscription/upgrade`,
        { planType },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      toast.success(res.data.message);
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Upgrade failed");
    } finally {
      setLoadingPlan(null); // ⭐ unlock button
    }
  };

  return (
    <div className="app-page">
      <PageHeader index="07" section="Account" icon={IconPlan} title="Upgrade Your Experience" description="Choose the plan that matches your ambition." />
      <div className="plans">
        {plans.map((plan) => {
          const busy = loadingPlan === plan.name.toLowerCase();
          return (
            <section key={plan.name} className={`plan ${plan.highlight ? "plan--featured band" : ""}`}>
              <div className="plan__id">
                {plan.highlight && <span className="stamp">Recommended</span>}
                <h2>{plan.name}</h2>
                <p>{plan.description}</p>
              </div>
              <div className="plan__price">
                <div><span className="figure">{plan.price}</span><span className="plan__per"> / month</span></div>
                <p className="plan__credits">{plan.credits}</p>
              </div>
              <ul className="plan__features">
                {plan.features.map((feature) => <li key={feature}><IconCheck size={18} /><span>{feature}</span></li>)}
              </ul>
              <button
                disabled={loadingPlan !== null}
                aria-busy={busy}
                onClick={() => handleUpgrade(plan.name.toLowerCase())}
                className={`btn btn--lg ${plan.highlight ? "btn--mark" : "btn--outline"}`}
              >
                {busy && <Spinner />}
                {loadingPlan === plan.name.toLowerCase() ? "Processing..." : plan.highlight ? "Upgrade to Pro" : "Choose Plan"}
              </button>
            </section>
          );
        })}
      </div>
    </div>
  );
}
