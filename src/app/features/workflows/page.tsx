"use client";

import { motion, useMotionValue, useMotionTemplate } from "framer-motion";
import { IconGitBranch, IconArrowRight, IconPlayerPlay, IconShieldCheck, IconRefresh, IconApi, IconMessageCircle, IconArrowLeft, IconBrain, IconBug, IconLock, IconPlug } from "@tabler/icons-react";
import Link from "next/link";
import { useState, MouseEvent } from "react";

const agentConversation = [
  { role: "agent", text: "What would you like to automate today?" },
  { role: "user", text: "When I get a new lead, enrich it and route to sales" },
  { role: "agent", text: "Got it! Which CRM are you using — HubSpot, Salesforce, or something else?" },
  { role: "user", text: "HubSpot" },
  { role: "agent", text: "And for enrichment, should I use Clearbit, Apollo, or both?" },
  { role: "user", text: "Try Apollo first, then Clearbit if Apollo fails" },
  { role: "agent", text: "Perfect. Building your workflow now..." },
];

const agenticAdvantages = [
  {
    icon: IconRefresh,
    title: "Self-Healing",
    description: "When an API changes or something breaks, the agent debugs itself, fixes the code, and learns to prevent the same issue. You just approve the change.",
    color: "from-emerald-500 to-green-600",
    visual: (
      <div className="space-y-2">
        <div className="flex items-center gap-2 rounded bg-red-500/10 px-2 py-1.5 text-xs text-red-400">
          <IconBug className="h-3.5 w-3.5" /> Error: HubSpot API rate limit exceeded
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <motion.div className="h-1.5 w-1.5 rounded-full bg-amber-500" animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 0.8, repeat: Infinity }} />
          Agent analyzing error...
        </div>
        <div className="flex items-center gap-2 rounded bg-emerald-500/10 px-2 py-1.5 text-xs text-emerald-400">
          <IconRefresh className="h-3.5 w-3.5" /> Fixed: Added exponential backoff + retry logic
        </div>
      </div>
    ),
  },
  {
    icon: IconMessageCircle,
    title: "Real Natural Language",
    description: "Not just prompt-to-workflow. The agent interviews you with clarifying questions before writing any code. Then use natural language to modify: \"make it faster\" or \"add a manual review step.\"",
    color: "from-violet-500 to-purple-600",
    visual: (
      <div className="space-y-1.5">
        <div className="text-[10px] text-muted-foreground">You: "Add a step to check for duplicates"</div>
        <div className="flex items-center gap-2 text-[10px] text-violet-400">
          <motion.div className="h-1.5 w-1.5 rounded-full bg-violet-500" animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 1, repeat: Infinity }} />
          Agent updating workflow...
        </div>
        <div className="rounded bg-violet-500/10 px-2 py-1 text-[10px] text-violet-300">✓ Added deduplication check before enrichment step</div>
      </div>
    ),
  },
  {
    icon: IconShieldCheck,
    title: "AI Security Review",
    description: "Every code change is reviewed for vulnerabilities. Set guardrails in plain English: \"Never send customer phone numbers to third-party tools\" — the agent enforces it.",
    color: "from-cyan-500 to-blue-600",
    visual: (
      <div className="space-y-2">
        <div className="rounded border border-cyan-500/20 bg-cyan-500/5 px-2 py-1.5">
          <div className="text-[10px] text-cyan-400 mb-1">Security Guardrails</div>
          <div className="text-[9px] text-muted-foreground">• Never expose API keys in logs</div>
          <div className="text-[9px] text-muted-foreground">• Don't send PII to external analytics</div>
        </div>
        <div className="flex items-center gap-1.5 text-[10px] text-green-400">
          <IconLock className="h-3 w-3" /> All changes reviewed & approved
        </div>
      </div>
    ),
  },
  {
    icon: IconApi,
    title: "Instant API Integration",
    description: "Say \"get my Fireflies transcripts\" — the agent handles API docs, authentication, headers, pagination, rate limits, and retries. MCP provides pre-wrapped tools for even faster setup.",
    color: "from-amber-500 to-orange-600",
    visual: (
      <div className="space-y-1.5">
        <div className="text-[10px] text-muted-foreground">You: "Connect to Fireflies"</div>
        <div className="text-[10px] text-amber-400">Agent: Authenticating via OAuth...</div>
        <div className="text-[10px] text-amber-400">Agent: Configuring webhook listener...</div>
        <div className="rounded bg-green-500/10 px-2 py-1 text-[10px] text-green-400">
          <IconPlug className="inline h-3 w-3 mr-1" /> Connected! Ready to receive transcripts
        </div>
      </div>
    ),
  },
];

