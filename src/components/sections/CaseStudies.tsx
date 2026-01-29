import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/AnimatedSection";
import { ArrowRight, Users, Target, Lightbulb, BarChart3, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CaseStudy {
  id: string;
  title: string;
  client: string;
  category: string;
  year: string;
  thumbnail: string;
  overview: string;
  problem: string;
  solution: string;
  outcomes: string[];
  tools: string[];
  color: string;
}

const caseStudies: CaseStudy[] = [
  {
    id: "fintech-app",
    title: "DoctorQ",
    client: "Healthcare • Mobile App",
    category: "Healthcare • Mobile App",
    year: "2025",
    thumbnail: "linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)",
    overview:
      "DoctorQ is a healthcare-focused digital platform designed to simplify doctor discovery and appointment booking. The project focuses on creating a clean, intuitive user experience that helps users quickly find doctors, view availability, and book consultations with ease. Emphasis was placed on user-centered design, accessibility, and a smooth end-to-end flow for both patients and healthcare providers.",
    problem:
      "Users found the existing app confusing and intimidating. Key features were buried, and the onboarding process had a 60% drop-off rate.",
    solution:
      "Conducted extensive user research, redesigned the information architecture, and created an intuitive interface that guides users through Healthcare tasks step-by-step.",
    outcomes: [
      "40% increase in daily active users",
      "65% reduction in support tickets",
      "92% user satisfaction score",
      "Featured in App Store 'Apps We Love'",
    ],
    tools: ["Figma", "FigJam", "Maze", "Lottie"],
    color: "#3B82F6",
  },
  {
    id: "healthcare-platform",
    title: "Advocate App",
    client: "LawConnect",
    category: "Law • Web Platform",
    year: "2025",
    thumbnail: "linear-gradient(135deg, #10B981 0%, #059669 100%)",
    overview:
      "Designing an accessible patient portal that empowers users to manage their healthcare journey with confidence.",
    problem:
      "The legacy system was inaccessible to many users, especially seniors. Medical information was presented in jargon-heavy formats.",
    solution:
      "Implemented WCAG 2.1 AA compliance, created plain-language content guidelines, and designed an adaptive interface for varying digital literacy levels.",
    outcomes: [
      "300% increase in portal engagement",
      "WCAG 2.1 AA certified",
      "35% reduction in call center volume",
      "98% accessibility audit score",
    ],
    tools: ["Figma", "Adobe XD", "UserTesting", "Stark"],
    color: "#10B981",
  },
  {
    id: "ecommerce-redesign",
    title: "E-Commerce Experience",
    client: "Artisan Collective",
    category: "E-Commerce • Web & Mobile",
    year: "2025",
    thumbnail: "linear-gradient(135deg, #F59E0B 0%, #D97706 100%)",
    overview:
      "Creating a premium shopping experience for a curated marketplace of handcrafted goods.",
    problem:
      "Low conversion rates and high cart abandonment. The existing design didn't reflect the premium, artisanal nature of the products.",
    solution:
      "Developed a visual language that celebrates craftsmanship, streamlined the checkout flow, and implemented personalized product recommendations.",
    outcomes: [
      "85% increase in conversion rate",
      "50% reduction in cart abandonment",
      "Average order value up 40%",
      "12% increase in returning customers",
    ],
    tools: ["Figma", "Principle", "Hotjar", "Amplitude"],
    color: "#F59E0B",
  },
];

const processSteps = [
  { icon: Users, title: "Research", description: "User interviews & analysis" },
  { icon: Target, title: "Define", description: "Problems & opportunities" },
  { icon: Lightbulb, title: "Ideate", description: "Concepts & wireframes" },
  { icon: BarChart3, title: "Validate", description: "Testing & iteration" },
];

export const CaseStudies = () => {
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);

  return (
    <section id="case-studies" className="section-spacing relative">
      <div className="container-premium">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <FadeIn>
            <span className="text-sm font-semibold text-primary tracking-widest uppercase">
              Case Studies
            </span>
            <h2 className="mt-4 text-balance">
              Selected <span className="gradient-text">projects</span>
            </h2>
            <p className="mt-6 text-muted-foreground text-lg">
              Deep dives into my design process, from research to final product.
              Each project showcases problem-solving through user-centered design.
            </p>
          </FadeIn>
        </div>

        {/* Design Process */}
        <FadeIn className="mb-20">
          <div className="bg-card rounded-3xl border border-border p-8 md:p-12">
            <h3 className="text-center mb-10">My Design Process</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {processSteps.map((step, index) => (
                <motion.div
                  key={index}
                  className="text-center"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="relative mb-4">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10">
                      <step.icon className="w-7 h-7 text-primary" />
                    </div>
                    {index < processSteps.length - 1 && (
                      <div className="hidden md:block absolute top-1/2 left-full w-full h-px bg-gradient-to-r from-border to-transparent" />
                    )}
                  </div>
                  <h4 className="font-semibold text-foreground mb-1">
                    {step.title}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {step.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </FadeIn>

        {/* Case Study Cards */}
        <StaggerContainer className="space-y-8">
          {caseStudies.map((study, index) => (
            <StaggerItem key={study.id}>
              <motion.article
                className="group relative bg-card rounded-3xl border border-border overflow-hidden cursor-pointer"
                whileHover={{ y: -5 }}
                onClick={() => setSelectedStudy(study)}
                transition={{ duration: 0.3 }}
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                  {/* Thumbnail */}
                  <div
                    className="aspect-[16/10] lg:aspect-auto lg:min-h-[400px] relative overflow-hidden"
                    style={{ background: study.thumbnail }}
                  >
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />

                    {/* Hover overlay */}
                    <motion.div
                      className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      initial={false}
                    >
                      <div className="bg-background/90 backdrop-blur-sm rounded-full px-6 py-3 flex items-center gap-2">
                        <span className="font-medium">View Case Study</span>
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </motion.div>
                  </div>

                  {/* Content */}
                  <div className="p-8 md:p-12 flex flex-col justify-center">
                    <div className="flex items-center gap-4 mb-4">
                      <span className="text-sm text-muted-foreground">
                        {study.category}
                      </span>
                      <span className="text-muted-foreground/50">•</span>
                      <span className="text-sm text-muted-foreground">
                        {study.year}
                      </span>
                    </div>

                    <h3 className="mb-3 group-hover:text-primary transition-colors">
                      {study.title}
                    </h3>

                    <p className="text-muted-foreground mb-6 line-clamp-2">
                      {study.overview}
                    </p>

                    {/* Tools */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {study.tools.map((tool) => (
                        <span
                          key={tool}
                          className="px-3 py-1 text-xs font-medium bg-secondary rounded-full text-secondary-foreground"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>

                    {/* Outcomes preview */}
                    <div className="flex items-center gap-6">
                      <div>
                        <span className="block text-2xl font-bold text-foreground">
                          {study.outcomes[0].split(" ")[0]}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {study.outcomes[0].split(" ").slice(1).join(" ")}
                        </span>
                      </div>
                      <div className="w-px h-10 bg-border" />
                      <div>
                        <span className="block text-2xl font-bold text-foreground">
                          {study.outcomes[2].split(" ")[0]}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {study.outcomes[2].split(" ").slice(1).join(" ")}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Modal */}
        <AnimatePresence>
          {selectedStudy && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-xl"
              onClick={() => setSelectedStudy(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ duration: 0.3 }}
                className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-card rounded-3xl border border-border shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Header */}
                <div
                  className="h-48 md:h-64 relative"
                  style={{ background: selectedStudy.thumbnail }}
                >
                  <button
                    onClick={() => setSelectedStudy(null)}
                    className="absolute top-4 right-4 p-2 bg-background/80 backdrop-blur rounded-full hover:bg-background transition-colors"
                  >
                    <ArrowRight className="w-5 h-5 rotate-45" />
                  </button>
                </div>

                {/* Content */}
                <div className="p-8 md:p-12 space-y-8">
                  <div>
                    <span className="text-sm text-muted-foreground">
                      {selectedStudy.client} • {selectedStudy.year}
                    </span>
                    <h2 className="mt-2">{selectedStudy.title}</h2>
                  </div>

                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <h4 className="font-semibold mb-3 text-foreground">
                        The Problem
                      </h4>
                      <p className="text-muted-foreground">
                        {selectedStudy.problem}
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-3 text-foreground">
                        The Solution
                      </h4>
                      <p className="text-muted-foreground">
                        {selectedStudy.solution}
                      </p>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-4 text-foreground">
                      Key Outcomes
                    </h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {selectedStudy.outcomes.map((outcome, i) => (
                        <div
                          key={i}
                          className="bg-secondary/50 rounded-xl p-4 text-center"
                        >
                          <span className="block text-xl font-bold text-foreground mb-1">
                            {outcome.split(" ")[0]}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {outcome.split(" ").slice(1).join(" ")}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div className="flex flex-wrap gap-2">
                      {selectedStudy.tools.map((tool) => (
                        <span
                          key={tool}
                          className="px-3 py-1 text-sm bg-secondary rounded-full"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                    <Button variant="primary" size="sm" asChild>
                      <a href="#" className="group">
                        Full Case Study
                        <ExternalLink className="w-4 h-4 ml-2" />
                      </a>
                    </Button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
