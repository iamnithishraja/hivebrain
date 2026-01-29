"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    quote:
      "HiveBrain cut our reporting time from 2 hours to 2 minutes. It's like having a data analyst that never sleeps.",
    author: "Sarah Chen",
    role: "VP of Operations",
    company: "TechFlow",
    avatar: "SC",
  },
  {
    quote:
      "We replaced 12 different Zapier workflows with one HiveBrain workspace. The AI understands context that no other tool can.",
    author: "Marcus Rodriguez",
    role: "Head of RevOps",
    company: "ScaleUp",
    avatar: "MR",
  },
  {
    quote:
      "The quick actions feature is a game-changer. I just tell it what I need, and it figures out which tools to use.",
    author: "Emily Watson",
    role: "Product Manager",
    company: "InnovateCo",
    avatar: "EW",
  },
  {
    quote:
      "Finally, an automation tool that doesn't require a computer science degree. Our whole team uses it daily.",
    author: "James Park",
    role: "CEO",
    company: "GrowthLabs",
    avatar: "JP",
  },
  {
    quote:
      "The AI assistant knows everything about our company. It's like having institutional knowledge at your fingertips.",
    author: "Priya Sharma",
    role: "Director of Engineering",
    company: "BuildFast",
    avatar: "PS",
  },
  {
    quote:
      "We onboard new team members in half the time now. They just ask HiveBrain about anything and get instant answers.",
    author: "David Kim",
    role: "People Operations",
    company: "TeamFirst",
    avatar: "DK",
  },
];

export function Testimonials() {
  return (
    <section className="relative overflow-hidden py-32">
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-20" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-block rounded-full bg-primary/10 px-4 py-1 text-sm font-medium text-primary">
            Testimonials
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Loved by <span className="gradient-text">teams everywhere</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            See what our customers have to say about transforming their
            workflows with HiveBrain.
          </p>
        </motion.div>

        {/* Testimonials grid */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.author}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative rounded-2xl border border-border/50 bg-card/30 p-6 transition-all hover:border-primary/30 hover:bg-card/50"
            >
              {/* Quote */}
              <p className="text-sm leading-relaxed text-muted-foreground">
                &quot;{testimonial.quote}&quot;
              </p>

              {/* Author */}
              <div className="mt-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-sm font-bold text-white">
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold">{testimonial.author}</p>
                  <p className="text-xs text-muted-foreground">
                    {testimonial.role} at {testimonial.company}
                  </p>
                </div>
              </div>

              {/* Decorative gradient */}
              <div className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity group-hover:opacity-100">
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary/10 via-transparent to-accent/10" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 grid grid-cols-2 gap-8 rounded-2xl border border-border/50 bg-card/30 p-8 backdrop-blur-sm md:grid-cols-4"
        >
          {[
            { value: "10k+", label: "Active Users" },
            { value: "50M+", label: "Actions Executed" },
            { value: "99.9%", label: "Uptime" },
            { value: "4.9/5", label: "User Rating" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-bold gradient-text md:text-4xl">
                {stat.value}
              </div>
              <div className="mt-1 text-sm text-muted-foreground">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
