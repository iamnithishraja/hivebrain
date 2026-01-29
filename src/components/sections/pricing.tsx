"use client";

import { MovingBorder } from "@/components/ui/moving-border";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { IconCheck, IconSparkles } from "@tabler/icons-react";

const plans = [
  {
    name: "Starter",
    description: "For individuals and small teams getting started",
    price: "$0",
    period: "forever",
    features: [
      "1 workspace",
      "5 integrations",
      "100 AI actions/month",
      "3 active workflows",
      "Community support",
    ],
    cta: "Get Started Free",
    highlighted: false,
  },
  {
    name: "Pro",
    description: "For growing teams that need more power",
    price: "$29",
    period: "per user/month",
    features: [
      "Unlimited workspaces",
      "All integrations",
      "Unlimited AI actions",
      "Unlimited workflows",
      "Priority support",
      "Advanced analytics",
      "Custom webhooks",
      "Team collaboration",
    ],
    cta: "Start Free Trial",
    highlighted: true,
  },
  {
    name: "Enterprise",
    description: "For large organizations with custom needs",
    price: "Custom",
    period: "contact us",
    features: [
      "Everything in Pro",
      "Dedicated instance",
      "SSO & SAML",
      "Custom integrations",
      "SLA guarantee",
      "Dedicated success manager",
      "Security audit",
      "On-premise option",
    ],
    cta: "Contact Sales",
    highlighted: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="relative py-32">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/10 to-background" />
      <div className="absolute right-0 top-1/3 h-96 w-96 rounded-full bg-accent/10 blur-[128px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-block rounded-full bg-accent/10 px-4 py-1 text-sm font-medium text-accent">
            Pricing
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Simple, <span className="gradient-text">transparent</span> pricing
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Start free, upgrade when you need more. No hidden fees, no
            surprises.
          </p>
        </motion.div>

        {/* Pricing cards */}
        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={cn("relative", plan.highlighted && "lg:-mt-4 lg:mb-4")}
            >
              {plan.highlighted ? (
                <MovingBorder
                  duration={4000}
                  className="h-full p-6 lg:p-8"
                  borderRadius="1.5rem"
                >
                  <PricingCardContent plan={plan} />
                </MovingBorder>
              ) : (
                <div className="h-full rounded-3xl border border-border/50 bg-card/50 p-6 backdrop-blur-sm lg:p-8">
                  <PricingCardContent plan={plan} />
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* FAQ teaser */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <p className="text-muted-foreground">
            Have questions?{" "}
            <a href="#" className="font-medium text-primary hover:underline">
              Check our FAQ
            </a>{" "}
            or{" "}
            <a href="#" className="font-medium text-primary hover:underline">
              contact support
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function PricingCardContent({
  plan,
}: {
  plan: (typeof plans)[0];
}) {
  return (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div>
        {plan.highlighted && (
          <div className="mb-4 inline-flex items-center gap-1 rounded-full bg-primary/20 px-3 py-1 text-xs font-medium text-primary">
            <IconSparkles className="h-3 w-3" />
            Most Popular
          </div>
        )}
        <h3 className="text-xl font-bold">{plan.name}</h3>
        <p className="mt-2 text-sm text-muted-foreground">{plan.description}</p>
      </div>

      {/* Price */}
      <div className="mt-6">
        <span className="text-4xl font-bold">{plan.price}</span>
        {plan.period !== "contact us" && (
          <span className="ml-2 text-muted-foreground">/{plan.period}</span>
        )}
        {plan.period === "contact us" && (
          <span className="ml-2 text-muted-foreground">{plan.period}</span>
        )}
      </div>

      {/* Features */}
      <ul className="mt-8 flex-1 space-y-4">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-3">
            <IconCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
            <span className="text-sm text-muted-foreground">{feature}</span>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <button
        className={cn(
          "mt-8 w-full rounded-xl py-3 text-sm font-semibold transition-all",
          plan.highlighted
            ? "bg-gradient-to-r from-primary to-accent text-white shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30"
            : "border border-border/50 bg-card text-foreground hover:bg-primary/10 hover:border-primary/30"
        )}
      >
        {plan.cta}
      </button>
    </div>
  );
}
