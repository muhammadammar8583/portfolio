import { motion } from "framer-motion";
import { CheckCircle2, ExternalLink, FileText, Github, Lock, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EXPERIENCE, PROJECTS, type ProjectEntry } from "@/data/portfolio";

function ProjectMockup({ id }: { id: ProjectEntry["id"] }) {
  if (id === "skein") {
    return (
      <div className="relative overflow-hidden border-b border-border bg-surface p-5">
        <div className="rounded-lg border border-border bg-background p-4 shadow-sm">
          <div className="flex items-center justify-between border-b border-border pb-3">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-primary" />
              <span className="font-mono text-xs font-medium text-foreground">
                skein / auth-pipeline
              </span>
            </div>
            <span className="rounded bg-accent px-2 py-0.5 font-mono text-[11px] text-accent-foreground">
              30+ Vitest passing
            </span>
          </div>
          <div className="mt-3 space-y-2 font-mono text-xs">
            <div className="flex items-center justify-between rounded bg-surface px-2.5 py-1.5">
              <span className="text-muted-foreground">POST /api/auth/login</span>
              <span className="text-primary">JWT httpOnly</span>
            </div>
            <div className="flex items-center justify-between rounded bg-surface px-2.5 py-1.5">
              <span className="text-muted-foreground">POST /api/auth/reset-otp</span>
              <span className="text-primary">Hashed + TTL</span>
            </div>
            <div className="flex items-center justify-between rounded bg-surface px-2.5 py-1.5">
              <span className="text-muted-foreground">Upstash Redis Guard</span>
              <span className="inline-flex items-center gap-1 text-foreground">
                <Lock className="h-3 w-3 text-primary" /> Rate Limited
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden border-b border-border bg-surface p-5">
      <div className="rounded-lg border border-border bg-background p-4 shadow-sm">
        <div className="flex items-center justify-between border-b border-border pb-3">
          <div className="flex items-center gap-2">
            <FileText className="h-4 w-4 text-primary" />
            <span className="font-mono text-xs font-medium text-foreground">
              blogbuddy / mvc-api
            </span>
          </div>
          <span className="rounded bg-accent px-2 py-0.5 font-mono text-[11px] text-accent-foreground">
            MERN Stack
          </span>
        </div>
        <div className="mt-3 space-y-2.5">
          <div className="rounded border border-border bg-surface p-2.5">
            <div className="h-2.5 w-32 rounded bg-foreground/20" />
            <div className="mt-2 h-2 w-full rounded bg-muted-foreground/20" />
            <div className="mt-1.5 h-2 w-4/5 rounded bg-muted-foreground/20" />
          </div>
          <div className="flex items-center justify-between font-mono text-[11px] text-muted-foreground">
            <span>Multer Media Upload</span>
            <span className="text-primary">Rich-Text Editor</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ExperienceProjectsSection() {
  return (
    <>
      <section id="experience" className="border-b border-border bg-surface/50">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4 }}
          >
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Experience
            </h2>
            <p className="mt-2 text-muted-foreground">
              Shipping full-stack web platforms, mobile apps, and backend services in production.
            </p>

            <div className="relative mt-12 space-y-10 pl-6 before:absolute before:bottom-2 before:left-[7px] before:top-2 before:w-px before:bg-border sm:pl-8">
              {EXPERIENCE.map((item) => (
                <article key={`${item.company}-${item.period}`} className="relative">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-6 top-1.5 h-3.5 w-3.5 rounded-full border-2 sm:-left-8 ${
                      item.current
                        ? "border-primary bg-primary"
                        : "border-primary bg-background"
                    }`}
                  />
                  <div className="rounded-xl border border-border bg-card p-6 sm:p-7">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                      <div>
                        <h3 className="font-display text-xl font-bold text-foreground">
                          {item.role}{" "}
                          <span className="text-primary">@ {item.company}</span>
                        </h3>
                        <p className="mt-0.5 text-sm text-muted-foreground">{item.location}</p>
                      </div>
                      <span className="font-mono text-xs font-medium text-muted-foreground">
                        {item.period}
                      </span>
                    </div>

                    <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                      {item.highlights.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section id="projects" className="border-b border-border bg-background">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4 }}
          >
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Featured Projects
            </h2>
            <p className="mt-2 text-muted-foreground">
              Selected engineering builds focused on authentication, clean APIs, and reliability.
            </p>

            <div className="mt-10 grid gap-8 lg:grid-cols-2">
              {PROJECTS.map((project) => (
                <article
                  key={project.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-200 hover:-translate-y-1 hover:border-primary/50"
                >
                  <ProjectMockup id={project.id} />

                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <h3 className="font-display text-2xl font-bold text-foreground">
                      {project.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-muted-foreground">{project.subtitle}</p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <Badge key={tech} variant="secondary" className="font-mono text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    <ul className="mt-5 flex-1 space-y-2.5 text-sm leading-relaxed text-muted-foreground">
                      {project.highlights.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-border pt-5">
                      <Button variant="default" size="sm" asChild>
                        <a href={project.codeUrl} target="_blank" rel="noreferrer">
                          <Github className="mr-1.5 h-4 w-4" />
                          View Code
                        </a>
                      </Button>
                      {project.liveUrl && (
                        <Button variant="outline" size="sm" asChild>
                          <a href={project.liveUrl} target="_blank" rel="noreferrer">
                            <ExternalLink className="mr-1.5 h-4 w-4" />
                            Live Demo
                          </a>
                        </Button>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}