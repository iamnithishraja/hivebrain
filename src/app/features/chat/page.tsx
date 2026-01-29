"use client";

import { motion, AnimatePresence, useMotionValue, useMotionTemplate } from "framer-motion";
import { IconBrain, IconArrowRight, IconArrowLeft, IconSend, IconSparkles, IconDatabase, IconLock, IconNetwork } from "@tabler/icons-react";
import Link from "next/link";
import { useState, useEffect, MouseEvent, useRef } from "react";

const conversations = [
  {
    messages: [
      { role: "user", content: "What's our current MRR trend?" },
      {
        role: "assistant",
        content: "Based on your Stripe data, your MRR is $847,500 — up 12.3% from last month. Key drivers: 23 new Enterprise plans (+$45K), 156 Pro upgrades (+$31K). Churn decreased to 2.1%.",
        sources: ["Stripe", "HubSpot CRM"],
      },
    ],
  },
  {
    messages: [
      { role: "user", content: "Who hasn't responded to the Acme Corp proposal?" },
      {
        role: "assistant",
        content: "From the Acme Corp deal thread, 3 stakeholders haven't responded: Sarah Chen (CFO) — last active 4 days ago, Mike Peters (CTO) — opened email but no reply, Lisa Wong (VP Ops) — no email opens. I can draft follow-up messages for each.",
        sources: ["Gmail", "HubSpot", "Slack"],
      },
    ],
  },
  {
    messages: [
      { role: "user", content: "Summarize this week's engineering progress" },
      {
        role: "assistant",
        content: "This week: 47 PRs merged, 12 issues closed. Major wins: Auth v2 shipped (3 days early), API latency down 40%. Blockers: 2 P1 bugs in payments module. Team velocity is 15% above sprint target. Linear sprint ends Friday.",
        sources: ["GitHub", "Linear", "Slack #engineering"],
      },
    ],
  },
];

const features = [
  {
    icon: IconDatabase,
    title: "Real-time Data Access",
    description: "Queries your actual business data, not cached information",
  },
  {
    icon: IconNetwork,
    title: "Cross-tool Intelligence",
    description: "Connects insights from multiple tools automatically",
  },
  {
    icon: IconLock,
    title: "Permission-aware",
    description: "Respects access controls across all your connected tools",
  },
  {
    icon: IconSparkles,
    title: "Context Memory",
    description: "Remembers previous conversations and your preferences",
  },
];

