import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/portfolio/Navbar";
import { HeroSection } from "@/components/portfolio/HeroSection";
import { AboutSkillsSection } from "@/components/portfolio/AboutSkillsSection";
import { ExperienceProjectsSection } from "@/components/portfolio/ExperienceProjectsSection";
import { EducationContactFooter } from "@/components/portfolio/EducationContactFooter";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Muhammad Ammar Malik — Full Stack Developer" },
      {
        name: "description",
        content:
          "Portfolio of Muhammad Ammar Malik — Full Stack Developer specializing in Next.js, React Native, MERN Stack, Node.js, and Spring Boot.",
      },
      { property: "og:title", content: "Muhammad Ammar Malik — Full Stack Developer" },
      {
        property: "og:description",
        content:
          "Full Stack Developer building fast, secure, production-ready web and mobile apps — from auth systems to real-time features.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSkillsSection />
        <ExperienceProjectsSection />
        <EducationContactFooter />
      </main>
    </div>
  );
}
