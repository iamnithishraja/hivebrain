"use client";

import { motion, useMotionValue, useMotionTemplate } from "framer-motion";
import { IconGitBranch, IconArrowRight, IconPlayerPlay, IconClock, IconBolt, IconArrowLeft } from "@tabler/icons-react";
import Link from "next/link";
import { useState, MouseEvent } from "react";

const workflowSteps = [
  { icon: "📊", label: "Trigger", description: "When new lead arrives in HubSpot" },
  { icon: "🔄", label: "Process", description: "Enrich data & score lead" },
  { icon: "📧", label: "Action", description: "Add to Slack channel" },
  { icon: "✅", label: "Complete", description: "Update CRM status" },
];

const exampleWorkflows = [
  {
    title: "Sales Pipeline Automation",
    prompt: "Send daily sales report to Slack every morning",
    triggers: ["HubSpot", "Slack"],
    color: "from-violet-500 to-purple-600",
  },
  {
    title: "Lead Sync Workflow",
    prompt: "Sync new HubSpot leads to Google Sheets",
    triggers: ["HubSpot", "Google Sheets"],
    color: "from-fuchsia-500 to-pink-600",
  },
  {
    title: "Support Ticket Flow",
    prompt: "Create Jira ticket when customer support email arrives",
    triggers: ["Gmail", "Jira"],
    color: "from-indigo-500 to-violet-600",
  },
  {
    title: "Meeting Notes Sync",
    prompt: "Transcribe meetings and post summary to Notion",
    triggers: ["Google Meet", "Notion"],
    color: "from-purple-500 to-indigo-600",
  },
];

const benefits = [
  { icon: IconClock, title: "Save 10+ hours/week", description: "Automate repetitive tasks instantly" },
  { icon: IconBolt, title: "Zero Code Required", description: "Just describe what you want in plain English" },
  { icon: IconBolt, title: "Real-time Execution", description: "Watch workflows run with full transparency" },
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

function WorkflowVisualizer() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <div className="relative">
      {/* Animated connection lines */}
      <svg className="absolute left-1/2 top-0 h-full w-1 -translate-x-1/2" style={{ zIndex: 0 }}>
        <motion.line
          x1="2"
          y1="0"
          x2="2"
          y2="100%"
          stroke="url(#gradient)"
          strokeWidth="2"
          strokeDasharray="8 4"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#a855f7" />
          </linearGradient>
        </defs>
      </svg>

      <div className="relative z-10 space-y-6">
        {workflowSteps.map((step, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15, duration: 0.5 }}
            onHoverStart={() => setActiveStep(index)}
            className="flex items-center gap-4"
          >
            <motion.div
              className={`relative flex h-16 w-16 items-center justify-center rounded-xl border-2 transition-all duration-300 ${
                activeStep === index
                  ? "border-violet-500 bg-violet-500/20 shadow-lg shadow-violet-500/30"
                  : "border-violet-500/30 bg-[#0a0a1a]"
              }`}
              whileHover={{ scale: 1.1 }}
            >
              <span className="text-2xl">{step.icon}</span>
              {activeStep === index && (
                <motion.div
                  className="absolute -inset-1 rounded-xl bg-violet-500/20 blur-lg"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                />
              )}
            </motion.div>
            <div className="flex-1">
              <p className="font-semibold text-white">{step.label}</p>
              <p className="text-sm text-violet-200/60">{step.description}</p>
            </div>
            {index < workflowSteps.length - 1 && (
              <motion.div
                animate={{ y: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="text-violet-500"
              >
                ↓
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>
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
            <IconGitBranch className="h-10 w-10 text-white" />
          </motion.div>

          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mb-4 inline-block rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1.5 text-sm font-medium text-violet-300"
          >
            Automated Workflows
          </motion.span>

          <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-7xl">
            Build workflows with
            <span className="block bg-gradient-to-r from-violet-400 via-purple-400 to-fuchsia-400 bg-clip-text text-transparent">
              natural language
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-violet-200/60">
            Just describe what you want in plain English. HiveBrain understands your intent and builds 
            powerful automations that connect all your tools seamlessly.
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
              Watch Demo
            </motion.button>
          </div>
        </motion.div>
      </section>

      {/* Interactive Demo Section */}
      <section className="relative z-10 mx-auto max-w-7xl px-4 py-20">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          {/* Workflow Visualizer */}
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
                <span className="ml-4 text-sm text-violet-200/40">workflow.hivebrain</span>
              </div>
              <WorkflowVisualizer />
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
              Describe once,<br />
              <span className="text-violet-400">automate forever</span>
            </h2>
            <p className="text-lg text-violet-200/60">
              Traditional automation tools require hours of configuration. With HiveBrain, 
              just tell us what you need in plain English — our AI handles the rest.
            </p>
            
            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-500/20 text-violet-400">
                    <benefit.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">{benefit.title}</h4>
                    <p className="text-sm text-violet-200/60">{benefit.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Example Workflows Grid */}
      <section className="relative z-10 mx-auto max-w-7xl px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Ready-to-use workflow templates
          </h2>
          <p className="mt-4 text-lg text-violet-200/60">
            Get started instantly with pre-built automations
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {exampleWorkflows.map((workflow, index) => (
            <motion.div
              key={workflow.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <GlowCard className="h-full">
                <div className={`mb-4 inline-block rounded-full bg-gradient-to-r ${workflow.color} px-3 py-1 text-xs font-medium text-white`}>
                  Template
                </div>
                <h3 className="mb-2 text-xl font-semibold text-white">{workflow.title}</h3>
                <div className="mb-4 rounded-xl bg-violet-500/10 p-4">
                  <p className="font-mono text-sm text-violet-300">
                    &quot;{workflow.prompt}&quot;
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-violet-200/40">Connects:</span>
                  {workflow.triggers.map((trigger) => (
                    <span
                      key={trigger}
                      className="rounded-full bg-violet-500/20 px-3 py-1 text-xs font-medium text-violet-300"
                    >
                      {trigger}
                    </span>
                  ))}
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
              Ready to automate your workflows?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-white/80">
              Join thousands of teams saving hours every week with intelligent automation.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="#"
                className="rounded-full bg-white px-8 py-4 text-lg font-semibold text-violet-700 shadow-xl transition-all hover:bg-violet-50"
              >
                Start Free Trial
              </Link>
              <Link
                href="/features/actions"
                className="flex items-center gap-2 rounded-full border border-white/30 px-8 py-4 text-lg font-semibold text-white transition-all hover:bg-white/10"
              >
                Explore AI Actions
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
