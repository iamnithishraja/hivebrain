"use client";

import { motion, AnimatePresence, useMotionValue, useMotionTemplate } from "framer-motion";
import { IconBolt, IconArrowRight, IconArrowLeft, IconSend, IconCheck, IconLoader2, IconSparkles, IconRocket, IconClock } from "@tabler/icons-react";
import Link from "next/link";
import { useState, useEffect, MouseEvent } from "react";

const demoActions = [
  {
    prompt: "Schedule team standup via Google Meet for tomorrow at 10am",
    steps: [
      { text: "Fetching team members from Slack...", duration: 800 },
      { text: "Checking calendar availability...", duration: 600 },
      { text: "Creating Google Meet invite...", duration: 700 },
      { text: "Sending invitations...", duration: 500 },
    ],
    result: "Meeting scheduled for tomorrow 10:00 AM ✓",
  },
  {
    prompt: "Pull last month's revenue from HubSpot and create a chart",
    steps: [
      { text: "Connecting to HubSpot API...", duration: 600 },
      { text: "Retrieving revenue data...", duration: 900 },
      { text: "Processing 847 deals...", duration: 700 },
      { text: "Generating visualization...", duration: 800 },
    ],
    result: "Chart created: $2.4M total revenue (+18% MoM) ✓",
  },
  {
    prompt: "Find all overdue Jira tickets and notify assignees",
    steps: [
      { text: "Scanning Jira projects...", duration: 700 },
      { text: "Identifying overdue items...", duration: 600 },
      { text: "Found 12 overdue tickets...", duration: 400 },
      { text: "Sending Slack notifications...", duration: 800 },
    ],
    result: "12 assignees notified via Slack ✓",
  },
];

