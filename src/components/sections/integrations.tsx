"use client";

import { FloatingElement } from "@/components/ui/floating-elements";
import { motion } from "framer-motion";
import { IconPlus } from "@tabler/icons-react";
import {
  SiSlack,
  SiGithub,
  SiGmail,
  SiNotion,
  SiLinear,
  SiFigma,
  SiJira,
  SiHubspot,
  SiGooglesheets,
  SiGooglemeet,
  SiSalesforce,
  SiAirtable,
  SiTrello,
  SiDiscord,
  SiZoom,
  SiIntercom,
} from "react-icons/si";
import { ComponentType, SVGProps } from "react";

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

// Inner ring - 6 integrations
const innerRing: { name: string; icon: IconComponent; color: string; delay: number; duration: number; yOffset: number }[] = [
  { name: "Slack", icon: SiSlack, color: "#4A154B", delay: 0, duration: 5.8, yOffset: 12 },
  { name: "GitHub", icon: SiGithub, color: "#ffffff", delay: 0.2, duration: 6.2, yOffset: 10 },
  { name: "Gmail", icon: SiGmail, color: "#EA4335", delay: 0.4, duration: 5.5, yOffset: 14 },
  { name: "Notion", icon: SiNotion, color: "#ffffff", delay: 0.6, duration: 6.8, yOffset: 11 },
  { name: "Linear", icon: SiLinear, color: "#5E6AD2", delay: 0.8, duration: 5.2, yOffset: 13 },
  { name: "Figma", icon: SiFigma, color: "#F24E1E", delay: 1.0, duration: 6.5, yOffset: 12 },
];

// Outer ring - 10 integrations
const outerRing: { name: string; icon: IconComponent; color: string; delay: number; duration: number; yOffset: number }[] = [
  { name: "Jira", icon: SiJira, color: "#0052CC", delay: 0.1, duration: 6.1, yOffset: 16 },
  { name: "HubSpot", icon: SiHubspot, color: "#FF7A59", delay: 0.25, duration: 5.9, yOffset: 14 },
  { name: "Google Sheets", icon: SiGooglesheets, color: "#34A853", delay: 0.4, duration: 6.4, yOffset: 18 },
  { name: "Google Meet", icon: SiGooglemeet, color: "#00897B", delay: 0.55, duration: 5.6, yOffset: 15 },
  { name: "Salesforce", icon: SiSalesforce, color: "#00A1E0", delay: 0.7, duration: 6.7, yOffset: 17 },
  { name: "Airtable", icon: SiAirtable, color: "#18BFFF", delay: 0.85, duration: 5.4, yOffset: 14 },
  { name: "Trello", icon: SiTrello, color: "#0052CC", delay: 0.15, duration: 6.3, yOffset: 16 },
  { name: "Discord", icon: SiDiscord, color: "#5865F2", delay: 0.3, duration: 5.7, yOffset: 18 },
  { name: "Zoom", icon: SiZoom, color: "#2D8CFF", delay: 0.45, duration: 6.6, yOffset: 15 },
  { name: "Intercom", icon: SiIntercom, color: "#6AFDEF", delay: 0.6, duration: 5.3, yOffset: 17 },
];

