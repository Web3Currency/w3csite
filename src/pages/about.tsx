import { SEO } from "@/components/shared/seo";
import { PageTransition } from "@/components/shared/page-transition";
import { GlassCard } from "@/components/shared/glass-card";
import { motion } from "framer-motion";
import { Link } from "wouter";
import {
  ArrowRight,
  Users,
  Puzzle,
  MessageCircle,
  Wallet,
  Bot,
  LayoutTemplate,
  Compass,
  Globe,
  Lightbulb,
} from "lucide-react";
import { branding } from "@/config/branding";

export default function About() {
  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": `Meet ${branding.founderName} | ${branding.businessName}`,
    "description": "Meet JA₭Ξ (0xjake8), founder of W3C Digital Network (RC: 9579098)—a Nigerian web developer, Web3 builder, and digital educator focused on accessible tech and transparent execution.",
    "url": "https://web3currency.online/about",
    "isPartOf": {
      "@type": "WebSite",
      "name": branding.businessName,
      "url": "https://web3currency.online"
    },
    "mainEntity": {
      "@id": "https://web3currency.online/#founder"
    }
  };

  const currentAreas = [
    {
      title: "Crypto P2P",
      body: "P2P cryptocurrency services through W3C DESK, with clear communication and transparent processes.",
      icon: Wallet,
    },
    {
      title: "Websites & Development",
      body: "Websites, landing pages and digital experiences for individuals, businesses and projects.",
      icon: LayoutTemplate,
    },
    {
      title: "Digital Solutions",
      body: "Practical support for digital needs, tools and challenges.",
      icon: Compass,
    },
    {
      title: "Web3 & AI",
      body: "Exploring emerging technology and finding useful ways to apply it.",
      icon: Bot,
    },
    {
      title: "Community & Education",
      body: "Spaces to learn, ask questions, exchange knowledge and connect with others.",
      icon: Users,
    },
    {
      title: "Digital Products",
      body: "Developing tools and applications with a clear purpose.",
      icon: Globe,
    },
  ];

  const principles = [
    {
      title: "People Before Sales",
      body: "Understand what someone needs before recommending a service. The right solution matters more than making a sale.",
      icon: Users,
    },
    {
      title: "Clear Communication",
      body: "Keep people informed, explain things plainly and make expectations clear from the beginning.",
      icon: MessageCircle,
    },
    {
      title: "Practicality Over Hype",
      body: "Focus on useful work and real outcomes rather than following trends for their own sake.",
      icon: Puzzle,
    },
    {
      title: "Keep Improving",
      body: "Stay curious, learn continuously and refine the way things are built and delivered.",
      icon: Lightbulb,
    },
  ];

  const sections = [
    {
      title: "A creative approach to technology.",
      paragraphs: [
        "My background in visual creativity shaped how I approach ideas, design and problem-solving. Over time, that interest expanded into technology, cryptocurrency, Web3 and artificial intelligence.",
        "Today, I bring those areas together through projects that solve problems, make digital services more accessible and create room for new opportunities."
      ],
      background: "bg-zinc-950",
    },
    {
      title: "Why I built W3C.",
      paragraphs: [
        "The digital world offers enormous opportunities, but finding reliable services, useful tools and clear guidance is not always straightforward.",
        "I created W3C Digital Network to bring different parts of that world into one connected ecosystem.",
        "W3C stands for Web3 Currency. The Digital Network reflects a broader vision that extends beyond cryptocurrency into digital services, technology, products and community."
      ],
      background: "bg-black",
    },
  ];

  return (
    <PageTransition>
      <SEO
        title="Meet JA₭Ξ | Founder of W3C Digital Network"
        description="Meet JA₭Ξ (0xjake8), founder of W3C Digital Network (RC: 9579098)—a Nigerian web developer, Web3 builder, and digital educator focused on accessible tech and transparent execution."
        path="/about"
        ogImage="https://i.imgur.com/cGKA8AC.png"
        schema={aboutSchema}
      />

      {/* Founder hero */}
      <section className="relative overflow-hidden bg-black border-b border-white/[0.08]">
        <div className="site-container relative z-10 py-14 sm:py-20 lg:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: "easeOut" }}
              className="max-w-2xl"
            >
              <p className="mb-5 text-xs font-mono font-semibold uppercase tracking-[0.24em] text-primary">
                Founder · W3C Digital Network
              </p>
              <h1 className="font-display text-5xl font-bold leading-[0.98] tracking-tight text-white sm:text-6xl lg:text-7xl xl:text-[5.5rem]">
                JA₭Ξ
              </h1>
              <p className="mt-3 text-sm font-mono tracking-[0.16em] text-white/45">
                @0xjake8
              </p>
              <h2 className="mt-9 max-w-xl font-display text-3xl font-semibold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[3.25rem]">
                Building where creativity meets{" "}
                <span className="text-[#F0A34A]">technology.</span>
              </h2>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg">
                I bring ideas to life through digital products, practical services and communities built around useful technology.
              </p>
              <div className="mt-8 flex items-center gap-3 text-xs font-mono uppercase tracking-[0.16em] text-white/40">
                <span className="h-px w-9 bg-[#F0A34A]" />
                Technology · Creativity · Community
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.9, ease: "easeOut", delay: 0.12 }}
              className="relative mx-auto w-full max-w-[520px] lg:mx-0 lg:justify-self-end"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-white/10 bg-zinc-900 shadow-[0_28px_90px_rgba(0,0,0,0.42)]">
                <img
                  src={branding.founderImage}
                  alt="JA₭Ξ, founder of W3C Digital Network"
                  className="h-full w-full object-cover object-top"
                  fetchPriority="high"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                  <span className="text-xs font-mono uppercase tracking-[0.18em] text-white/85">
                    The founder
                  </span>
                  <span className="text-xs font-mono text-white/60">
                    W3C · 01
                  </span>
                </div>
              </div>
              <div className="pointer-events-none absolute -bottom-5 -right-4 -z-0 h-28 w-28 rounded-full bg-primary/20 blur-3xl" />
            </motion.div>
          </div>
        </div>
        <div className="pointer-events-none absolute -left-40 top-10 h-80 w-80 rounded-full bg-primary/[0.08] blur-[110px]" />
      </section>

      {/* Background and vision */}
      {sections.map((section, index) => (
        <section key={section.title} className={`py-20 md:py-24 ${section.background} border-b border-white/[0.08]`}>
          <div className="site-container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="max-w-4xl mx-auto"
            >
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white tracking-tight mb-8">
                {section.title}
              </h2>
              <div className="space-y-5 text-base sm:text-lg text-white/80 leading-relaxed max-w-3xl">
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </motion.div>
          </div>
        </section>
      ))}

      {/* The work */}
      <section className="py-20 md:py-28 bg-zinc-950 border-b border-white/[0.08]">
        <div className="site-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mb-12"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white tracking-tight">
              Different disciplines. One direction.
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground mt-5 leading-relaxed">
              W3C brings together several areas of work, connected by a shared focus on useful digital experiences.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {currentAreas.map((area, idx) => {
              const Icon = area.icon;
              return (
                <motion.div
                  key={area.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: idx * 0.06 }}
                >
                  <GlassCard className="p-6 h-full border-0 hover:border-0 bg-white/[0.015] transition-all">
                    <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mb-5">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display font-bold text-white text-lg mb-2">{area.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{area.body}</p>
                  </GlassCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Approach and principles */}
      <section className="py-20 md:py-28 bg-black border-b border-white/[0.08]">
        <div className="site-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto mb-12"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white tracking-tight">
              Useful work. Clear communication. Trust.
            </h2>
            <p className="mt-7 text-base sm:text-lg text-white/80 leading-relaxed max-w-3xl">
              I believe good digital work should serve a real purpose. That means understanding the problem before recommending a solution, communicating clearly, being transparent about what is possible and treating every interaction with respect.
            </p>
            <p className="mt-5 text-base sm:text-lg text-white/80 leading-relaxed max-w-3xl">
              Whether it involves a digital project or a crypto transaction, trust should never be an afterthought.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-5">
            {principles.map((principle, idx) => {
              const Icon = principle.icon;
              return (
                <motion.div
                  key={principle.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: idx * 0.06 }}
                >
                  <GlassCard className="p-7 h-full border-0 hover:border-0 bg-white/[0.015] transition-all">
                    <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mb-5">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display font-bold text-white text-xl mb-3">{principle.title}</h3>
                    <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">{principle.body}</p>
                  </GlassCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Looking ahead */}
      <section className="py-20 md:py-24 bg-zinc-950 border-b border-white/[0.08]">
        <div className="site-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white tracking-tight mb-8">
              Building with purpose.
            </h2>
            <div className="space-y-5 text-base sm:text-lg text-white/80 leading-relaxed max-w-3xl">
              <p>
                W3C is an evolving network. The focus is on strengthening what already works, developing useful digital products, expanding services and building meaningful connections.
              </p>
              <p>
                The direction is growth, but not growth for its own sake. The priority is to build things that people can use, understand and trust.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-24 md:py-32 relative overflow-hidden bg-black">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-primary/5 rounded-full blur-[120px]" />
        </div>

        <div className="site-container relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold text-white mb-6 tracking-tight">
              Let's make something useful.
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
              If you have a project, need a digital solution, want to explore a partnership or simply have an idea worth discussing, I'm open to a conversation.
            </p>

            <div className="flex justify-center">
              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-primary text-black font-bold text-base sm:text-lg border-0 hover:border-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                Start a Conversation
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
}
