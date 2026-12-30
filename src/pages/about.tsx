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

      {/* About visual hero */}
      <section className="relative min-h-[360px] md:min-h-[500px] overflow-hidden bg-black border-b border-white/[0.08] flex items-center justify-center">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute inset-0 opacity-[0.16] [background-image:linear-gradient(rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:64px_64px]" />
          <div className="absolute w-[min(80vw,720px)] aspect-square rounded-full border border-primary/20 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute w-[min(62vw,560px)] aspect-square rounded-full border border-white/10 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute w-[min(42vw,380px)] aspect-square rounded-full border border-primary/25 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute w-[min(34vw,300px)] aspect-square rounded-full bg-primary/20 blur-[100px] left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />
          <motion.div
            initial={{ rotate: -18, scale: 0.92, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            transition={{ duration: 1.4, ease: "easeOut" }}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(32vw,280px)] aspect-square"
          >
            <div className="absolute inset-0 rounded-[32%] border border-primary/50 rotate-45 shadow-[0_0_80px_rgba(139,92,246,0.16)]" />
            <div className="absolute inset-[18%] rounded-full border border-white/20" />
            <div className="absolute inset-[34%] rounded-full bg-gradient-to-br from-primary/70 via-violet-500/25 to-transparent blur-[1px]" />
            <div className="absolute w-3 h-3 rounded-full bg-white shadow-[0_0_24px_rgba(255,255,255,0.9)] top-[8%] left-1/2" />
            <div className="absolute w-2.5 h-2.5 rounded-full bg-primary shadow-[0_0_22px_rgba(139,92,246,0.9)] bottom-[12%] right-[10%]" />
          </motion.div>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.38)_72%,#000_100%)]" />
        </div>
        <div className="site-container relative z-10 py-20 md:py-28">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-3xl mx-auto text-center"
          >
            <span className="text-xs uppercase tracking-[0.24em] font-mono font-semibold text-primary">
              W3C Digital Network
            </span>
            <h1 className="mt-5 text-4xl sm:text-6xl lg:text-7xl font-display font-bold leading-[1.05] tracking-tight text-white">
              Ideas, connected.
            </h1>
            <p className="mt-5 text-sm sm:text-base text-white/55 tracking-[0.12em] uppercase">
              Technology · Creativity · Community
            </p>
          </motion.div>
        </div>
      </section>

      {/* Founder introduction */}
      <section className="py-16 md:py-24 bg-zinc-950 border-b border-white/[0.08]">
        <div className="site-container">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="grid lg:grid-cols-[0.9fr_1.1fr] gap-8 lg:gap-14 items-center max-w-6xl mx-auto"
          >
            <div className="relative overflow-hidden rounded-3xl min-h-[420px] sm:min-h-[520px] bg-black border border-white/10">
              <img
                src="https://i.imgur.com/cGKA8AC.png"
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover object-[center_25%] scale-110 blur-2xl opacity-55"
              />
              <motion.img
                src="https://i.imgur.com/cGKA8AC.png"
                alt="JA₭Ξ, founder of W3C Digital Network"
                initial={{ opacity: 0, scale: 1.025 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="absolute inset-0 w-full h-full object-contain object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/10" />
              <span className="absolute bottom-5 left-6 text-xs uppercase tracking-[0.22em] font-mono text-white/75">
                The person behind the network
              </span>
            </div>
            <div className="py-3 lg:py-8">
              <span className="text-xs uppercase tracking-[0.2em] font-mono font-semibold text-primary block mb-5">
                Meet the Founder
              </span>
              <h2 className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold leading-[1.05] tracking-tight text-white">
                {branding.founderName}
              </h2>
              <p className="mt-3 text-sm font-mono tracking-[0.16em] text-primary/80">
                @{branding.founderUsername}
              </p>
              <div className="h-1 w-12 bg-primary my-7 rounded-full" />
              <p className="text-base sm:text-lg md:text-xl text-white/75 leading-relaxed max-w-2xl">
                {branding.founderBio}
              </p>
            </div>
          </motion.div>
        </div>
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
