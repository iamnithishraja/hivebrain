"use client";

import { motion } from "framer-motion";
import {
  IconLayoutDashboard,
  IconLink,
  IconMessageChatbot,
  IconRocket,
  IconSparkles,
  IconBolt,
  IconGitBranch,
  IconBrain,
} from "@tabler/icons-react";
import {
  SiSlack,
  SiJira,
  SiGmail,
  SiHubspot,
  SiGooglesheets,
  SiNotion,
} from "react-icons/si";

const integrationIcons = [
  { icon: SiSlack, color: "#4A154B", name: "Slack" },
  { icon: SiJira, color: "#0052CC", name: "Jira" },
  { icon: SiGmail, color: "#EA4335", name: "Gmail" },
  { icon: SiHubspot, color: "#FF7A59", name: "HubSpot" },
  { icon: SiGooglesheets, color: "#34A853", name: "Sheets" },
  { icon: SiNotion, color: "#ffffff", name: "Notion" },
];

const steps = [
  {
    number: "01",
    title: "Create Your Workspace",
    description:
      "Set up your team or project workspace. Invite members, define roles, and establish your automation hub.",
    icon: IconLayoutDashboard,
    visual: (
      <div className="space-y-3">
        {["Marketing", "Engineering", "Sales"].map((name, i) => (
          <motion.div
            key={name}
            initial={{ x: -20, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className={`flex items-center gap-3 rounded-xl border px-4 py-3 ${
              i === 0
                ? "border-primary/30 bg-primary/10"
                : "border-border/50 bg-card/30"
            }`}
          >
            <div
              className={`h-8 w-8 rounded-lg ${
                i === 0 ? "bg-primary" : "bg-muted"
              }`}
            />
            <span className="text-sm font-medium">{name}</span>
          </motion.div>
        ))}
      </div>
    ),
  },
  {
    number: "02",
    title: "Connect Your Tools",
    description:
      "Link your favorite apps in seconds. We support 50+ integrations including Slack, Jira, HubSpot, Gmail, and more.",
    icon: IconLink,
    visual: (
      <div className="grid grid-cols-3 gap-3">
        {integrationIcons.map((integration, i) => (
          <motion.div
            key={integration.name}
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group relative flex h-14 w-14 items-center justify-center rounded-xl border border-border/50 bg-card/50 transition-all hover:border-primary/50 hover:bg-card/80"
          >
            <integration.icon 
              className="h-6 w-6 transition-transform group-hover:scale-110" 
              style={{ color: integration.color }} 
            />
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100">
              {integration.name}
            </div>
          </motion.div>
        ))}
      </div>
    ),
  },
  {
    number: "03",
    title: "Chat, Ask, and Execute",
    description:
      "Use natural language to get answers, run quick actions, or create automations. Three powerful modes, one simple interface.",
    icon: IconMessageChatbot,
    visual: (
      <div className="space-y-3">
        {/* Chat Feature */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="rounded-lg border border-cyan-500/30 bg-cyan-500/10 p-3"
        >
          <div className="flex items-center gap-2 mb-2">
            <IconBrain className="h-4 w-4 text-cyan-400" />
            <span className="text-xs font-medium text-cyan-400">AI Chat</span>
          </div>
          <p className="text-xs text-muted-foreground">&quot;What&apos;s our MRR this quarter?&quot;</p>
        </motion.div>
        {/* Quick Action Feature */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3"
        >
          <div className="flex items-center gap-2 mb-2">
            <IconBolt className="h-4 w-4 text-amber-400" />
            <span className="text-xs font-medium text-amber-400">Quick Action</span>
          </div>
          <p className="text-xs text-muted-foreground">&quot;Schedule standup via Google Meet&quot;</p>
        </motion.div>
        {/* Workflow Feature */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="rounded-lg border border-violet-500/30 bg-violet-500/10 p-3"
        >
          <div className="flex items-center gap-2 mb-2">
            <IconGitBranch className="h-4 w-4 text-violet-400" />
            <span className="text-xs font-medium text-violet-400">Workflow</span>
          </div>
          <p className="text-xs text-muted-foreground">&quot;Send daily reports to Slack&quot;</p>
        </motion.div>
      </div>
    ),
  },
  {
    number: "04",
    title: "Watch the Magic",
    description:
      "See AI answers appear, actions execute instantly, and workflows run on autopilot. Your entire team&apos;s automation library grows.",
    icon: IconSparkles,
    visual: (
      <div className="space-y-3">
        {/* Active Chat Response */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="rounded-lg border border-cyan-500/20 bg-card/30 p-3"
        >
          <div className="flex items-center gap-2 text-xs text-cyan-400 mb-1">
            <div className="h-1.5 w-1.5 rounded-full bg-cyan-500" />
            Chat Response
          </div>
          <p className="text-xs text-muted-foreground">Q1 MRR: $847K (+12%)</p>
        </motion.div>
        {/* Quick Action Executing */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="rounded-lg border border-amber-500/20 bg-card/30 p-3"
        >
          <div className="flex items-center gap-2 text-xs text-amber-400 mb-1">
            <div className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-500" />
            Action Complete
          </div>
          <p className="text-xs text-muted-foreground">Meeting scheduled 3 PM ✓</p>
        </motion.div>
        {/* Workflows Running */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="rounded-lg border border-violet-500/20 bg-card/30 p-3"
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2 text-xs text-violet-400">
              <div className="h-1.5 w-1.5 rounded-full bg-green-500" />
              Active Workflows
            </div>
            <span className="text-xs text-muted-foreground">3 running</span>
          </div>
          <div className="flex gap-1">
            <div className="h-1 flex-1 rounded-full bg-violet-500/50" />
            <div className="h-1 flex-1 rounded-full bg-violet-500/30" />
            <div className="h-1 flex-1 rounded-full bg-violet-500/20" />
          </div>
        </motion.div>
      </div>
    ),
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-32">
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="absolute left-0 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-primary/10 blur-[128px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-block rounded-full bg-primary/10 px-4 py-1 text-sm font-medium text-primary">
            How It Works
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Up and running in <span className="gradient-text">minutes</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            No complex setup. No coding required. Just connect, chat, and
            automate.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="mt-20 space-y-12 lg:space-y-24">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className={`flex flex-col items-center gap-8 lg:flex-row lg:gap-16 ${
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Content */}
              <div className="flex-1 text-center lg:text-left">
                <div className="inline-flex items-center gap-4">
                  <span className="text-5xl font-bold text-primary/30">
                    {step.number}
                  </span>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <step.icon className="h-6 w-6" />
                  </div>
                </div>
                <h3 className="mt-4 text-2xl font-bold sm:text-3xl">
                  {step.title}
                </h3>
                <p className="mt-4 text-lg text-muted-foreground">
                  {step.description}
                </p>
              </div>

              {/* Visual */}
              <div className="flex-1">
                <div className="relative mx-auto max-w-sm">
                  {/* Glow effect */}
                  <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-primary/10 to-accent/10 blur-2xl" />

                  {/* Card */}
                  <div className="relative rounded-2xl border border-border/50 bg-card/80 p-6 backdrop-blur-xl">
                    {step.visual}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Final CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 flex justify-center"
        >
          <a
            href="#"
            className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-accent px-8 py-4 text-lg font-semibold text-white shadow-2xl shadow-primary/30 transition-all hover:shadow-primary/50"
          >
            <IconRocket className="h-5 w-5" />
            Start Your Free Trial
          </a>
        </motion.div>
      </div>
    </section>
  );
}
