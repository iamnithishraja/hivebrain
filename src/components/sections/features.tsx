"use client";

import { AnimatedCard } from "@/components/ui/animated-card";
import { motion } from "framer-motion";
import {
  IconBolt,
  IconBrain,
  IconMessages,
  IconRocket,
  IconWand,
  IconGitBranch,
  IconArrowRight,
} from "@tabler/icons-react";
import Link from "next/link";

const features = [
  {
    category: "Agentic Workflows",
    title: "Self-Building Automations",
    description:
      "Unlike Zapier or n8n, you don't drag boxes or configure steps. Describe your outcome, and our AI agent figures out the logic, writes the code, and fixes itself when things break.",
    icon: IconGitBranch,
    color: "from-violet-500 to-purple-600",
    link: "/features/workflows",
    examples: [
      "When a lead comes in, enrich it, score it, and route to the right rep",
      "Monitor my inbox and create tickets when customers report bugs",
      "Sync meeting transcripts to Notion and extract action items",
    ],
    image: (
      <div className="relative h-48 w-full overflow-hidden rounded-xl bg-gradient-to-br from-violet-500/10 to-purple-600/10 p-4">
        <div className="space-y-2">
          {/* Agent thinking */}
          <div className="flex items-start gap-2">
            <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-violet-500/30">
              <span className="text-xs">🤖</span>
            </div>
            <div className="rounded-lg bg-violet-500/10 px-2 py-1.5">
              <p className="text-[10px] text-violet-200/80">What CRM do you use? HubSpot or Salesforce?</p>
            </div>
          </div>
          {/* User response */}
          <div className="flex justify-end">
            <div className="rounded-lg bg-violet-500/20 px-2 py-1.5">
              <p className="text-[10px] text-violet-300">HubSpot</p>
            </div>
          </div>
          {/* Agent building */}
          <div className="flex items-center gap-2 text-[10px] text-violet-200/60">
            <motion.div
              className="h-1.5 w-1.5 rounded-full bg-violet-500"
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            />
            Building workflow... connecting HubSpot API
          </div>
          {/* Self-heal indicator */}
          <div className="mt-1 flex items-center gap-1.5 rounded bg-green-500/10 px-2 py-1">
            <div className="h-1.5 w-1.5 rounded-full bg-green-500" />
            <span className="text-[9px] text-green-400">Self-healing enabled</span>
          </div>
        </div>
        <motion.div
          className="absolute right-4 top-4 h-20 w-20 rounded-full bg-violet-500/20 blur-2xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
      </div>
    ),
  },
  {
    category: "Quick Actions",
    title: "Instant AI Actions",
    description:
      "Execute complex tasks with a single prompt. AI handles all the tool calls and orchestration automatically.",
    icon: IconBolt,
    color: "from-amber-500 to-orange-600",
    link: "/features/actions",
    examples: [
      "Schedule team standup via Google Meet for tomorrow",
      "Pull last month's revenue from HubSpot and chart it",
      "Find all overdue Jira tickets and notify assignees",
    ],
    image: (
      <div className="relative h-48 w-full overflow-hidden rounded-xl bg-gradient-to-br from-amber-500/10 to-orange-600/10 p-4">
        <div className="space-y-3">
          <div className="rounded-lg bg-amber-500/10 p-3">
            <p className="text-xs text-amber-200/80">
              &quot;Fix a meeting with the growth team using Google Meet&quot;
            </p>
          </div>
          <div className="space-y-2 rounded-lg bg-background/30 p-3">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <div className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-500" />
              Fetching team members from Slack...
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <div className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-500" />
              Creating Google Meet invite...
            </div>
            <div className="flex items-center gap-2 text-xs text-green-400">
              <div className="h-1.5 w-1.5 rounded-full bg-green-500" />
              Meeting scheduled for 3:00 PM ✓
            </div>
          </div>
        </div>
        <motion.div
          className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-amber-500/20 blur-2xl"
          animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.7, 0.4] }}
          transition={{ duration: 2.5, repeat: Infinity }}
        />
      </div>
    ),
  },
  {
    category: "AI Assistant",
    title: "Context-Aware Chat",
    description:
      "Ask questions like ChatGPT, but with full access to all your connected tools and real-time company data.",
    icon: IconBrain,
    color: "from-cyan-500 to-blue-600",
    link: "/features/chat",
    examples: [
      "What's our current MRR trend?",
      "Who hasn't responded to the client proposal?",
      "Summarize this week's engineering progress",
    ],
    image: (
      <div className="relative h-48 w-full overflow-hidden rounded-xl bg-gradient-to-br from-cyan-500/10 to-blue-600/10 p-4">
        <div className="space-y-3">
          <div className="flex gap-2">
            <div className="h-6 w-6 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600" />
            <div className="flex-1 rounded-lg rounded-tl-none bg-background/30 p-2">
              <p className="text-xs text-muted-foreground">
                What&apos;s our pipeline value this quarter?
              </p>
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <div className="flex-1 rounded-lg rounded-tr-none bg-cyan-500/20 p-2">
              <p className="text-xs text-cyan-200/80">
                Based on HubSpot data, your Q1 pipeline is $2.4M across 47
                deals. Top opportunities: Acme Corp ($340K), TechFlow ($280K)...
              </p>
            </div>
          </div>
        </div>
        <motion.div
          className="absolute -bottom-4 -left-4 h-24 w-24 rounded-full bg-cyan-500/20 blur-2xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
        />
      </div>
    ),
  },
];

