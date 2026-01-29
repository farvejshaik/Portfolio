import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FadeIn } from "@/components/ui/AnimatedSection";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";

interface Testimonial {
  id: string;
  content: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
}

const testimonials: Testimonial[] = [
  {
    id: "1",
    content:
      "Nagendra transformed our product experience completely. His research-driven approach uncovered insights we never would have found on our own. The results speak for themselves - user engagement is up 40%.",
    author: "Michael Reddy",
    role: "Head of Product",
    company: "TechFlow",
    avatar: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  },
  {
    id: "2",
    content:
      "Working with Nagendra was an absolute pleasure. he doesn't just design pretty interfaces - he thinks deeply about user needs and business goals. His work on our design system saved us months of development time.",
    author: "Emily Rodriguez",
    role: "VP of Design",
    company: "Nexus Labs",
    avatar: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
  },
  {
    id: "3",
    content:
      "I've worked with many designers, but Nagendra stands out for His strategic thinking. he asks the right questions, challenges assumptions, and delivers designs that truly solve problems.",
    author: "David Park",
    role: "CEO",
    company: "FinVault",
    avatar: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
  },
  {
    id: "4",
    content:
      "Nagendra's attention to accessibility was impressive. he made sure our healthcare platform worked for all users, including those with disabilities. His expertise in inclusive design is unmatched.",
    author: "Dr. Nagendra Williams",
    role: "Chief Medical Officer",
    company: "MedConnect",
    avatar: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
  },
];

export const Testimonials = () => {
  const [current, setCurrent] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return;

    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [autoPlay]);

  const next = () => {
    setAutoPlay(false);
    setCurrent((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setAutoPlay(false);
    setCurrent(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length,
    );
  };

  return (
    <section className="section-spacing relative bg-secondary/30 overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-primary/5 blur-3xl" />

      <div className="container-premium relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <FadeIn>
            <span className="text-sm font-semibold text-primary tracking-widest uppercase">
              Testimonials
            </span>
            <h2 className="mt-4 text-balance">
              What people <span className="gradient-text">say</span>
            </h2>
          </FadeIn>
        </div>

        {/* Testimonial Carousel */}
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Quote Icon */}
            <div className="absolute -top-6 left-0 md:left-12">
              <Quote className="w-16 h-16 text-primary/20" />
            </div>

            {/* Testimonials */}
            <div className="relative min-h-[300px] flex items-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={testimonials[current].id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full"
                >
                  <blockquote className="text-center">
                    <p className="text-xl md:text-2xl lg:text-3xl text-foreground leading-relaxed font-light mb-10 px-4 md:px-12">
                      "{testimonials[current].content}"
                    </p>

                    <footer className="flex flex-col items-center">
                      {/* Avatar */}
                      <div
                        className="w-16 h-16 rounded-full mb-4"
                        style={{ background: testimonials[current].avatar }}
                      />

                      <cite className="not-italic">
                        <span className="block text-lg font-semibold text-foreground">
                          {testimonials[current].author}
                        </span>
                        <span className="text-muted-foreground">
                          {testimonials[current].role} at{" "}
                          {testimonials[current].company}
                        </span>
                      </cite>
                    </footer>
                  </blockquote>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4 mt-10">
              <motion.button
                onClick={prev}
                className="p-3 rounded-full bg-card border border-border hover:bg-accent transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-5 h-5 text-foreground" />
              </motion.button>

              {/* Dots */}
              <div className="flex items-center gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setAutoPlay(false);
                      setCurrent(index);
                    }}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === current
                        ? "w-8 bg-primary"
                        : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>

              <motion.button
                onClick={next}
                className="p-3 rounded-full bg-card border border-border hover:bg-accent transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-5 h-5 text-foreground" />
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
