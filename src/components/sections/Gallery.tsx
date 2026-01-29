import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FadeIn } from "@/components/ui/AnimatedSection";
import { X, ExternalLink } from "lucide-react";

interface GalleryItem {
  id: string;
  title: string;
  category: string;
  thumbnail: string;
  description: string;
}

const galleryItems: GalleryItem[] = [
  {
    id: "1",
    title: "Dashboard Redesign",
    category: "Web App",
    thumbnail: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    description: "Analytics dashboard with real-time data visualization",
  },
  {
    id: "2",
    title: "E-Commerce App",
    category: "Mobile",
    thumbnail: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    description: "Fashion shopping app with AR try-on feature",
  },
  {
    id: "3",
    title: "Brand Identity",
    category: "Branding",
    thumbnail: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
    description: "Complete brand system for tech startup",
  },
  {
    id: "4",
    title: "Music Player",
    category: "Mobile",
    thumbnail: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
    description: "Spotify-inspired music streaming interface",
  },
  {
    id: "5",
    title: "Landing Page",
    category: "Web",
    thumbnail: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
    description: "High-converting SaaS landing page design",
  },
  {
    id: "6",
    title: "Design System",
    category: "System",
    thumbnail: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
    description: "Scalable component library with 200+ elements",
  },
  {
    id: "7",
    title: "Fitness Tracker",
    category: "Mobile",
    thumbnail: "linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)",
    description: "Health and fitness tracking with gamification",
  },
  {
    id: "8",
    title: "Banking UI Kit",
    category: "UI Kit",
    thumbnail: "linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)",
    description: "Premium fintech UI components",
  },
];

const categories = ["All", "Web App", "Mobile", "Branding", "Web", "System", "UI Kit"];

export const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const filteredItems =
    selectedCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === selectedCategory);

  return (
    <section id="gallery" className="section-spacing relative">
      <div className="container-premium">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <FadeIn>
            <span className="text-sm font-semibold text-primary tracking-widest uppercase">
              Work Gallery
            </span>
            <h2 className="mt-4 text-balance">
              Visual <span className="gradient-text">exploration</span>
            </h2>
            <p className="mt-6 text-muted-foreground text-lg">
              A curated collection of design work spanning various projects and
              disciplines.
            </p>
          </FadeIn>
        </div>

        {/* Filter Tabs */}
        <FadeIn className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? "bg-primary text-primary-foreground shadow-glow"
                  : "bg-secondary text-secondary-foreground hover:bg-accent"
              }`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {category}
            </motion.button>
          ))}
        </FadeIn>

        {/* Gallery Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group cursor-pointer"
                onClick={() => setSelectedItem(item)}
              >
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                  <div
                    className="absolute inset-0 transition-transform duration-500 group-hover:scale-110"
                    style={{ background: item.thumbnail }}
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Content */}
                  <div className="absolute inset-0 flex flex-col justify-end p-5 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <span className="text-xs font-medium text-white/70 mb-1">
                      {item.category}
                    </span>
                    <h4 className="text-white font-semibold">{item.title}</h4>
                  </div>

                  {/* View Icon */}
                  <motion.div
                    className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    whileHover={{ scale: 1.1 }}
                  >
                    <ExternalLink className="w-4 h-4 text-white" />
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox */}
        <AnimatePresence>
          {selectedItem && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/90 backdrop-blur-xl"
              onClick={() => setSelectedItem(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="relative w-full max-w-4xl"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setSelectedItem(null)}
                  className="absolute -top-12 right-0 p-2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>

                <div
                  className="aspect-video rounded-3xl"
                  style={{ background: selectedItem.thumbnail }}
                />

                <div className="mt-6 text-center">
                  <span className="text-sm text-muted-foreground">
                    {selectedItem.category}
                  </span>
                  <h3 className="mt-2 text-foreground">{selectedItem.title}</h3>
                  <p className="mt-2 text-muted-foreground max-w-md mx-auto">
                    {selectedItem.description}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
