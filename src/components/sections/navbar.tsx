"use client";

import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import {
  IconBolt,
  IconMenu2,
  IconX,
  IconChevronDown,
  IconGitBranch,
  IconBrain,
} from "@tabler/icons-react";
import Link from "next/link";
import { useState } from "react";

const navItems = [
  { name: "Features", href: "#features" },
  { name: "Integrations", href: "#integrations" },
  { name: "How it Works", href: "#how-it-works" },
  { name: "Pricing", href: "#pricing" },
];

const featureSubItems = [
  { name: "Automated Workflows", href: "/features/workflows", description: "Build powerful automations with natural language" },
  { name: "Instant AI Actions", href: "/features/actions", description: "Execute complex tasks with a single prompt" },
  { name: "Context-Aware Chat", href: "/features/chat", description: "Ask questions with full access to your data" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [showFeatures, setShowFeatures] = useState(false);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 z-50 w-full"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mt-4 flex h-16 items-center justify-between rounded-2xl border border-border/50 bg-background/80 px-4 backdrop-blur-xl">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent">
              <IconBolt className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight">HiveBrain</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 md:flex">
            {/* Features with dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setShowFeatures(true)}
              onMouseLeave={() => setShowFeatures(false)}
            >
              <button className="flex items-center gap-1 rounded-lg px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-primary/10 hover:text-foreground">
                Features
                <IconChevronDown className={cn("h-4 w-4 transition-transform", showFeatures && "rotate-180")} />
              </button>
              <AnimatePresence>
                {showFeatures && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute left-0 top-full pt-2"
                  >
                    <div className="w-72 rounded-xl border border-border/50 bg-background/95 p-2 backdrop-blur-xl shadow-xl">
                      {featureSubItems.map((item) => (
                        <Link
                          key={item.name}
                          href={item.href}
                          className="flex items-start gap-3 rounded-lg p-3 transition-colors hover:bg-primary/10"
                        >
                          <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                            {item.name.includes("Workflow") && <IconGitBranch className="h-4 w-4" />}
                            {item.name.includes("Action") && <IconBolt className="h-4 w-4" />}
                            {item.name.includes("Chat") && <IconBrain className="h-4 w-4" />}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-foreground">{item.name}</p>
                            <p className="text-xs text-muted-foreground">{item.description}</p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            {navItems.slice(1).map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="rounded-lg px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-primary/10 hover:text-foreground"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden items-center gap-3 md:flex">
            <Link
              href="#"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Sign In
            </Link>
            <Link
              href="#"
              className="rounded-lg bg-gradient-to-r from-primary to-accent px-4 py-2 text-sm font-medium text-white shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30"
            >
              Get Started Free
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-lg p-2 text-muted-foreground hover:bg-primary/10 md:hidden"
          >
            {isOpen ? (
              <IconX className="h-5 w-5" />
            ) : (
              <IconMenu2 className="h-5 w-5" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        <motion.div
          initial={false}
          animate={isOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
          className={cn(
            "mt-2 overflow-hidden rounded-2xl border border-border/50 bg-background/95 backdrop-blur-xl md:hidden"
          )}
        >
          <nav className="flex flex-col gap-1 p-4">
            {/* Features section */}
            <p className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground/60">Features</p>
            {featureSubItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-primary/10 hover:text-foreground"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  {item.name.includes("Workflow") && <IconGitBranch className="h-4 w-4" />}
                  {item.name.includes("Action") && <IconBolt className="h-4 w-4" />}
                  {item.name.includes("Chat") && <IconBrain className="h-4 w-4" />}
                </div>
                {item.name}
              </Link>
            ))}
            <div className="my-2 border-t border-border/50" />
            {navItems.slice(1).map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="rounded-lg px-4 py-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-primary/10 hover:text-foreground"
              >
                {item.name}
              </Link>
            ))}
            <div className="mt-4 flex flex-col gap-2 border-t border-border/50 pt-4">
              <Link
                href="#"
                className="rounded-lg px-4 py-3 text-center text-sm font-medium text-muted-foreground transition-colors hover:bg-primary/10 hover:text-foreground"
              >
                Sign In
              </Link>
              <Link
                href="#"
                className="rounded-lg bg-gradient-to-r from-primary to-accent px-4 py-3 text-center text-sm font-medium text-white"
              >
                Get Started Free
              </Link>
            </div>
          </nav>
        </motion.div>
      </div>
    </motion.header>
  );
}
