"use client";

import { BackgroundBeams } from "@/components/ui/background-beams";
import { Sparkles } from "@/components/ui/sparkles";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { motion } from "framer-motion";
import {
  IconSparkles,
  IconPlus,
  IconMessage,
  IconSearch,
  IconBolt,
  IconMicrophone,
  IconSend,
  IconHome,
  IconBell,
  IconFolder,
  IconSettings,
  IconChevronDown,
  IconHash,
  IconBrandSlack,
  IconCheck,
  IconCalendar,
  IconUsers,
  IconVideo,
  IconMail,
} from "@tabler/icons-react";

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden pt-20">
      {/* Background effects */}
      <BackgroundBeams />
      <Sparkles className="opacity-50" />
      <div className="absolute inset-0 grid-pattern opacity-50" />

      {/* Gradient orbs */}
      <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-primary/20 blur-[128px]" />
      <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-accent/20 blur-[128px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="my-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm font-medium text-primary backdrop-blur-sm">
              <IconSparkles className="h-4 w-4" />
              <span>Introducing HiveBrain — Your Intelligent Workspace</span>
            </div>
          </motion.div>

          {/* Main heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="max-w-5xl text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl lg:text-6xl"
          >
            <span className="block">Your Company’s AI Brain.</span>
            <span className="mt-1 block gradient-text">Connected. Actionable. Automated</span>
          </motion.h1>

          {/* Subheading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-5 max-w-2xl"
          >
            <TextGenerateEffect
              words="HiveBrain connects Slack, Jira, HubSpot, Gmail, Sheets, and more into a single AI workspace that can answer, act, and automate all from chat"
              className="text-base text-muted-foreground"
            />
          </motion.div>

          {/* CTA Buttons */}
          {/* <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
          >
            <Link
              href="#"
              className="group flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_100%] px-8 py-4 text-base font-semibold text-white shadow-2xl shadow-primary/30 transition-all duration-500 hover:bg-right hover:shadow-primary/50"
            >
              Start Building for Free
              <IconArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="#"
              className="group flex items-center gap-2 rounded-xl border border-border/50 bg-card/50 px-8 py-4 text-base font-semibold text-foreground backdrop-blur-sm transition-all hover:border-primary/30 hover:bg-card"
            >
              <IconPlayerPlay className="h-5 w-5 text-primary" />
              Watch Demo
            </Link>
          </motion.div> */}

          {/* Demo Interface Preview */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="relative mt-8 w-full max-w-6xl"
          >
            {/* Glow effect */}
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 blur-2xl" />

            {/* Interface mockup */}
            <div className="relative overflow-hidden rounded-xl border border-border/50 bg-card/80 shadow-2xl backdrop-blur-xl">
              {/* Window chrome */}
              <div className="flex items-center gap-2 border-b border-border/50 bg-background/50 px-4 py-2.5">
                <div className="flex gap-1.5">
                  <div className="h-2.5 w-2.5 rounded-full bg-red-500" />
                  <div className="h-2.5 w-2.5 rounded-full bg-yellow-500" />
                  <div className="h-2.5 w-2.5 rounded-full bg-green-500" />
                </div>
                <div className="ml-4 flex-1 rounded-md bg-background/50 px-3 py-0.5 text-center text-xs text-muted-foreground">
                  app.hivebrain.ai
                </div>
              </div>

              {/* App interface */}
              <div className="flex min-h-[520px]">
                {/* Far left workspace panel - Slack style */}
                <div className="hidden w-16 flex-col items-center border-r border-border/50 bg-background/50 py-3 sm:flex">
                  {/* Workspace icons */}
                  <div className="flex flex-col items-center gap-2">
                    {/* Active workspace */}
                    <div className="relative">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent text-sm font-bold text-white">
                        N
                      </div>
                      <div className="absolute -left-0.5 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-r-full bg-foreground" />
                    </div>
                    {/* Other workspaces */}
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border-2 border-transparent bg-card text-xs font-medium text-muted-foreground hover:border-border">
                      MK
                    </div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border-2 border-transparent bg-card text-xs font-medium text-muted-foreground hover:border-border">
                      EN
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="my-3 h-px w-8 bg-border/50" />

                  {/* Add workspace button */}
                  <button className="flex h-10 w-10 items-center justify-center rounded-lg border-2 border-dashed border-border/50 text-muted-foreground hover:border-primary hover:text-primary">
                    <IconPlus className="h-5 w-5" />
                  </button>

                  {/* Spacer */}
                  <div className="flex-1" />

                  {/* Bottom icons */}
                  <div className="flex flex-col items-center gap-2">
                    <button className="flex h-10 w-10 items-center justify-center rounded-lg text-muted-foreground hover:bg-card hover:text-foreground">
                      <IconBell className="h-5 w-5" />
                    </button>
                    <button className="flex h-10 w-10 items-center justify-center rounded-lg text-muted-foreground hover:bg-card hover:text-foreground">
                      <IconSettings className="h-5 w-5" />
                    </button>
                  </div>
                </div>

                {/* Navigation sidebar */}
                <div className="hidden w-48 border-r border-border/50 bg-background/30 p-3 md:block">
                  {/* Workspace name header */}
                  <div className="mb-4 flex items-center gap-1.5 px-2">
                    <span className="text-sm font-semibold">HiveBrain</span>
                    <IconChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
                  </div>

                  {/* Navigation items */}
                  <div className="space-y-1">
                    <div className="flex items-center gap-2.5 rounded-md bg-primary/10 px-3 py-2 text-sm text-foreground">
                      <IconHome className="h-4 w-4" />
                      Home
                    </div>
                    <div className="flex items-center gap-2.5 rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-card">
                      <IconMessage className="h-4 w-4" />
                      DMs
                    </div>
                    <div className="flex items-center gap-2.5 rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-card">
                      <IconSearch className="h-4 w-4" />
                      Search
                    </div>
                    <div className="flex items-center gap-2.5 rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-card">
                      <IconFolder className="h-4 w-4" />
                      Files
                    </div>
                  </div>

                  {/* Workflows section */}
                  <div className="mt-5">
                    <div className="flex items-center gap-1 px-2 text-xs font-medium text-muted-foreground">
                      <IconChevronDown className="h-3 w-3" />
                      Workflows
                    </div>
                    {["Daily Reports", "Lead Sync", "Sprint Updates"].map(
                      (workflow) => (
                        <div
                          key={workflow}
                          className="mt-1 flex items-center gap-2 rounded-md px-3 py-1.5 text-sm text-muted-foreground hover:bg-card"
                        >
                          <IconBolt className="h-3.5 w-3.5 text-green-500" />
                          {workflow}
                        </div>
                      )
                    )}
                  </div>

                  {/* Chats section */}
                  <div className="mt-4">
                    <div className="flex items-center gap-1 px-2 text-xs font-medium text-muted-foreground">
                      <IconChevronDown className="h-3 w-3" />
                      Chats
                    </div>
                    {["# general", "# marketing"].map(
                      (chat, i) => (
                        <div
                          key={chat}
                          className={`mt-1 flex items-center gap-2 rounded-md px-3 py-1.5 text-sm ${
                            i === 0
                              ? "bg-primary/10 text-foreground"
                              : "text-muted-foreground hover:bg-card"
                          }`}
                        >
                          <IconHash className="h-3.5 w-3.5" />
                          {chat.replace("# ", "")}
                        </div>
                      )
                    )}
                  </div>
                </div>

                {/* Main chat area */}
                <div className="flex flex-1 flex-col p-4">
                  {/* Chat messages */}
                  <div className="flex-1 space-y-5 overflow-y-auto">
                    {/* User message - in bubble */}
                    <div className="flex justify-end">
                      <div className="max-w-[80%] rounded-xl rounded-tr-sm bg-card px-4 py-2.5 text-left">
                        <p className="text-sm text-foreground">
                          Schedule a standup with the growth team for tomorrow at 10am
                        </p>
                      </div>
                    </div>

                    {/* AI Response - tool calls spread out */}
                    <div className="space-y-3 text-left">
                      {/* Tool calls - like ChatGPT's "Explored 5 files" style */}
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <IconBrandSlack className="h-4 w-4 text-[#E01E5A]" />
                          <span>Fetching growth team members...</span>
                          <IconCheck className="h-3.5 w-3.5 text-green-500" />
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <IconUsers className="h-4 w-4 text-blue-400" />
                          <span>Found 5 team members</span>
                          <IconCheck className="h-3.5 w-3.5 text-green-500" />
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <IconCalendar className="h-4 w-4 text-amber-500" />
                          <span>Checking calendar availability...</span>
                          <IconCheck className="h-3.5 w-3.5 text-green-500" />
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <IconVideo className="h-4 w-4 text-green-500" />
                          <span>Creating Google Meet link...</span>
                          <IconCheck className="h-3.5 w-3.5 text-green-500" />
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <IconMail className="h-4 w-4 text-cyan-500" />
                          <span>Sending calendar invites...</span>
                          <IconCheck className="h-3.5 w-3.5 text-green-500" />
                        </div>
                      </div>

                      {/* AI response text - spread out, not in bubble */}
                      <div className="mt-4 space-y-2">
                        <p className="text-sm text-foreground">
                          Done! I&apos;ve scheduled the standup for <span className="rounded bg-amber-500/20 px-1.5 py-0.5 text-xs font-medium text-amber-400">Tomorrow, 10:00 AM</span>
                        </p>
                        
                        <div className="mt-3 rounded-lg border border-border/30 bg-background/30 p-3">
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <IconVideo className="h-3.5 w-3.5 text-green-500" />
                            <span className="font-medium text-foreground">Growth Team Standup</span>
                          </div>
                          <div className="mt-2 space-y-1 text-xs text-muted-foreground">
                            <p>📅 Tomorrow at 10:00 AM (30 min)</p>
                            <p>👥 Sarah, Mike, Alex, Priya, James</p>
                            <p className="text-blue-400">🔗 meet.google.com/abc-defg-hij</p>
                          </div>
                        </div>

                        <p className="mt-2 text-xs text-muted-foreground">
                          Calendar invites sent to all 5 team members.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Input area */}
                  <div className="mt-4 flex items-center gap-2 rounded-lg border border-border/50 bg-background/50 px-3 py-2">
                    <IconPlus className="h-4 w-4 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="Ask anything..."
                      className="flex-1 bg-transparent py-1 text-sm outline-none placeholder:text-muted-foreground"
                      disabled
                    />
                    <IconMicrophone className="h-4 w-4 text-muted-foreground" />
                    <div className="flex h-7 w-7 items-center justify-center rounded-md bg-foreground">
                      <IconSend className="h-3.5 w-3.5 text-background" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