const sampleQueries = [
  "What deals are at risk this quarter?",
  "Show me unassigned support tickets from VIP customers",
  "What's blocking the mobile app release?",
  "Compare this month's leads vs last month",
  "Which team members are overloaded?",
  "What did we discuss about the pricing change?",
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
      className={`group relative rounded-2xl border border-cyan-500/20 bg-[#0a0f14]/80 backdrop-blur-sm ${className}`}
      onMouseMove={handleMouseMove}
    >
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition duration-500 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              400px circle at ${mouseX}px ${mouseY}px,
              rgba(34, 211, 238, 0.12),
              transparent 80%
            )
          `,
        }}
      />
      {children}
    </motion.div>
  );
}

function ChatDemo() {
  const [activeConversation, setActiveConversation] = useState(0);
  const [visibleMessages, setVisibleMessages] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [displayedText, setDisplayedText] = useState("");
  const chatRef = useRef<HTMLDivElement>(null);

  const currentMessages = conversations[activeConversation].messages;

  useEffect(() => {
    setVisibleMessages(0);
    setDisplayedText("");
    setIsTyping(false);
    
    // Show user message immediately
    const timer1 = setTimeout(() => {
      setVisibleMessages(1);
      setIsTyping(true);
    }, 300);

    // Start typing assistant response
    const timer2 = setTimeout(() => {
      setIsTyping(false);
      setVisibleMessages(2);
    }, 1500);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [activeConversation]);

  // Typewriter effect for assistant response
  useEffect(() => {
    if (visibleMessages === 2 && currentMessages[1]) {
      const text = currentMessages[1].content;
      let index = 0;
      setDisplayedText("");
      
      const interval = setInterval(() => {
        if (index < text.length) {
          setDisplayedText(text.slice(0, index + 1));
          index++;
        } else {
          clearInterval(interval);
        }
      }, 15);

      return () => clearInterval(interval);
    }
  }, [visibleMessages, activeConversation, currentMessages]);

  return (
    <GlowCard className="overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-cyan-500/10 bg-[#0a1015] px-6 py-4">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-cyan-500 to-blue-600">
          <IconBrain className="h-4 w-4 text-white" />
        </div>
        <div>
          <h4 className="text-sm font-medium text-white">HiveBrain</h4>
          <p className="text-xs text-cyan-200/40">Connected to 12 tools</p>
        </div>
        <div className="ml-auto flex gap-2">
          {conversations.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveConversation(index)}
              className={`h-2 w-2 rounded-full transition-all ${
                activeConversation === index
                  ? "w-6 bg-cyan-500"
                  : "bg-cyan-500/30 hover:bg-cyan-500/50"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Chat area */}
      <div ref={chatRef} className="h-[400px] overflow-y-auto p-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeConversation}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-4"
          >
            {/* User message */}
            {visibleMessages >= 1 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-end"
              >
                <div className="max-w-[80%] rounded-2xl rounded-tr-sm bg-cyan-600 px-4 py-3">
                  <p className="text-sm text-white">{currentMessages[0].content}</p>
                </div>
              </motion.div>
            )}

            {/* Typing indicator */}
            {isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex gap-2"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-cyan-500 to-blue-600">
                  <IconBrain className="h-4 w-4 text-white" />
                </div>
                <div className="rounded-2xl rounded-tl-sm bg-cyan-500/10 px-4 py-3">
                  <div className="flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        className="h-2 w-2 rounded-full bg-cyan-500"
                        animate={{ y: [0, -5, 0] }}
                        transition={{
                          duration: 0.6,
                          repeat: Infinity,
                          delay: i * 0.1,
                        }}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Assistant message */}
            {visibleMessages >= 2 && !isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex gap-2"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-cyan-500 to-blue-600">
                  <IconBrain className="h-4 w-4 text-white" />
                </div>
                <div className="max-w-[85%]">
                  <div className="rounded-2xl rounded-tl-sm bg-cyan-500/10 px-4 py-3">
                    <p className="text-sm text-cyan-100">{displayedText}</p>
                  </div>
                  {displayedText === currentMessages[1].content && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.3 }}
                      className="mt-2 flex flex-wrap gap-2"
                    >
                      {(currentMessages[1] as { sources?: string[] }).sources?.map((source: string, i: number) => (
                        <span
                          key={i}
                          className="inline-flex items-center gap-1 rounded-full bg-cyan-500/20 px-2.5 py-1 text-xs text-cyan-300"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-cyan-500" />
                          {source}
                        </span>
                      ))}
                    </motion.div>
                  )}
                </div>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Input area */}
      <div className="border-t border-cyan-500/10 p-4">
        <div className="flex items-center gap-3 rounded-xl bg-cyan-500/5 px-4 py-3">
          <input
            type="text"
            placeholder="Ask anything about your business..."
            className="flex-1 bg-transparent text-sm text-white placeholder-cyan-200/30 outline-none"
            readOnly
          />
          <button className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white">
            <IconSend className="h-4 w-4" />
          </button>
        </div>
      </div>
    </GlowCard>
  );
}