const comparisonPoints = [
  { traditional: "Drag boxes, configure each step manually", agentic: "Describe outcome, agent builds the logic" },
  { traditional: "Debug errors yourself for hours", agentic: "Agent self-heals and learns from mistakes" },
  { traditional: "Read API docs, set up auth, handle pagination", agentic: "Say the tool name, agent handles the rest" },
  { traditional: "Static workflows that break silently", agentic: "Living workflows that adapt and improve" },
];

function GlowCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <motion.div
      className={`group relative rounded-2xl border border-violet-500/20 bg-[#0a0a1a]/80 p-6 backdrop-blur-sm ${className}`}
      onMouseMove={handleMouseMove}
    >
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition duration-500 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              400px circle at ${mouseX}px ${mouseY}px,
              rgba(139, 92, 246, 0.15),
              transparent 80%
            )
          `,
        }}
      />
      {children}
    </motion.div>
  );
}

function AgentConversation() {
  const [visibleMessages, setVisibleMessages] = useState(0);

  // Animate messages appearing one by one
  useState(() => {
    const interval = setInterval(() => {
      setVisibleMessages((prev) => {
        if (prev >= agentConversation.length) {
          clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 1200);
    return () => clearInterval(interval);
  });

  return (
    <div className="space-y-3">
      {agentConversation.slice(0, Math.max(visibleMessages, 3)).map((msg, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1, duration: 0.3 }}
          className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
        >
          {msg.role === "agent" && (
            <div className="mr-2 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-purple-600">
              <IconBrain className="h-4 w-4 text-white" />
            </div>
          )}
          <div
            className={`max-w-[80%] rounded-2xl px-3 py-2 text-sm ${
              msg.role === "user"
                ? "bg-violet-500/20 text-violet-200"
                : "bg-[#1a1a2e] text-violet-100"
            }`}
          >
            {msg.text}
          </div>
        </motion.div>
      ))}
      {visibleMessages >= agentConversation.length && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-4 rounded-xl bg-gradient-to-r from-emerald-500/10 to-green-500/10 border border-emerald-500/20 p-3"
        >
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs text-emerald-400 font-medium">Workflow built successfully</span>
          </div>
          <p className="text-xs text-emerald-200/60 mt-1">3 steps • Auto-retry enabled • Security reviewed</p>
        </motion.div>
      )}
    </div>
  );
}

export default function WorkflowsPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#030712]">
      {/* Animated background */}
      <div className="fixed inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-violet-900/20 via-[#030712] to-[#030712]" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%238b5cf6%22%20fill-opacity%3D%220.03%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')] opacity-50" />
        
        {/* Floating orbs */}
        <motion.div
          className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-violet-600/10 blur-3xl"
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute right-1/4 bottom-1/4 h-80 w-80 rounded-full bg-purple-600/10 blur-3xl"
          animate={{
            x: [0, -80, 0],
            y: [0, 60, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Navigation */}
      <nav className="relative z-50 mx-auto max-w-7xl px-4 py-6">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-violet-200/80 transition-colors hover:text-white">
            <IconArrowLeft className="h-5 w-5" />
            <span className="text-sm font-medium">Back to Home</span>
          </Link>
          <Link
            href="#"
            className="rounded-full bg-gradient-to-r from-violet-600 to-purple-600 px-6 py-2.5 text-sm font-medium text-white shadow-lg shadow-violet-500/25 transition-all hover:shadow-xl hover:shadow-violet-500/30"
          >
            Get Started Free
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 mx-auto max-w-7xl px-4 pb-20 pt-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", duration: 0.8 }}
            className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-purple-600 shadow-2xl shadow-violet-500/30"
          >
            <IconBrain className="h-10 w-10 text-white" />
          </motion.div>

          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mb-4 inline-block rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1.5 text-sm font-medium text-violet-300"
          >
            Agentic Workflows — Not Another Zapier
          </motion.span>

          <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-7xl">
            Describe the outcome,
            <span className="block bg-gradient-to-r from-violet-400 via-purple-400 to-fuchsia-400 bg-clip-text text-transparent">
              agent builds the rest
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-violet-200/60">
            Unlike Zapier or n8n where you drag boxes and configure each step, HiveBrain&apos;s AI agent 
            interviews you, figures out the logic, writes the code, and fixes itself when things break.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-purple-600 px-8 py-4 text-lg font-semibold text-white shadow-2xl shadow-violet-500/30 transition-all"
            >
              <IconPlayerPlay className="h-5 w-5" />
              Try it Now
              <IconArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-8 py-4 text-lg font-semibold text-violet-300 backdrop-blur-sm transition-all hover:border-violet-500/50"
            >
              See How It&apos;s Different
            </motion.button>
          </div>
        </motion.div>
      </section>

      {/* Interactive Demo Section */}
      <section className="relative z-10 mx-auto max-w-7xl px-4 py-20">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          {/* Agent Conversation */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <GlowCard className="p-8">
              <div className="mb-6 flex items-center gap-3">
                <div className="h-3 w-3 rounded-full bg-red-500" />
                <div className="h-3 w-3 rounded-full bg-yellow-500" />
                <div className="h-3 w-3 rounded-full bg-green-500" />
                <span className="ml-4 text-sm text-violet-200/40">hivebrain agent</span>
              </div>
              <AgentConversation />
            </GlowCard>
          </motion.div>

          {/* Description */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Like hiring a developer,<br />
              <span className="text-violet-400">not dragging boxes</span>
            </h2>
            <p className="text-lg text-violet-200/60">
              Traditional tools (Zapier, n8n, Make) require you to manually configure every step 
              and debug every error. With HiveBrain, you explain the outcome — like briefing 
              a developer — and the agent handles the implementation.
            </p>
            
            {/* Comparison Table */}
            <div className="rounded-xl border border-violet-500/20 bg-violet-500/5 overflow-hidden">
              <div className="grid grid-cols-2 text-xs font-medium">
                <div className="bg-violet-500/10 px-4 py-2 text-violet-300">Traditional Tools</div>
                <div className="bg-violet-500/20 px-4 py-2 text-violet-200">HiveBrain Agent</div>
              </div>
              {comparisonPoints.map((point, index) => (
                <div key={index} className="grid grid-cols-2 text-xs border-t border-violet-500/10">
                  <div className="px-4 py-2.5 text-violet-200/50">{point.traditional}</div>
                  <div className="px-4 py-2.5 text-violet-200 bg-violet-500/5">{point.agentic}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Agentic Advantages Grid */}
      <section className="relative z-10 mx-auto max-w-7xl px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            What makes agentic workflows different
          </h2>
          <p className="mt-4 text-lg text-violet-200/60">
            Four superpowers you won&apos;t find in traditional automation tools
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {agenticAdvantages.map((advantage, index) => (
            <motion.div
              key={advantage.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <GlowCard className="h-full">
                <div className={`mb-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r ${advantage.color} px-3 py-1 text-xs font-medium text-white`}>
                  <advantage.icon className="h-3.5 w-3.5" />
                  {advantage.title}
                </div>
                <p className="mb-4 text-sm text-violet-200/70">
                  {advantage.description}
                </p>
                <div className="rounded-xl bg-[#0a0a1a] border border-violet-500/10 p-4">
                  {advantage.visual}
                </div>
              </GlowCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 mx-auto max-w-4xl px-4 py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-violet-600 to-purple-700 p-12 text-center"
        >
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2240%22%20height%3D%2240%22%20viewBox%3D%220%200%2040%2040%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M0%200h40v40H0V0zm1%201v38h38V1H1z%22%20fill%3D%22%23fff%22%20fill-opacity%3D%22.05%22%2F%3E%3C%2Fsvg%3E')]" />
          
          <motion.div
            className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-white/10 blur-3xl"
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 4, repeat: Infinity }}
          />
          
          <div className="relative z-10">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Stop dragging boxes. Start describing outcomes.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-white/80">
              Experience the difference of agentic workflows — self-healing, naturally controlled, 
              and secure by design.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="#"
                className="rounded-full bg-white px-8 py-4 text-lg font-semibold text-violet-700 shadow-xl transition-all hover:bg-violet-50"
              >
                Try the Agent Free
              </Link>
              <Link
                href="/features/actions"
                className="flex items-center gap-2 rounded-full border border-white/30 px-8 py-4 text-lg font-semibold text-white transition-all hover:bg-white/10"
              >
                See AI Actions
                <IconArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-violet-500/10 py-8">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <p className="text-sm text-violet-200/40">
            © 2026 HiveBrain. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