const additionalFeatures = [
  {
    title: "Self-Healing Workflows",
    description:
      "When something breaks, the agent debugs, fixes its own code, and learns to prevent future errors. You just approve.",
    icon: IconWand,
  },
  {
    title: "AI Security Review",
    description:
      "Every change is reviewed for vulnerabilities. Set guardrails like \"never expose customer phone numbers\" in plain English.",
    icon: IconMessages,
  },
  {
    title: "Instant API Connections",
    description:
      "Say what tool you want, agent handles auth, headers, pagination, and retries. No docs required.",
    icon: IconRocket,
  },
];

export function Features() {
  return (
    <section id="features" className="relative py-32">
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-30" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-block rounded-full bg-primary/10 px-4 py-1 text-sm font-medium text-primary">
            Powerful Features
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Three ways to{" "}
            <span className="gradient-text">supercharge your work</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            From automated workflows to instant actions and intelligent Q&A —
            HiveBrain adapts to how you work.
          </p>
        </motion.div>

        {/* Main features */}
        <div className="mt-20 grid gap-8 lg:grid-cols-3">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <AnimatedCard className="h-full">
                {/* Category badge */}
                <div
                  className={`mb-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r ${feature.color} bg-opacity-10 px-3 py-1 text-xs font-medium`}
                >
                  <feature.icon className="h-3.5 w-3.5" />
                  {feature.category}
                </div>

                {/* Title and description */}
                <h3 className="text-xl font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {feature.description}
                </p>

                {/* Visual */}
                <div className="mt-6">{feature.image}</div>

                {/* Examples */}
                <div className="mt-6 space-y-2">
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Example prompts
                  </p>
                  {feature.examples.map((example, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2 text-sm text-muted-foreground"
                    >
                      <span className="mt-1 text-primary">→</span>
                      <span>&quot;{example}&quot;</span>
                    </div>
                  ))}
                </div>

                {/* Learn More link */}
                <Link
                  href={feature.link}
                  className={`mt-6 flex items-center gap-2 text-sm font-medium transition-colors bg-gradient-to-r ${feature.color} bg-clip-text text-transparent hover:opacity-80`}
                >
                  Learn more
                  <IconArrowRight className="h-4 w-4 text-primary" />
                </Link>
              </AnimatedCard>
            </motion.div>
          ))}
        </div>

        {/* Additional features */}
        <div className="mt-20 grid gap-6 sm:grid-cols-3">
          {additionalFeatures.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group rounded-xl border border-border/50 bg-card/30 p-6 transition-all hover:border-primary/30 hover:bg-card/50"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all group-hover:bg-primary group-hover:text-white">
                <feature.icon className="h-6 w-6" />
              </div>
              <h4 className="font-semibold">{feature.title}</h4>
              <p className="mt-2 text-sm text-muted-foreground">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
