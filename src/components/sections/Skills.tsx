import { motion } from "framer-motion";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/AnimatedSection";
import {
  Search,
  PenTool,
  Layout,
  Play,
  TestTube2,
  Palette,
  Accessibility,
  Figma,
} from "lucide-react";

interface Skill {
  icon: React.ElementType;
  title: string;
  description: string;
  level: number;
}

const skills: Skill[] = [
  {
    icon: Search,
    title: "UX Research",
    description:
      "User interviews, surveys, usability testing, and data analysis to inform design decisions.",
    level: 95,
  },
  {
    icon: PenTool,
    title: "UI Design",
    description:
      "Creating visually stunning, brand-aligned interfaces with meticulous attention to detail.",
    level: 98,
  },
  {
    icon: Layout,
    title: "Wireframing",
    description:
      "Rapid ideation and low-fidelity prototyping to explore solutions quickly.",
    level: 95,
  },
  {
    icon: Play,
    title: "Prototyping",
    description:
      "Interactive prototypes that bring designs to life for testing and stakeholder buy-in.",
    level: 92,
  },
  {
    icon: TestTube2,
    title: "Usability Testing",
    description:
      "Planning and conducting tests to validate designs and uncover improvement opportunities.",
    level: 90,
  },
  {
    icon: Palette,
    title: "Design Systems",
    description:
      "Building scalable, consistent component libraries that accelerate product development.",
    level: 94,
  },
  {
    icon: Accessibility,
    title: "Accessibility",
    description:
      "Ensuring inclusive experiences that work for users of all abilities (WCAG 2.1).",
    level: 88,
  },
  {
    icon: Figma,
    title: "Design Tools",
    description:
      "Expert proficiency in Figma, FigJam, Adobe Creative Suite, and prototyping tools.",
    level: 97,
  },
];

const tools = [
  { name: "Figma", category: "Design" },
  { name: "FigJam", category: "Whiteboard" },
  { name: "Adobe XD", category: "Design" },
  { name: "Sketch", category: "Design" },
  { name: "Photoshop", category: "Graphics" },
  { name: "Illustrator", category: "Graphics" },
  { name: "After Effects", category: "Motion" },
  { name: "Principle", category: "Prototyping" },
  { name: "Maze", category: "Testing" },
  { name: "Hotjar", category: "Analytics" },
  { name: "Miro", category: "Whiteboard" },
  { name: "Notion", category: "Docs" },
];

export const Skills = () => {
  return (
    <section id="skills" className="section-spacing relative bg-secondary/30">
      <div className="container-premium">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <FadeIn>
            <span className="text-sm font-semibold text-primary tracking-widest uppercase">
              Skills & Tools
            </span>
            <h2 className="mt-4 text-balance">
              Expertise that <span className="gradient-text">delivers</span>
            </h2>
            <p className="mt-6 text-muted-foreground text-lg">
              A comprehensive skill set built through years of hands-on experience
              across diverse projects and industries.
            </p>
          </FadeIn>
        </div>

        {/* Skills Grid */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {skills.map((skill, index) => (
            <StaggerItem key={index}>
              <motion.div
                className="card-premium p-6 h-full group"
                whileHover={{ y: -5 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <skill.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground">
                      {skill.title}
                    </h4>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  {skill.description}
                </p>

                {/* Skill bar */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Proficiency</span>
                    <span className="font-medium text-foreground">
                      {skill.level}%
                    </span>
                  </div>
                  <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-primary rounded-full"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                    />
                  </div>
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Tools Section */}
        <FadeIn>
          <div className="bg-card rounded-3xl border border-border p-8 md:p-12">
            <div className="text-center mb-10">
              <h3 className="mb-2">Tools I Use</h3>
              <p className="text-muted-foreground">
                The software and platforms that power my design workflow
              </p>
            </div>

            <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {tools.map((tool, index) => (
                <motion.div
                  key={tool.name}
                  className="group relative bg-secondary/50 hover:bg-secondary rounded-xl p-4 text-center transition-all duration-300"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ y: -3 }}
                >
                  <span className="font-medium text-sm text-foreground">
                    {tool.name}
                  </span>
                  <span className="block text-xs text-muted-foreground mt-1">
                    {tool.category}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};
