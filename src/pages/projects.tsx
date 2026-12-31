import { useState } from "react";
import { SEO } from "@/components/shared/seo";
import { PageTransition } from "@/components/shared/page-transition";
import { MotionGlassCard, GlassCard } from "@/components/shared/glass-card";
import { Link } from "wouter";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Github
} from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { contact } from "@/config/contact";
import { branding } from "@/config/branding";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "@/data/portfolio";

export default function Projects() {
  const [selectedProjectCategory, setSelectedProjectCategory] = useState("all");

  const filterOptions = [
    { id: "all", label: "All Solutions" },
    { id: "web", label: "Websites & Branding" },
    { id: "web3", label: "Web3 & Blockchain" },
    { id: "automation", label: "Automation & Bots" }
  ];

  const orderedProjects = [...projects];
  const networkIndex = orderedProjects.findIndex((project) => project.id === "w3c-digital-network");
  const demolaIndex = orderedProjects.findIndex((project) => project.id === "demola-adetola");
  if (networkIndex !== -1 && demolaIndex !== -1) {
    [orderedProjects[networkIndex], orderedProjects[demolaIndex]] = [orderedProjects[demolaIndex], orderedProjects[networkIndex]];
  }

  const filteredProjects = orderedProjects.filter((project) => {
    if (selectedProjectCategory === "all") return true;
    if (selectedProjectCategory === "web") {
      return project.category === "Personal Brand Website" || project.category === "Corporate Website";
    }
    if (selectedProjectCategory === "web3") {
      return project.category === "Internal Web3 Tool";
    }
    if (selectedProjectCategory === "automation") {
      return project.category === "Telegram Trading Assistant";
    }
    return true;
  });

  const portfolioSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": `Portfolio of ${branding.businessName}`,
    "description": "Explore websites, web applications, internal W3C tools, and Web3 projects built to solve real problems and turn ideas into something useful.",
    "url": "https://web3currency.online/projects",
    "about": {
      "@type": "Person",
      "name": branding.founderName
    }
  };

  return (
    <PageTransition>
      <SEO 
        title={`Projects | ${branding.businessName}`}
        description="Explore websites, web applications, internal W3C tools, and Web3 projects built to solve real problems and turn ideas into something useful."
        path="/projects"
        ogImage="/opengraph.jpeg"
        schema={portfolioSchema}
      />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-black border-b border-white/[0.06] pt-32 pb-20 md:pt-40 md:pb-24 animate-fade-in">
        
        {/* Animated Background Image covering the entire section */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{
              scale: [1.02, 1.06, 1.02],
              x: [-2, 2, -2],
              y: [-1, 1, -1]
            }}
            transition={{
              duration: 22,
              ease: "easeInOut",
              repeat: Infinity,
              repeatType: "reverse",
            }}
            className="w-full h-full"
          >
            <img
              src="https://i.imgur.com/dRrJnw5.png"
              alt="Projects Hero Background"
              className="w-full h-full object-cover object-center select-none"
            />
          </motion.div>
          
          {/* Custom Bottom-to-Middle Gradient: fading smoothly from the bottom to the middle */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
        </div>

        {/* Content Container */}
        <div className="site-container relative z-10 text-center sm:text-left">
          <div className="max-w-3xl">
            <motion.div 
              initial={{ opacity: 0, y: 15 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="bg-black/50 backdrop-blur-md p-6 sm:p-8 md:p-10 rounded-2xl border-0 shadow-2xl space-y-6"
            >
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-display font-black leading-tight tracking-tight text-white">
                A look at what I build
              </h1>
              
              <div className="space-y-4">
                <p className="text-base sm:text-lg text-white/95 leading-relaxed font-medium">
                  Explore websites, web applications, internal W3C tools, and Web3 projects built to solve real problems and turn ideas into something useful.
                </p>
                <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                  You’ll find client work, W3C Digital Network projects, and practical experiments across websites, digital tools, and blockchain.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="py-20 md:py-24 bg-black">
        <div className="site-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="text-center md:text-left">
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
                Featured Projects
              </h2>
            </div>

            {/* Premium Category Filter Pills */}
            <div className="flex flex-wrap justify-center md:justify-start gap-2">
              {filterOptions.map((opt) => {
                const isActive = selectedProjectCategory === opt.id;
                return (
                  <button
                    key={opt.id}
                    onClick={() => setSelectedProjectCategory(opt.id)}
                    className={`relative px-4 py-1.5 rounded-full text-xs font-mono font-medium tracking-wide transition-all duration-300 focus:outline-none ${
                      isActive 
                        ? "text-black font-bold" 
                        : "text-white/60 hover:text-white hover:bg-white/[0.04]"
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeProjectCategory"
                        className="absolute inset-0 bg-primary rounded-full"
                        transition={{ type: "spring", stiffness: 350, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div 
            layout 
            className="grid sm:grid-cols-2 gap-8 max-w-5xl mx-auto"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, idx) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 10 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.4 }}
                >
                  <GlassCard className="h-full flex flex-col overflow-hidden p-0 border border-white/[0.08] bg-[#0d0d0f] hover:border-white/[0.16] transition-all duration-300 group rounded-[1.5rem]">
                    {/* Project preview with discreet case-study status link */}
                    <div className="relative h-48 sm:h-56 overflow-hidden bg-zinc-950">
                      <img
                        src={project.previewImage}
                        alt={project.title}
                        className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent pointer-events-none" />
                      <Link
                        href={`/projects/${project.id}`}
                        aria-label={`Open the case study for ${project.title}`}
                        title={`Explore ${project.title} case study`}
                        className={`absolute bottom-3 right-3 z-10 text-[10px] font-mono uppercase border px-2.5 py-1 rounded-full font-bold shrink-0 transition-opacity duration-200 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-black ${project.statusColorClass}`}
                      >
                        {project.status}
                      </Link>
                    </div>

                    {/* Project details */}
                    <div className="p-6 flex-1 flex flex-col gap-5">
                      <div className="space-y-3">
                        <h3 className="font-display font-bold text-white text-xl sm:text-2xl tracking-tight">
                          {project.title}
                        </h3>
                        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed line-clamp-3">
                          {project.shortDescription}
                        </p>
                      </div>

                      <div className="mt-auto flex items-end justify-between gap-4">
                        <div className="flex flex-wrap gap-1.5 min-w-0">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className="text-[10px] sm:text-xs font-mono uppercase text-white/75 bg-white/[0.07] border border-white/[0.06] px-2.5 py-1 rounded-full"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <a
                            href="https://github.com/Web3Currency"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`View Web3Currency GitHub for ${project.title}`}
                            title="View Web3Currency on GitHub"
                            className="w-11 h-11 rounded-full bg-white/[0.07] hover:bg-white/[0.13] text-white/75 hover:text-white flex items-center justify-center transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                          >
                            <Github className="w-5 h-5" />
                          </a>
                          {project.externalLink && (
                            <a
                              href={project.externalLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Visit ${project.title}`}
                              title={`Visit ${project.title}`}
                              className="w-11 h-11 rounded-full bg-white/[0.07] hover:bg-white/[0.13] text-white/75 hover:text-white flex items-center justify-center transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                            >
                              <ArrowUpRight className="w-5 h-5" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>



      {/* Final Web Development CTA */}
      <section className="py-20 md:py-28 bg-black border-t border-white/[0.08]">
        <div className="site-container text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-yellow-400 leading-tight">
              Let's Build Something Useful Together
            </h2>
            <div className="space-y-2 max-w-xl mx-auto">
              <p className="text-white/80 text-sm sm:text-base">
                Ready to build a website for your business, brand, or next idea? Tell us what you have in mind and let's shape it into something useful.
              </p>
              <p className="text-muted-foreground text-sm sm:text-base">
                Start by sharing your project requirements.
              </p>
            </div>
          </div>
          <div className="pt-4 flex items-center justify-center">
            <Link
              href="/services?tab=web"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-yellow-400 text-black font-bold text-sm hover:bg-yellow-300 transition-all justify-center shadow-lg w-full sm:w-auto"
            >
              Start Your Web Project
              <ArrowRight className="w-4.5 h-4.5" />
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
