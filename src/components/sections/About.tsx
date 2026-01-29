import { motion } from "framer-motion";
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/AnimatedSection";
import { Sparkles, Target, Users, Lightbulb } from "lucide-react";
import profilePhoto from "@/assets/profile-photo.jpg";

const highlights = [
  {
    icon: Target,
    title: "1+ Years",
    description: "Designing digital products",
  },
  {
    icon: Users,
    title: "20+ Projects",
    description: "Across startups & enterprise",
  },
  {
    icon: Sparkles,
    title: "Awards",
    description: "Recognized design excellence",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "Pushing creative boundaries",
  },
];

const philosophyPoints = [
  "Every design decision should be rooted in user research and data",
  "Simplicity is the ultimate sophistication in digital experiences",
  "Accessibility is not optional—it's essential for inclusive design",
  "Great design solves problems while delighting users",
];

export const About = () => {
  return (
    <section id="about" className="section-spacing relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-secondary/30" />

      <div className="container-premium relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left Column - Image */}
          <FadeIn direction="left" className="relative">
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden">
              <img
                src={profilePhoto}
                alt="Nagendra Reddy - UI/UX Designer"
                className="absolute inset-0 w-full h-full object-cover"
              />

              {/* Decorative frame */}
              <motion.div
                className="absolute -inset-4 rounded-3xl border-2 border-primary/20"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
              />

              {/* Floating badge */}
              <motion.div
                className="absolute -right-6 -bottom-6 bg-card rounded-2xl p-6 shadow-xl border border-border"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                <div className="text-center">
                  <span className="block text-4xl font-bold gradient-text">
                    1+
                  </span>
                  <span className="text-sm text-muted-foreground">
                    Years Experience
                  </span>
                </div>
              </motion.div>
            </div>
          </FadeIn>

          {/* Right Column - Content */}
          <div className="space-y-8">
            <FadeIn>
              <span className="text-sm font-semibold text-primary tracking-widest uppercase">
                About Me
              </span>
              <h2 className="mt-4 text-balance">
                Designing experiences that{" "}
                <span className="gradient-text">matter</span>
              </h2>
            </FadeIn>

            <FadeIn delay={0.1}>
              <p className="text-muted-foreground leading-relaxed">
                I'm a product designer passionate about creating digital
                experiences that are both beautiful and functional. With over 1
                year of experience, I've had the privilege of working with
                startups, agencies.
              </p>
            </FadeIn>

            <FadeIn delay={0.2}>
              <p className="text-muted-foreground leading-relaxed">
                My approach combines user-centered design principles with a keen
                eye for aesthetics. I believe that the best products come from
                deep understanding of user needs, thorough research, and
                iterative design processes.
              </p>
            </FadeIn>

            {/* Design Philosophy */}
            <FadeIn delay={0.3}>
              <div className="bg-card rounded-2xl p-6 border border-border">
                <h4 className="font-semibold mb-4 text-foreground">
                  Design Philosophy
                </h4>
                <ul className="space-y-3">
                  {philosophyPoints.map((point, index) => (
                    <motion.li
                      key={index}
                      className="flex items-start gap-3 text-sm text-muted-foreground"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.4 + index * 0.1 }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                      {point}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          </div>
        </div>

        {/* Stats Grid */}
        <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20">
          {highlights.map((item, index) => (
            <StaggerItem key={index}>
              <motion.div
                className="card-premium p-6 text-center group"
                whileHover={{ y: -5 }}
                transition={{ duration: 0.3 }}
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 mb-4 group-hover:bg-primary/20 transition-colors">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h4 className="text-xl font-bold text-foreground mb-1">
                  {item.title}
                </h4>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};