const actionExamples = [
  { icon: "📊", title: "Data Analysis", description: "Pull and analyze data from any connected tool" },
  { icon: "📅", title: "Smart Scheduling", description: "Book meetings considering all calendars" },
  { icon: "📧", title: "Communication", description: "Draft and send messages across platforms" },
  { icon: "🔔", title: "Notifications", description: "Alert the right people at the right time" },
  { icon: "📝", title: "Documentation", description: "Create docs, tickets, and notes automatically" },
  { icon: "🔄", title: "Sync & Update", description: "Keep data consistent across all your tools" },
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
      className={`group relative rounded-2xl border border-amber-500/20 bg-[#0a0a0f]/80 backdrop-blur-sm ${className}`}
      onMouseMove={handleMouseMove}
    >
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition duration-500 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              400px circle at ${mouseX}px ${mouseY}px,
              rgba(251, 191, 36, 0.12),
              transparent 80%
            )
          `,
        }}
      />
      {children}
    </motion.div>
  );
}

function ActionSimulator() {
  const [activeDemo, setActiveDemo] = useState(0);
  const [currentStep, setCurrentStep] = useState(-1);
  const [isComplete, setIsComplete] = useState(false);
  const [isRunning, setIsRunning] = useState(false);

  const runDemo = () => {
    if (isRunning) return;
    setIsRunning(true);
    setCurrentStep(0);
    setIsComplete(false);
  };

  useEffect(() => {
    if (currentStep >= 0 && currentStep < demoActions[activeDemo].steps.length) {
      const timer = setTimeout(() => {
        setCurrentStep((prev) => prev + 1);
      }, demoActions[activeDemo].steps[currentStep].duration);
      return () => clearTimeout(timer);
    } else if (currentStep >= demoActions[activeDemo].steps.length) {
      setIsComplete(true);
      setIsRunning(false);
    }
  }, [currentStep, activeDemo]);

  const selectDemo = (index: number) => {
    setActiveDemo(index);
    setCurrentStep(-1);
    setIsComplete(false);
    setIsRunning(false);
  };

  return (
    <GlowCard className="overflow-hidden">
      {/* Terminal header */}
      <div className="flex items-center gap-3 border-b border-amber-500/10 bg-[#0d0d14] px-6 py-4">
        <div className="h-3 w-3 rounded-full bg-red-500" />
        <div className="h-3 w-3 rounded-full bg-yellow-500" />
        <div className="h-3 w-3 rounded-full bg-green-500" />
        <span className="ml-4 font-mono text-sm text-amber-200/40">hivebrain-actions</span>
      </div>

      {/* Demo selector */}
      <div className="flex gap-2 border-b border-amber-500/10 p-4">
        {demoActions.map((_, index) => (
          <button
            key={index}
            onClick={() => selectDemo(index)}
            className={`rounded-full px-4 py-1.5 text-xs font-medium transition-all ${
              activeDemo === index
                ? "bg-amber-500/20 text-amber-300"
                : "text-amber-200/40 hover:text-amber-200/60"
            }`}
          >
            Demo {index + 1}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Prompt input */}
        <div className="mb-6 flex items-center gap-3 rounded-xl bg-amber-500/5 p-4">
          <IconSend className="h-5 w-5 shrink-0 text-amber-500" />
          <p className="flex-1 font-mono text-sm text-amber-200">
            {demoActions[activeDemo].prompt}
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={runDemo}
            disabled={isRunning}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
              isRunning
                ? "bg-amber-500/20 text-amber-300"
                : "bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg shadow-amber-500/25"
            }`}
          >
            {isRunning ? "Running..." : "Execute"}
          </motion.button>
        </div>

        {/* Steps */}
        <div className="space-y-3">
          <AnimatePresence mode="wait">
            {demoActions[activeDemo].steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{
                  opacity: currentStep >= index ? 1 : 0.3,
                  x: currentStep >= index ? 0 : -10,
                }}
                transition={{ duration: 0.3 }}
                className="flex items-center gap-3"
              >
                <div className="flex h-6 w-6 items-center justify-center">
                  {currentStep === index ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    >
                      <IconLoader2 className="h-4 w-4 text-amber-500" />
                    </motion.div>
                  ) : currentStep > index ? (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", duration: 0.3 }}
                    >
                      <IconCheck className="h-4 w-4 text-green-500" />
                    </motion.div>
                  ) : (
                    <div className="h-2 w-2 rounded-full bg-amber-500/30" />
                  )}
                </div>
                <span className={`font-mono text-sm ${
                  currentStep >= index ? "text-amber-200/80" : "text-amber-200/30"
                }`}>
                  {step.text}
                </span>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Result */}
          <AnimatePresence>
            {isComplete && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-6 rounded-xl bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/20 p-4"
              >
                <div className="flex items-center gap-2">
                  <IconCheck className="h-5 w-5 text-green-500" />
                  <span className="font-semibold text-green-400">
                    {demoActions[activeDemo].result}
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </GlowCard>
  );
}