export default function ChatPage() {
  const [hoveredQuery, setHoveredQuery] = useState<number | null>(null);

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#030712]">
      {/* Animated background */}
      <div className="fixed inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-cyan-900/20 via-[#030712] to-[#030712]" />
        
        {/* Wave pattern */}
        <svg className="absolute bottom-0 left-0 right-0 h-96 opacity-30" preserveAspectRatio="none" viewBox="0 0 1440 320">
          <motion.path
            fill="url(#wave-gradient)"
            d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,154.7C960,171,1056,181,1152,165.3C1248,149,1344,107,1392,85.3L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
            animate={{
              d: [
                "M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,154.7C960,171,1056,181,1152,165.3C1248,149,1344,107,1392,85.3L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
                "M0,160L48,154.7C96,149,192,139,288,144C384,149,480,171,576,165.3C672,160,768,128,864,128C960,128,1056,160,1152,170.7C1248,181,1344,171,1392,165.3L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
              ],
            }}
            transition={{ duration: 10, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
          />
          <defs>
            <linearGradient id="wave-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgb(34, 211, 238)" stopOpacity="0.1" />
              <stop offset="50%" stopColor="rgb(59, 130, 246)" stopOpacity="0.15" />
              <stop offset="100%" stopColor="rgb(34, 211, 238)" stopOpacity="0.1" />
            </linearGradient>
          </defs>
        </svg>
        
        {/* Neural network nodes */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute h-2 w-2 rounded-full bg-cyan-500/20"
              style={{
                left: `${10 + Math.random() * 80}%`,
                top: `${10 + Math.random() * 80}%`,
              }}
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.2, 0.5, 0.2],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>
        
        {/* Gradient orbs */}
        <motion.div
          className="absolute right-1/4 top-1/4 h-[600px] w-[600px] rounded-full bg-cyan-600/8 blur-3xl"
          animate={{
            x: [0, 60, 0],
            y: [0, -40, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute left-1/3 bottom-1/4 h-[400px] w-[400px] rounded-full bg-blue-600/8 blur-3xl"
          animate={{
            x: [0, -50, 0],
            y: [0, 50, 0],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Navigation */}
      <nav className="relative z-50 mx-auto max-w-7xl px-4 py-6">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-cyan-200/80 transition-colors hover:text-white">
            <IconArrowLeft className="h-5 w-5" />
            <span className="text-sm font-medium">Back to Home</span>
          </Link>
          <Link
            href="#"
            className="rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-2.5 text-sm font-medium text-white shadow-lg shadow-cyan-500/25 transition-all hover:shadow-xl hover:shadow-cyan-500/30"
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
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", duration: 0.8 }}
            className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 shadow-2xl shadow-cyan-500/30"
          >
            <IconBrain className="h-10 w-10 text-white" />
          </motion.div>

          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mb-4 inline-block rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-sm font-medium text-cyan-300"
          >
            AI Assistant
          </motion.span>

          <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-7xl">
            Chat that knows
            <span className="block bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
              your entire business
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-cyan-200/60">
            Ask questions like ChatGPT, but with full access to all your connected tools and 
            real-time company data. Get instant, accurate answers grounded in your actual information.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-4 text-lg font-semibold text-white shadow-2xl shadow-cyan-500/30 transition-all"
            >
              <IconBrain className="h-5 w-5" />
              Start Chatting
              <IconArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </motion.button>
          </div>
        </motion.div>
      </section>

      {/* Chat Demo Section */}
      <section className="relative z-10 mx-auto max-w-3xl px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <ChatDemo />
        </motion.div>
      </section>

      {/* Features Grid */}
      <section className="relative z-10 mx-auto max-w-7xl px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            More than just <span className="text-cyan-400">a chatbot</span>
          </h2>
          <p className="mt-4 text-lg text-cyan-200/60">
            Intelligent answers backed by your real business data
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <GlowCard className="h-full p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20">
                  <feature.icon className="h-6 w-6 text-cyan-400" />
                </div>
                <h3 className="mb-2 font-semibold text-white">{feature.title}</h3>
                <p className="text-sm text-cyan-200/60">{feature.description}</p>
              </GlowCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Sample Queries */}
      <section className="relative z-10 mx-auto max-w-4xl px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8 text-center"
        >
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            Try asking questions like these
          </h2>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-3">
          {sampleQueries.map((query, index) => (
            <motion.button
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              onHoverStart={() => setHoveredQuery(index)}
              onHoverEnd={() => setHoveredQuery(null)}
              className={`relative rounded-full border px-4 py-2 text-sm transition-all ${
                hoveredQuery === index
                  ? "border-cyan-500/50 bg-cyan-500/10 text-cyan-300"
                  : "border-cyan-500/20 text-cyan-200/60 hover:text-cyan-200"
              }`}
            >
              {query}
              {hoveredQuery === index && (
                <motion.span
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="ml-2"
                >
                  →
                </motion.span>
              )}
            </motion.button>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 mx-auto max-w-4xl px-4 py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-cyan-600 to-blue-700 p-12 text-center"
        >
          {/* Animated circles */}
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full border border-white/10"
                style={{
                  width: `${150 + i * 100}px`,
                  height: `${150 + i * 100}px`,
                  left: "50%",
                  top: "50%",
                  transform: "translate(-50%, -50%)",
                }}
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.3, 0.1, 0.3],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  delay: i * 0.5,
                }}
              />
            ))}
          </div>
          
          <div className="relative z-10">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Your data has answers. Start asking.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-white/80">
              Join teams who&apos;ve unlocked insights they never knew existed in their tools.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="#"
                className="rounded-full bg-white px-8 py-4 text-lg font-semibold text-cyan-700 shadow-xl transition-all hover:bg-cyan-50"
              >
                Start Free Trial
              </Link>
              <Link
                href="/features/workflows"
                className="flex items-center gap-2 rounded-full border border-white/30 px-8 py-4 text-lg font-semibold text-white transition-all hover:bg-white/10"
              >
                Explore Workflows
                <IconArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-cyan-500/10 py-8">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <p className="text-sm text-cyan-200/40">
            © 2026 HiveBrain. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
