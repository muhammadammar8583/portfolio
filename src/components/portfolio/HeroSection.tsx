import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PROFILE } from "@/data/portfolio";

function RotatingRole() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState<string>(PROFILE.roles[0]);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = PROFILE.roles[roleIndex] ?? PROFILE.roles[0];

    if (!deleting && displayed === current) {
      const pause = window.setTimeout(() => setDeleting(true), 2200);
      return () => window.clearTimeout(pause);
    }

    if (deleting && displayed === "") {
      setDeleting(false);
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
      return;
    }

    const speed = deleting ? 32 : 55;
    const timer = window.setTimeout(() => {
      setDisplayed(
        deleting ? current.slice(0, displayed.length - 1) : current.slice(0, displayed.length + 1),
      );
    }, speed);

    return () => window.clearTimeout(timer);
  }, [displayed, deleting, roleIndex]);

  return (
    <span className="inline-flex items-center font-mono text-base font-medium text-primary sm:text-lg">
      <span>{displayed}</span>
      <span aria-hidden="true" className="ml-0.5 inline-block h-5 w-0.5 animate-pulse bg-primary" />
    </span>
  );
}

export function HeroSection() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-border bg-hero-grid">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-hero-glow" />
      <div className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-36">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/90 px-3.5 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-primary" />
            <MapPin className="h-3.5 w-3.5 text-primary" />
            <span>{PROFILE.location}</span>
          </div>

          <h1 className="mt-7 font-display text-4xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
            {PROFILE.name}
          </h1>

          <div className="mt-4 min-h-7">
            <RotatingRole />
          </div>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            {PROFILE.valueProp}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <Button size="lg" asChild className="group transition-transform duration-200 hover:-translate-y-0.5">
              <a href="#projects">
                View Projects
                <ArrowDownRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="group bg-background/70 backdrop-blur-sm transition-transform duration-200 hover:-translate-y-0.5"
            >
              <a href="#contact">
                Get In Touch
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}