export default function ActionsPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#030712]">
      {/* Animated background */}
      <div className="fixed inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-900/15 via-[#030712] to-[#030712]" />
        
        {/* Grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(251,191,36,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(251,191,36,0.02)_1px,transparent_1px)] bg-[size:64px_64px]" />
        
        {/* Floating particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-1 w-1 rounded-full bg-amber-500/30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
        
        {/* Gradient orbs */}
        <motion.div
          className="absolute left-1/3 top-1/3 h-[500px] w-[500px] rounded-full bg-amber-600/8 blur-3xl"
          animate={{
            x: [0, 50, 0],
            y: [0, -30, 0],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute right-1/4 bottom-1/3 h-[400px] w-[400px] rounded-full bg-orange-600/8 blur-3xl"
          animate={{
            x: [0, -40, 0],
            y: [0, 40, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Navigation */}
      <nav className="relative z-50 mx-auto max-w-7xl px-4 py-6">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-amber-200/80 transition-colors hover:text-white">
            <IconArrowLeft className="h-5 w-5" />
            <span className="text-sm font-medium">Back to Home</span>
          </Link>
          <Link
            href="#"
            className="rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-6 py-2.5 text-sm font-medium text-white shadow-lg shadow-amber-500/25 transition-all hover:shadow-xl hover:shadow-amber-500/30"
          >
            Get Started Free
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 mx-auto max-w-7xl px-4 pb-16 pt-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", duration: 0.8 }}
            className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 shadow-2xl shadow-amber-500/30"
          >
            <IconBolt className="h-10 w-10 text-white" />
          </motion.div>

          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mb-4 inline-block rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-sm font-medium text-amber-300"
          >
            Quick Actions
          </motion.span>

          <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-7xl">
            Execute tasks with
            <span className="block bg-gradient-to-r from-amber-400 via-orange-400 to-red-400 bg-clip-text text-transparent">
              a single prompt
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-amber-200/60">
            Skip the clicking and navigating. Just tell HiveBrain what you need, and watch as AI 
            orchestrates all the tool calls and API requests automatically.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-8 py-4 text-lg font-semibold text-white shadow-2xl shadow-amber-500/30 transition-all"
            >
              <IconSparkles className="h-5 w-5" />
              Try Your First Action
              <IconArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </motion.button>
          </div>
        </motion.div>
      </section>

      {/* Interactive Demo */}
      <section className="relative z-10 mx-auto max-w-5xl px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <ActionSimulator />
        </motion.div>
      </section>

      {/* Action Types Grid */}
      <section className="relative z-10 mx-auto max-w-7xl px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            One prompt. <span className="text-amber-400">Endless possibilities.</span>
          </h2>
          <p className="mt-4 text-lg text-amber-200/60">
            From data queries to complex multi-step operations
          </p>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {actionExamples.map((example, index) => (
            <motion.div
              key={example.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
            >
              <GlowCard className="h-full p-6">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500/20 to-orange-500/20">
                  <span className="text-2xl">{example.icon}</span>
                </div>
                <h3 className="mb-2 text-lg font-semibold text-white">{example.title}</h3>
                <p className="text-sm text-amber-200/60">{example.description}</p>
              </GlowCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Speed Stats */}
      <section className="relative z-10 mx-auto max-w-4xl px-4 py-20">
        <GlowCard className="p-8 sm:p-12">
          <div className="grid gap-8 sm:grid-cols-3">
            {[
              { value: "10x", label: "Faster than manual", icon: IconRocket },
              { value: "50+", label: "Tools connected", icon: IconSparkles },
              { value: "<3s", label: "Average execution", icon: IconClock },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, type: "spring" }}
                className="text-center"
              >
                <stat.icon className="mx-auto mb-3 h-8 w-8 text-amber-500" />
                <div className="text-4xl font-bold text-white">{stat.value}</div>
                <div className="mt-1 text-sm text-amber-200/60">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </GlowCard>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 mx-auto max-w-4xl px-4 py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-amber-600 to-orange-700 p-12 text-center"
        >
          {/* Animated stripes */}
          <div className="absolute inset-0 opacity-10">
            {[...Array(10)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute h-[200%] w-8 bg-white"
                style={{
                  left: `${i * 12}%`,
                  transform: "rotate(-35deg)",
                  transformOrigin: "top left",
                }}
                animate={{ y: ["0%", "-50%"] }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear", delay: i * 0.3 }}
              />
            ))}
          </div>
          
          <div className="relative z-10">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Stop clicking. Start commanding.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-white/80">
              Join thousands of professionals who&apos;ve already discovered the power of AI-driven actions.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="#"
                className="rounded-full bg-white px-8 py-4 text-lg font-semibold text-amber-700 shadow-xl transition-all hover:bg-amber-50"
              >
                Start Free Trial
              </Link>
              <Link
                href="/features/chat"
                className="flex items-center gap-2 rounded-full border border-white/30 px-8 py-4 text-lg font-semibold text-white transition-all hover:bg-white/10"
              >
                Explore AI Chat
                <IconArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-amber-500/10 py-8">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <p className="text-sm text-amber-200/40">
            © 2026 HiveBrain. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
