import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cloud, Cpu, Database, Layout, Server } from "lucide-react";
import { PROFILE, SKILL_CATEGORIES, STATS } from "@/data/portfolio";

const CATEGORY_ICONS: Record<string, typeof Layout> = {
  frontend: Layout,
  backend: Server,
  databases: Database,
  cloud: Cloud,
  ai: Cpu,
};

export function AboutSkillsSection() {
  const [activeTab, setActiveTab] = useState<string>("all");

  const visibleCategories =
    activeTab === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeTab);

  return (
    <>
      <section id="about" className="border-b border-border bg-surface/50">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4 }}
            className="grid gap-10 lg:grid-cols-12 lg:items-start"
          >
            <div className="lg:col-span-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                About
              </h2>
              <p className="mt-2 font-mono text-xs uppercase tracking-widest text-primary">
                Engineering Summary
              </p>
            </div>

            <div className="lg:col-span-8">
              <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                {PROFILE.bio}
              </p>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/40"
                  >
                    <div className="font-display text-2xl font-bold text-foreground">
                      {stat.value}
                    </div>
                    <div className="mt-1 text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="skills" className="border-b border-border bg-background">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
          >
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  Technical Skills
                </h2>
                <p className="mt-2 text-muted-foreground">
                  Production stack across web, mobile, APIs, databases, and cloud infrastructure.
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Skill categories">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "all"}
                  onClick={() => setActiveTab("all")}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    activeTab === "all"
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-muted-foreground hover:text-foreground"
                  }`}
                >
                  All
                </button>
                {SKILL_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === cat.id}
                    onClick={() => setActiveTab(cat.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                      activeTab === cat.id
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.14 } }}
                transition={{ duration: 0.2 }}
              >
                {visibleCategories.map((cat, index) => {
                  const Icon = CATEGORY_ICONS[cat.id] ?? Layout;
                  return (
                    <motion.div
                      key={cat.id}
                      initial={{ opacity: 0, y: 12, scale: 0.985 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{
                        duration: 0.32,
                        delay: 0.05 * index,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      whileHover={{ y: -2 }}
                      className="rounded-xl border border-border bg-card p-6 transition-colors duration-200 hover:border-primary/40"
                    >
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                        <Icon className="h-4 w-4" />
                      </div>
                      <h3 className="font-display text-lg font-semibold text-foreground">
                        {cat.label}
                      </h3>
                    </div>
                    <p className="mt-2.5 text-sm text-muted-foreground">{cat.summary}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {cat.items.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-xs text-foreground"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </>
  );
}