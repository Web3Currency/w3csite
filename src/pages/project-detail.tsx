import { useRoute, Link } from "wouter";
import { SEO } from "@/components/shared/seo";
import { branding } from "@/config/branding";
import { PageTransition } from "@/components/shared/page-transition";
import { GlassCard } from "@/components/shared/glass-card";
import { projects } from "@/data/portfolio";
import { contact } from "@/config/contact";
import { 
  ArrowLeft, 
  CheckCircle2, 
  Terminal, 
  ArrowRight,
  Cpu,
  Workflow,
  Sparkles,
  Layers,
  Check,
  Calendar,
  Lock,
  MessageCircle,
  Globe,
  DollarSign,
  AlertCircle,
  Search,
  Zap,
  TrendingUp
} from "lucide-react";
import { SiWhatsapp } from "react-icons/si";

export default function ProjectDetail() {
  const [match, params] = useRoute("/projects/:id");
  const projectId = params?.id;
  
  const project = projects.find(p => p.id === projectId);

  if (!project) {
    return (
      <PageTransition>
        <section className="py-32 bg-black min-h-screen flex flex-col items-center justify-center text-center px-6">
          <div className="max-w-md">
            <h1 className="text-4xl font-display font-bold text-white mb-4">Project Not Found</h1>
            <p className="text-muted-foreground mb-8">
              The project case study you are looking for does not exist or has been archived.
            </p>
            <Link href="/projects" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 border border-white/10 text-white font-semibold hover:bg-white/10 transition-colors">
              <ArrowLeft className="w-4 h-4" /> Back to Projects
            </Link>
          </div>
        </section>
      </PageTransition>
    );
  }

  // Navigation indexes
  const currentIndex = projects.findIndex(p => p.id === project.id);
  const prevProject = projects[currentIndex - 1] || projects[projects.length - 1];
  const nextProject = projects[currentIndex + 1] || projects[0];

  const projectSchema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "name": `${project.title} Case Study`,
    "headline": `${project.title} Website and Digital Project Case Study`,
    "description": project.shortDescription,
    "image": "https://web3currency.online/opengraph.jpeg",
    "url": `https://web3currency.online/projects/${project.id}`,
    "creator": {
      "@type": "Person",
      "name": branding.founderName
    },
    "provider": {
      "@type": "Organization",
      "name": branding.businessName,
      "url": "https://web3currency.online/"
    },
    "about": {
      "@type": "Thing",
      "name": project.title
    },
    "keywords": [...new Set([project.title, project.category, ...project.tags, "W3C Digital Network", "website development", "case study"])].join(", ")
  };

  return (
    <PageTransition>
      <SEO 
        title={`${project.title} Case Study | ${branding.businessName}`} 
        description={project.shortDescription}
        path={`/projects/${project.id}`}
        schema={projectSchema}
      />
      
      <section className="pt-32 pb-24 bg-black min-h-screen">
        <div className="site-container">
          
          {/* Back to Projects */}
          <Link href="/projects" className="group inline-flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors mb-12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>Back to Projects</span>
          </Link>

          {/* Title & Header Info */}
          <div className="grid lg:grid-cols-12 gap-12 items-start mb-16">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap gap-3">
                <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-primary bg-primary/10 border border-primary/20">
                  {project.category}
                </span>
                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${project.statusColorClass}`}>
                  {project.status}
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-black text-white tracking-tight leading-none">
                {project.title}
              </h1>
              <p className="text-lg sm:text-xl text-white/95 leading-relaxed font-medium">
                {project.shortDescription}
              </p>
              
              <div className="space-y-2 pt-2">
                <h4 className="text-[11px] font-mono uppercase tracking-widest text-primary font-bold">Core Highlights</h4>
                <div className="grid sm:grid-cols-2 gap-2">
                  {project.keyHighlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <span className="text-white/80 text-sm">{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Stats Panel */}
            <div className="lg:col-span-5 w-full">
              <GlassCard className="border-white/10 p-6 md:p-8 space-y-6">
                <div>
                  <h4 className="text-xs uppercase font-mono tracking-widest text-primary font-bold mb-1">My Role</h4>
                  <p className="text-white text-sm font-medium">{project.role}</p>
                </div>
                <div>
                  <h4 className="text-xs uppercase font-mono tracking-widest text-primary font-bold mb-1">Status</h4>
                  <p className="text-white text-sm font-medium flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary inline-block animate-pulse" />
                    {project.status}
                  </p>
                </div>
                {project.externalLink && (
                  <div className="pt-2">
                    <a 
                      href={project.externalLink} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="inline-flex items-center gap-2 text-xs font-bold text-white hover:text-primary transition-colors"
                    >
                      <span>Visit Live Platform</span>
                      <ArrowRight className="w-3.5 h-3.5 text-primary" />
                    </a>
                  </div>
                )}
              </GlassCard>
            </div>
          </div>

          {/* Project Overview */}
          <div className="max-w-3xl mb-24 space-y-6">
            <h2 className="text-xs uppercase font-mono tracking-widest text-primary font-bold">Project Overview</h2>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
              {project.overview}
            </p>
          </div>

          {/* Case Study Core Grid (Challenge, Solution) */}
          <div className="grid md:grid-cols-2 gap-8 mb-24">
            <GlassCard className="p-8 border-white/5 bg-white/[0.01] hover:border-primary/10 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center mb-6 text-red-400">
                <AlertCircle className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-display font-bold text-white mb-4">The Challenge</h3>
              <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                {project.challenge}
              </p>
            </GlassCard>

            <GlassCard className="p-8 border-white/5 bg-white/[0.01] hover:border-primary/10 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-6 text-emerald-400">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-display font-bold text-white mb-4">The Solution</h3>
              <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                {project.solution}
              </p>
            </GlassCard>
          </div>

          {/* Key Features & Technologies Used Sections */}
          <div className="grid md:grid-cols-12 gap-10 items-start mb-24 border-y border-white/[0.08] py-16">
            
            {/* Key Features */}
            <div className="md:col-span-7 space-y-6">
              <span className="text-[11px] font-mono text-primary font-bold uppercase tracking-wider block">Engineered Functions</span>
              <h3 className="text-2xl sm:text-3xl font-display font-bold text-white">Key Features</h3>
              <div className="space-y-4">
                {project.keyFeatures.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded bg-primary/10 border border-primary/20 flex items-center justify-center text-primary text-xs shrink-0 font-mono font-bold mt-0.5">
                      {idx + 1}
                    </span>
                    <p className="text-muted-foreground text-sm sm:text-base">{feature}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Technologies Used */}
            <div className="md:col-span-5 space-y-6">
              <span className="text-[11px] font-mono text-primary font-bold uppercase tracking-wider block">Toolkit Specifications</span>
              <h3 className="text-2xl sm:text-3xl font-display font-bold text-white">Technologies Used</h3>
              <div className="flex flex-wrap gap-2.5">
                {project.tags.map(tag => (
                  <span key={tag} className="px-4 py-2 rounded-lg bg-white/[0.02] border border-white/10 text-white font-mono text-xs font-semibold">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

          </div>

          {/* Future Improvements Section (Only for Active or In Development projects) */}
          {(project.status.includes("Active") || project.status.includes("Development") || project.status.includes("Prototype")) && project.futureImprovements && (
            <GlassCard className="p-8 md:p-10 border-primary/20 bg-primary/[0.02] mb-24 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
              <div className="relative z-10 space-y-6">
                <div className="flex items-center gap-2.5">
                  <Sparkles className="w-5 h-5 text-primary" />
                  <span className="text-xs uppercase font-mono tracking-widest text-primary font-bold">Future Improvements</span>
                </div>
                <h4 className="text-2xl sm:text-3xl font-display font-bold text-white">Roadmap & Iteration Plan</h4>
                <p className="text-muted-foreground text-sm sm:text-base max-w-3xl leading-relaxed">
                  As part of W3C Digital Network's commitment to continuous craftsmanship, the following developments are outlined for upcoming deployment loops:
                </p>
                <div className="grid sm:grid-cols-2 gap-4 pt-2">
                  {project.futureImprovements.map((imp, idx) => (
                    <div key={idx} className="p-4 rounded-xl border border-white/5 bg-black/40 flex items-start gap-3">
                      <Zap className="w-4 h-4 text-primary shrink-0 mt-1" />
                      <span className="text-white/80 text-sm leading-relaxed">{imp}</span>
                    </div>
                  ))}
                </div>
              </div>
            </GlassCard>
          )}

          {/* Lessons Learned */}
          <div className="p-8 border border-white/5 bg-white/[0.01] rounded-2xl mb-24">
            <h3 className="text-xs uppercase font-mono tracking-widest text-primary font-bold mb-4">Lessons & Insights</h3>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
              {project.lessonsLearned}
            </p>
          </div>

          {/* Previous / Next Project Navigation */}
          <div className="border-t border-white/10 pt-12 pb-24 flex flex-col sm:flex-row justify-between items-center gap-6">
            <Link href={`/projects/${prevProject.id}`} className="group w-full sm:w-auto p-4 rounded-xl border border-white/5 bg-white/[0.01] hover:bg-white/[0.03] transition-all flex items-center gap-4 text-left">
              <ArrowLeft className="w-5 h-5 text-white/40 group-hover:text-primary group-hover:-translate-x-1 transition-all shrink-0" />
              <div>
                <span className="text-[10px] font-mono text-white/30 block uppercase font-bold">Previous Case Study</span>
                <span className="text-white font-display font-semibold text-sm group-hover:text-primary transition-colors">{prevProject.title}</span>
              </div>
            </Link>

            <Link href={`/projects/${nextProject.id}`} className="group w-full sm:w-auto p-4 rounded-xl border border-white/5 bg-white/[0.01] hover:bg-white/[0.03] transition-all flex items-center justify-between gap-4 text-right">
              <div className="flex-1">
                <span className="text-[10px] font-mono text-white/30 block uppercase font-bold">Next Case Study</span>
                <span className="text-white font-display font-semibold text-sm group-hover:text-primary transition-colors">{nextProject.title}</span>
              </div>
              <ArrowRight className="w-5 h-5 text-white/40 group-hover:text-primary group-hover:translate-x-1 transition-all shrink-0" />
            </Link>
          </div>

          {/* Final Case Study CTA */}
          <div className="text-center max-w-2xl mx-auto pt-8 border-t border-white/10">
            <h3 className="text-3xl sm:text-4xl font-display font-black text-white mb-4">Interested in building something similar?</h3>
            <p className="text-muted-foreground mb-8 text-sm sm:text-base leading-relaxed">
              Let's speak plainly on WhatsApp about your requirements, project timelines, and practical strategies. No sales calls, just real-world builder answers.
            </p>
            <div className="flex justify-center">
              <a 
                href={contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="whatsapp-glow-hover inline-flex items-center gap-3 px-8 py-4 bg-[#25D366] text-black font-bold rounded-xl hover:bg-[#20c05a] transition-all shadow-lg text-sm"
              >
                <SiWhatsapp className="w-5.5 h-5.5" />
                Let's talk on WhatsApp
              </a>
            </div>
          </div>

        </div>
      </section>
    </PageTransition>
  );
}import { ArrowLeft, CheckCircle2, ArrowRight, Sparkles, AlertCircle, Zap } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { SiWhatsapp } from "react-icons/si";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

export default function ProjectDetail() {
  const [match, params] = useRoute("/projects/:id");
  const projectId = params?.id;
  
  const project = projects.find(p => p.id === projectId);

  if (!project) {
    return (
      <PageTransition>
        <section className="py-32 bg-black min-h-screen flex flex-col items-center justify-center text-center px-6">
          <div className="max-w-md">
            <h1 className="text-4xl font-display font-bold text-white mb-4">Project Not Found</h1>
            <p className="text-muted-foreground mb-8">
              The project case study you are looking for does not exist or has been archived.
            </p>
            <Link href="/projects" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 border border-white/10 text-white font-semibold hover:bg-white/10 transition-colors">
              <ArrowLeft className="w-4 h-4" /> Back to Projects
            </Link>
          </div>
        </section>
      </PageTransition>
    );
  }

  // Navigation indexes
  const currentIndex = projects.findIndex(p => p.id === project.id);
  const prevProject = projects[currentIndex - 1] || projects[projects.length - 1];
  const nextProject = projects[currentIndex + 1] || projects[0];

  const projectSchema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "name": `${project.title} Case Study`,
    "headline": `${project.title} Website and Digital Project Case Study`,
    "description": project.shortDescription,
    "image": "https://web3currency.online/opengraph.jpeg",
    "url": `https://web3currency.online/projects/${project.id}`,
    "creator": {
      "@type": "Person",
      "name": branding.founderName
    },
    "provider": {
      "@type": "Organization",
      "name": branding.businessName,
      "url": "https://web3currency.online/"
    },
    "about": {
      "@type": "Thing",
      "name": project.title
    },
    "keywords": [...new Set([project.title, project.category, ...project.tags, "W3C Digital Network", "website development", "case study"])].join(", ")
  };

  return (
    <PageTransition>
      <SEO 
        title={`${project.title} Case Study | ${branding.businessName}`} 
        description={project.shortDescription}
        path={`/projects/${project.id}`}
        schema={projectSchema}
      />
      
      <section className="pt-32 pb-24 bg-black min-h-screen">
        <div className="site-container">
          
          {/* Back to Projects */}
          <Link href="/projects" className="group inline-flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors mb-12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>Back to Projects</span>
          </Link>

          {/* Title & Header Info */}
          <div className="grid lg:grid-cols-12 gap-12 items-start mb-16">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap gap-3">
                <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-primary bg-primary/10 border border-primary/20">
                  {project.category}
                </span>
                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${project.statusColorClass}`}>
                  {project.status}
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-black text-white tracking-tight leading-none">
                {project.title}
              </h1>
              <p className="text-lg sm:text-xl text-white/95 leading-relaxed font-medium">
                {project.shortDescription}
              </p>
              
              <div className="space-y-2 pt-2">
                <h4 className="text-[11px] font-mono uppercase tracking-widest text-primary font-bold">Core Highlights</h4>
                <div className="grid sm:grid-cols-2 gap-2">
                  {project.keyHighlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <span className="text-white/80 text-sm">{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Stats Panel */}
            <div className="lg:col-span-5 w-full">
              <GlassCard className="border-white/10 p-6 md:p-8 space-y-6">
                <div>
                  <h4 className="text-xs uppercase font-mono tracking-widest text-primary font-bold mb-1">My Role</h4>
                  <p className="text-white text-sm font-medium">{project.role}</p>
                </div>
                <div>
                  <h4 className="text-xs uppercase font-mono tracking-widest text-primary font-bold mb-1">Status</h4>
                  <p className="text-white text-sm font-medium flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary inline-block animate-pulse" />
                    {project.status}
                  </p>
                </div>
                {project.externalLink && (
                  <div className="pt-2">
                    <a 
                      href={project.externalLink} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="inline-flex items-center gap-2 text-xs font-bold text-white hover:text-primary transition-colors"
                    >
                      <span>Visit Live Platform</span>
                      <ArrowRight className="w-3.5 h-3.5 text-primary" />
                    </a>
                  </div>
                )}
              </GlassCard>
            </div>
          </div>

          {/* Project Overview */}
          <div className="max-w-3xl mb-24 space-y-6">
            <h2 className="text-xs uppercase font-mono tracking-widest text-primary font-bold">Project Overview</h2>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
              {project.overview}
            </p>
          </div>

          {/* Case Study Core Grid (Challenge, Solution) */}
          <div className="grid md:grid-cols-2 gap-8 mb-24">
            <GlassCard className="p-8 border-white/5 bg-white/[0.01] hover:border-primary/10 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center mb-6 text-red-400">
                <AlertCircle className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-display font-bold text-white mb-4">The Challenge</h3>
              <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                {project.challenge}
              </p>
            </GlassCard>

            <GlassCard className="p-8 border-white/5 bg-white/[0.01] hover:border-primary/10 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-6 text-emerald-400">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-display font-bold text-white mb-4">The Solution</h3>
              <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                {project.solution}
              </p>
            </GlassCard>
          </div>

          {/* Key Features & Technologies Used Sections */}
          <div className="grid md:grid-cols-12 gap-10 items-start mb-24 border-y border-white/[0.08] py-16">
            
            {/* Key Features */}
            <div className="md:col-span-7 space-y-6">
              <span className="text-[11px] font-mono text-primary font-bold uppercase tracking-wider block">Engineered Functions</span>
              <h3 className="text-2xl sm:text-3xl font-display font-bold text-white">Key Features</h3>
              <div className="space-y-4">
                {project.keyFeatures.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded bg-primary/10 border border-primary/20 flex items-center justify-center text-primary text-xs shrink-0 font-mono font-bold mt-0.5">
                      {idx + 1}
                    </span>
                    <p className="text-muted-foreground text-sm sm:text-base">{feature}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Technologies Used */}
            <div className="md:col-span-5 space-y-6">
              <span className="text-[11px] font-mono text-primary font-bold uppercase tracking-wider block">Toolkit Specifications</span>
              <h3 className="text-2xl sm:text-3xl font-display font-bold text-white">Technologies Used</h3>
              <div className="flex flex-wrap gap-2.5">
                {project.tags.map(tag => (
                  <span key={tag} className="px-4 py-2 rounded-lg bg-white/[0.02] border border-white/10 text-white font-mono text-xs font-semibold">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

          </div>

          {/* Future Improvements Section (Only for Active or In Development projects) */}
          {(project.status.includes("Active") || project.status.includes("Development") || project.status.includes("Prototype")) && project.futureImprovements && (
            <GlassCard className="p-8 md:p-10 border-primary/20 bg-primary/[0.02] mb-24 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
              <div className="relative z-10 space-y-6">
                <div className="flex items-center gap-2.5">
                  <Sparkles className="w-5 h-5 text-primary" />
                  <span className="text-xs uppercase font-mono tracking-widest text-primary font-bold">Future Improvements</span>
                </div>
                <h4 className="text-2xl sm:text-3xl font-display font-bold text-white">Roadmap & Iteration Plan</h4>
                <p className="text-muted-foreground text-sm sm:text-base max-w-3xl leading-relaxed">
                  As part of W3C Digital Network's commitment to continuous craftsmanship, the following developments are outlined for upcoming deployment loops:
                </p>
                <div className="grid sm:grid-cols-2 gap-4 pt-2">
                  {project.futureImprovements.map((imp, idx) => (
                    <div key={idx} className="p-4 rounded-xl border border-white/5 bg-black/40 flex items-start gap-3">
                      <Zap className="w-4 h-4 text-primary shrink-0 mt-1" />
                      <span className="text-white/80 text-sm leading-relaxed">{imp}</span>
                    </div>
                  ))}
                </div>
              </div>
            </GlassCard>
          )}

          {/* Lessons Learned */}
          <div className="p-8 border border-white/5 bg-white/[0.01] rounded-2xl mb-24">
            <h3 className="text-xs uppercase font-mono tracking-widest text-primary font-bold mb-4">Lessons & Insights</h3>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
              {project.lessonsLearned}
            </p>
          </div>

          {/* Previous / Next Project Navigation */}
          <div className="border-t border-white/10 pt-12 pb-24 flex flex-col sm:flex-row justify-between items-center gap-6">
            <Link href={`/projects/${prevProject.id}`} className="group w-full sm:w-auto p-4 rounded-xl border border-white/5 bg-white/[0.01] hover:bg-white/[0.03] transition-all flex items-center gap-4 text-left">
              <ArrowLeft className="w-5 h-5 text-white/40 group-hover:text-primary group-hover:-translate-x-1 transition-all shrink-0" />
              <div>
                <span className="text-[10px] font-mono text-white/30 block uppercase font-bold">Previous Case Study</span>
                <span className="text-white font-display font-semibold text-sm group-hover:text-primary transition-colors">{prevProject.title}</span>
              </div>
            </Link>

            <Link href={`/projects/${nextProject.id}`} className="group w-full sm:w-auto p-4 rounded-xl border border-white/5 bg-white/[0.01] hover:bg-white/[0.03] transition-all flex items-center justify-between gap-4 text-right">
              <div className="flex-1">
                <span className="text-[10px] font-mono text-white/30 block uppercase font-bold">Next Case Study</span>
                <span className="text-white font-display font-semibold text-sm group-hover:text-primary transition-colors">{nextProject.title}</span>
              </div>
              <ArrowRight className="w-5 h-5 text-white/40 group-hover:text-primary group-hover:translate-x-1 transition-all shrink-0" />
            </Link>
          </div>

          {/* Final Case Study CTA */}
          <div className="text-center max-w-2xl mx-auto pt-8 border-t border-white/10">
            <h3 className="text-3xl sm:text-4xl font-display font-black text-white mb-4">Interested in building something similar?</h3>
            <p className="text-muted-foreground mb-8 text-sm sm:text-base leading-relaxed">
              Let's speak plainly on WhatsApp about your requirements, project timelines, and practical strategies. No sales calls, just real-world builder answers.
            </p>
            <div className="flex justify-center">
              <a 
                href={contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="whatsapp-glow-hover inline-flex items-center gap-3 px-8 py-4 bg-[#25D366] text-black font-bold rounded-xl hover:bg-[#20c05a] transition-all shadow-lg text-sm"
              >
                <SiWhatsapp className="w-5.5 h-5.5" />
                Let's talk on WhatsApp
              </a>
            </div>
          </div>

        </div>
      </section>
    </PageTransition>
  );
}