export function Integrations() {
  return (
    <section id="integrations" className="relative overflow-hidden py-32">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-block rounded-full bg-accent/10 px-4 py-1 text-sm font-medium text-accent">
            Integrations
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Connect <span className="gradient-text">everything</span> you use
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            50+ integrations and growing. Connect your favorite tools and let
            HiveBrain orchestrate them seamlessly.
          </p>
        </motion.div>

        {/* Integration cloud */}
        <div className="relative mt-20">
          {/* Orbital rings */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
            {/* Inner orbital */}
            <motion.div 
              className="absolute left-1/2 top-1/2 h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/10"
              animate={{ rotate: 360 }}
              transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
            />
            {/* Outer orbital */}
            <motion.div 
              className="absolute left-1/2 top-1/2 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-primary/5"
              style={{ borderWidth: '1px' }}
              animate={{ rotate: -360 }}
              transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
            />
          </div>

          {/* Central hub */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <motion.div
              className="relative flex h-28 w-28 items-center justify-center rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/20 to-accent/20 shadow-2xl shadow-primary/20 md:h-32 md:w-32"
              animate={{
                boxShadow: [
                  "0 0 60px rgba(99, 102, 241, 0.2)",
                  "0 0 80px rgba(99, 102, 241, 0.4)",
                  "0 0 60px rgba(99, 102, 241, 0.2)",
                ],
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <span className="text-4xl font-bold gradient-text">N</span>
              {/* Pulse rings */}
              <motion.div
                className="absolute inset-0 rounded-3xl border border-primary/20"
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <motion.div
                className="absolute inset-0 rounded-3xl border border-primary/20"
                animate={{ scale: [1, 2, 1], opacity: [0.3, 0, 0.3] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
              />
            </motion.div>
          </div>

          {/* Floating integrations */}
          <div className="relative h-[600px] md:h-[700px]">
            {/* Inner ring */}
            {innerRing.map((integration, index) => {
              const angle = (index / innerRing.length) * 2 * Math.PI - Math.PI / 2;
              const radius = 140;
              const x = Math.cos(angle) * radius;
              const y = Math.sin(angle) * radius;

              return (
                <FloatingElement
                  key={integration.name}
                  delay={integration.delay}
                  duration={integration.duration}
                  yOffset={integration.yOffset}
                  className="absolute"
                  style={{
                    left: `calc(50% + ${x}px)`,
                    top: `calc(50% + ${y}px)`,
                  }}
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: integration.delay, duration: 0.5 }}
                    className="group relative flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-xl border border-border/50 bg-card/80 shadow-lg backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:border-primary/50 hover:shadow-primary/20 md:h-16 md:w-16"
                  >
                    <integration.icon className="h-6 w-6 md:h-7 md:w-7" style={{ color: integration.color }} />
                    <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-card px-2 py-1 text-xs font-medium opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
                      {integration.name}
                    </div>
                    {/* Connection line */}
                    <motion.div
                      className="absolute left-1/2 top-1/2 h-px w-12 origin-left bg-gradient-to-r from-primary/40 to-transparent md:w-16"
                      style={{
                        rotate: `${(angle + Math.PI) * (180 / Math.PI)}deg`,
                      }}
                      animate={{ opacity: [0.2, 0.5, 0.2] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  </motion.div>
                </FloatingElement>
              );
            })}

            {/* Outer ring */}
            {outerRing.map((integration, index) => {
              const angle = (index / outerRing.length) * 2 * Math.PI - Math.PI / 2 + Math.PI / outerRing.length;
              const radius = 280;
              const x = Math.cos(angle) * radius;
              const y = Math.sin(angle) * radius * 0.85;

              return (
                <FloatingElement
                  key={integration.name}
                  delay={integration.delay}
                  duration={integration.duration}
                  yOffset={integration.yOffset}
                  className="absolute"
                  style={{
                    left: `calc(50% + ${x}px)`,
                    top: `calc(50% + ${y}px)`,
                  }}
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: integration.delay, duration: 0.5 }}
                    className="group relative flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-xl border border-border/50 bg-card/80 shadow-lg backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:border-primary/50 hover:shadow-primary/20 md:h-20 md:w-20"
                  >
                    <integration.icon className="h-7 w-7 md:h-9 md:w-9" style={{ color: integration.color }} />
                    <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-card px-2 py-1 text-xs font-medium opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
                      {integration.name}
                    </div>
                    {/* Connection line */}
                    <motion.div
                      className="absolute left-1/2 top-1/2 h-px w-20 origin-left bg-gradient-to-r from-primary/50 to-transparent md:w-32"
                      style={{
                        rotate: `${(angle + Math.PI) * (180 / Math.PI)}deg`,
                      }}
                      animate={{ opacity: [0.3, 0.6, 0.3] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  </motion.div>
                </FloatingElement>
              );
            })}
          </div>
        </div>

        {/* Add more badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 flex justify-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-border/50 bg-card/50 px-6 py-3 text-sm text-muted-foreground backdrop-blur-sm">
            <IconPlus className="h-4 w-4" />
            <span>Request custom integrations</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
