import { SEO } from "@/components/shared/seo";
import { PageTransition } from "@/components/shared/page-transition";
import { ServiceCard } from "@/components/shared/service-card";
import { GlassCard, MotionGlassCard } from "@/components/shared/glass-card";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence, useReducedMotion } from "framer-motion";
import { Link, useLocation } from "wouter";
import { ArrowRight, ChevronRight, ChevronLeft, ChevronDown, Globe, Headset, Shield, ShieldCheck, Users, Wallet, Mail, MessageCircle, Terminal, Send, MessageSquare, HelpCircle, CheckCircle2, TrendingUp, Compass, BookOpen, Clock, ArrowLeftRight, Ribbon, BriefcaseBusiness } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { homepageContent } from "@/content/homepage";
import { branding } from "@/config/branding";
import { metrics } from "@/config/metrics";
import { projects } from "@/data/portfolio";

import { getServiceBrandColor } from "@/config/theme";
import { useLiveMetrics } from "@/hooks/useLiveMetrics";
import { faqs } from "@/content/faq";
import { FounderAvatar } from "@/components/shared/founder-avatar";

interface TheReviewsReview {
  id: string;
  rating: number;
  title?: string | null;
  body?: string | null;
  author?: string | null;
  createdAt?: string;
  verified?: boolean;
  url?: string;
}

const metricCardEntrances = [
  { opacity: 0, x: -110, y: -28, rotate: -5, scale: 0.9, filter: "blur(7px)" },
  { opacity: 0, x: 110, y: 28, rotate: 5, scale: 0.9, filter: "blur(7px)" },
  { opacity: 0, y: 110, rotate: 3, scale: 0.88, filter: "blur(7px)" },
  { opacity: 0, x: -95, y: 65, rotate: 4, scale: 0.9, filter: "blur(7px)" },
  { opacity: 0, x: 95, y: -65, rotate: -4, scale: 0.9, filter: "blur(7px)" },
  { opacity: 0, y: -110, rotate: -3, scale: 0.88, filter: "blur(7px)" },
];

export default function Home() {
  const { totalTrades, totalVolumeFormatted, avgMonthlyVolumeFormatted, lastTradeDate } = useLiveMetrics();
  const prefersReducedMotion = useReducedMotion();

  const testimonialsScrollRef = useRef<HTMLDivElement>(null);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [isTestimonialPaused, setIsTestimonialPaused] = useState(false);
  const [reviews, setReviews] = useState<TheReviewsReview[]>([]);
  const [reviewsLoading, setReviewsLoading] = useState(true);
  const [reviewsError, setReviewsError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch("https://thereviews.net/api/open/v1/businesses/web3currency.online/reviews?page=1")
      .then((response) => {
        if (!response.ok) throw new Error("Unable to load published reviews");
        return response.json();
      })
      .then((payload: { data?: TheReviewsReview[] }) => {
        if (!cancelled) setReviews(Array.isArray(payload.data) ? payload.data : []);
      })
      .catch(() => {
        if (!cancelled) setReviewsError(true);
      })
      .finally(() => {
        if (!cancelled) setReviewsLoading(false);
      });
    return () => { cancelled = true; };
  }, []);

  const getTestimonialStep = () => {
    const container = testimonialsScrollRef.current;
    const firstCard = container?.firstElementChild as HTMLElement | null;
    if (!container || !firstCard) return 0;
    const gap = Number.parseFloat(window.getComputedStyle(container).columnGap || "0") || 0;
    return firstCard.getBoundingClientRect().width + gap;
  };

  const handleTestimonialsScroll = () => {
    const container = testimonialsScrollRef.current;
    const step = getTestimonialStep();
    if (!container || !step || reviews.length < 2) return;
    const index = Math.round(container.scrollLeft / step);
    if (index >= reviews.length) {
      setActiveTestimonial(0);
      window.requestAnimationFrame(() => {
        container.scrollTo({ left: 0, behavior: "auto" });
      });
      return;
    }
    setActiveTestimonial(Math.max(0, index));
  };

  const moveTestimonials = (direction: "next" | "previous") => {
    const container = testimonialsScrollRef.current;
    const step = getTestimonialStep();
    if (!container || !step) return;
    const next = direction === "next" ? activeTestimonial + 1 : Math.max(0, activeTestimonial - 1);
    container.scrollTo({ left: next * step, behavior: "smooth" });
  };

  useEffect(() => {
    const container = testimonialsScrollRef.current;
    if (!container || reviews.length < 2 || isTestimonialPaused) return;
    const interval = window.setInterval(() => {
      const step = getTestimonialStep();
      if (!step) return;
      container.scrollTo({ left: (activeTestimonial + 1) * step, behavior: "smooth" });
    }, 4000);
    return () => window.clearInterval(interval);
  }, [activeTestimonial, isTestimonialPaused, reviews.length]);

  // Keep enough leading cards in the track for a seamless reset on wide screens.
  const carouselReviews = reviews.length > 1
    ? [...reviews, ...Array.from({ length: 3 }, (_, index) => reviews[index % reviews.length])]
    : reviews;
  const reviewsProfileUrl = "https://thereviews.net/review/web3currency.online";
  const { hero, features, trust, projectsTeaser, cta } = homepageContent;
  const [activeService, setActiveService] = useState(0);

  const scrollServices = (direction: "next" | "previous") => {
    setActiveService((prev) =>
      direction === "next"
        ? (prev + 1) % features.list.length
        : (prev - 1 + features.list.length) % features.list.length
    );
  };

  const handleServiceDragEnd = (_: any, info: any) => {
    const swipeThreshold = 50;
    if (info.offset.x > swipeThreshold) {
      scrollServices("previous");
    } else if (info.offset.x < -swipeThreshold) {
      scrollServices("next");
    }
  };
  const [, setLocation] = useLocation();

  const heroRef = useRef<HTMLElement>(null);
  const { scrollY } = useScroll();
  // Transform scroll position to vertical translation for parallax effect
  const yParallax = useTransform(scrollY, [0, 800], [0, 240]);

  const scrollPastHero = () => {
    heroRef.current?.nextElementSibling?.scrollIntoView({ behavior: "smooth" });
  };

  const [selectedCategory, setSelectedCategory] = useState("about");
  const [expandedFaq, setExpandedFaq] = useState<string | null>(null);

  const filteredFaqs = faqs.filter((faq) => faq.category === selectedCategory);

  const getFeatureIcon = (name: string) => {
    switch (name) {
      case "headphones": return <Headset className="w-6 h-6 text-white" />;
      case "wallet": return <Wallet className="w-6 h-6 text-white" />;
      case "terminal": return <Terminal className="w-6 h-6 text-white" />;
      case "briefcase": return <BriefcaseBusiness className="w-6 h-6 text-white" />;
      default: return <Users className="w-6 h-6 text-white" />;
    }
  };

  const getPillarIcon = (name: string) => {
    switch (name) {
      case "shield": return Shield;
      case "wallet": return Wallet;
      default: return Headset;
    }
  };

  // Featured projects on the homepage
  const featuredProjects = [
    projects.find(p => p.id === "w3c-pi-bookings"),
    projects.find(p => p.id === "demola-adetola")
  ].filter((p): p is typeof projects[0] => !!p);

  const schemaOrg = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://web3currency.online/#organization",
        "name": branding.businessName,
        "alternateName": "Web3 Currency",
        "url": "https://web3currency.online",
        "logo": "https://web3currency.online/opengraph.jpeg",
        "image": "https://web3currency.online/opengraph.jpeg",
        "description": branding.description,
        "identifier": {
          "@type": "PropertyValue",
          "propertyID": "CAC Registration Number",
          "value": "9579098"
        },
        "founder": {
          "@id": "https://web3currency.online/#founder"
        },
        "sameAs": [
          "https://x.com/Web3CurrencyNG",
          "https://t.me/Web3CurrencyNG",
          "https://github.com/Web3Currency"
        ],
        "address": {
          "@type": "PostalAddress",
          "addressCountry": "NG"
        },
        "email": "w3cdigitalnetwork@gmail.com",
        "telephone": "+2347032754611"
      },
      {
        "@type": "Person",
        "@id": "https://web3currency.online/#founder",
        "name": branding.founderName,
        "alternateName": branding.founderUsername,
        "description": branding.founderBio,
        "jobTitle": "Web Developer, Web3 Builder, and Digital Educator",
        "nationality": {
          "@type": "Country",
          "name": "Nigeria"
        },
        "url": "https://web3currency.online/about",
        "sameAs": branding.founderProfileUrls,
        "knowsAbout": [
          "Web development",
          "Web3",
          "Pi Network ecosystem applications",
          "Artificial intelligence workflows",
          "Decentralized technologies",
          "Digital education"
        ],
        "worksFor": {
          "@id": "https://web3currency.online/#organization"
        }
      }
    ]
  };

  return (
    <PageTransition>
      <SEO
        title="W3C Digital Network | Digital Solutions & Crypto P2P"
        description="W3C Digital Network, founded by JA₭Ξ (0xjake8), delivers practical web development, Pi Network ecosystem apps, AI digital solutions, and verified P2P crypto services via W3C DESK."
        path="/"
        schema={schemaOrg}
      />
      
      {/* Hero Section */}
      <section ref={heroRef} className="relative pt-24 md:pt-[120px] pb-20 md:pb-[100px] overflow-hidden min-h-[95vh] flex items-center bg-black">
        <div className="absolute inset-0 z-0 overflow-hidden">
          {/* Animated Parallax Background Video */}
          <motion.div 
            style={{ y: yParallax }} 
            className="absolute inset-x-0 -top-[15%] h-[135%] w-full"
          >
            <video
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              poster="/images/hero.png"
              className="w-full h-full object-cover opacity-40 scale-105 select-none pointer-events-none"
              aria-label="Abstract background video displaying market charts and activity data"
            >
              <source src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Chart-EVd3zqX4CxBIDarHPrWzR6LlyOLh1P.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </motion.div>

          {/* Dark Overlay Gradient to preserve readability with high typography contrast */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black z-[1]" aria-hidden="true" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-black/80 z-[1]" aria-hidden="true" />
          <div className="absolute inset-0 bg-grid-fade opacity-20 z-[2]" aria-hidden="true" />
        </div>
        
        <div className="site-container relative z-10 text-center">
          <div className="flex flex-col items-center">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="max-w-3xl flex flex-col items-center"
            >
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-bold mb-6 leading-[1.1] tracking-tight">
                <span className="text-gradient-hero">Practical Digital Solutions, </span>
                <span className="text-primary italic">Built Around Your Needs.</span>
              </h1>
              <p className="text-lg sm:text-xl text-white/90 drop-shadow-sm mb-10 leading-relaxed max-w-2xl">
                {hero.description}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center w-full sm:w-auto">
                <Link
                  href="/contact"
                  className="glow-primary-hover inline-flex items-center justify-center px-8 py-4 rounded-full bg-primary text-black font-bold text-lg active:scale-95 hover:bg-primary/95 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                >
                  {hero.primaryCta}
                </Link>
                <Link 
                  href="/services" 
                  className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-transparent border-0 text-white font-semibold text-lg transition-all hover:bg-white/5 hover:border-white/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                >
                  {hero.secondaryCta}
                </Link>
              </div>

              {/* Scroll Past Hero Button */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 0.5 }}
                className="mt-12 hidden md:block"
              >
                <button
                  onClick={scrollPastHero}
                  className="inline-flex flex-col items-center gap-2 text-white/40 hover:text-white transition-colors group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-full px-4 py-2"
                  aria-label="Scroll down to introduction section"
                >
                  <span className="text-xs font-mono tracking-widest uppercase font-bold">Discover More</span>
                  <ChevronDown className="w-5 h-5 animate-bounce text-primary" />
                </button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Grid (Four Pillars) */}
      <section className="py-20 md:py-24 bg-black relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute inset-0 bg-grid-fade opacity-35" />
          <div className="absolute -top-32 -left-24 w-[520px] h-[520px] rounded-full bg-primary/[0.07] blur-[130px]" />
          <div className="absolute -bottom-40 -right-24 w-[560px] h-[560px] rounded-full bg-cyan-400/[0.035] blur-[140px]" />
        </div>
        <div className="site-container relative z-10">
          <div className="max-w-2xl mx-auto mb-14 md:mb-16 text-center">
            <h2 className="text-3xl sm:text-4xl md:text-[2.5rem] font-display font-bold text-white mb-4 tracking-tight">{features.title}</h2>
          </div>
          
          <div className="relative">
            <div className="sm:hidden w-full">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ type: "spring", stiffness: 260, damping: 25 }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.4}
                  onDragEnd={handleServiceDragEnd}
                  className="cursor-grab active:cursor-grabbing touch-pan-y"
                >
                  <ServiceCard
                    title={features.list[activeService].title}
                    tagline={features.list[activeService].tagline}
                    description={features.list[activeService].description}
                    icon={getFeatureIcon(features.list[activeService].iconName)}
                    href={features.list[activeService].href}
                    accentColorClass={features.list[activeService].accentColorClass}
                    ctaText={features.list[activeService].ctaText}
                    delay={0}
                    iconStyle={features.list[activeService].iconStyle}
                    glassStyle={features.list[activeService].title === "Other Services"}
                    borderless
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="hidden sm:grid sm:grid-cols-2 gap-6">
              {features.list.map((feature) => (
                <ServiceCard
                  key={feature.title}
                  title={feature.title}
                  tagline={feature.tagline}
                  description={feature.description}
                  icon={getFeatureIcon(feature.iconName)}
                  href={feature.href}
                  accentColorClass={feature.accentColorClass}
                  ctaText={feature.ctaText}
                  delay={feature.delay}
                  iconStyle={feature.iconStyle}
                  glassStyle={feature.title === "Other Services"}
                  borderless
                />
              ))}
            </div>
          </div>

          <div className="flex sm:hidden items-center justify-center gap-3 mt-4" aria-label="Service card navigation">
            <button
              type="button"
              onClick={() => scrollServices("previous")}
              aria-label="Previous service"
              className="w-10 h-10 rounded-full border border-white/10 bg-white/[0.02] hover:bg-white/[0.08] hover:border-primary/40 text-white hover:text-primary flex items-center justify-center transition-all duration-300 shrink-0 shadow-lg group focus:outline-none focus:ring-1 focus:ring-primary/40"
            >
              <ChevronLeft className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" />
            </button>

            <div className="flex items-center justify-center gap-3">
              {features.list.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveService(idx)}
                  className="relative h-2.5 focus:outline-none focus:ring-1 focus:ring-primary/40 rounded-full transition-all duration-300"
                  style={{ width: activeService === idx ? "24px" : "10px" }}
                  aria-label={`Go to service ${idx + 1}`}
                >
                  <motion.div
                    className={`absolute inset-0 rounded-full ${activeService === idx ? "bg-primary" : "bg-white/20 hover:bg-white/40"}`}
                    layoutId="activeServiceDot"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => scrollServices("next")}
              aria-label="Next service"
              className="w-10 h-10 rounded-full border border-white/10 bg-white/[0.02] hover:bg-white/[0.08] hover:border-primary/40 text-white hover:text-primary flex items-center justify-center transition-all duration-300 shrink-0 shadow-lg group focus:outline-none focus:ring-1 focus:ring-primary/40"
            >
              <ChevronRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* By the Numbers */}
      <section className="py-20 md:py-28 bg-black border-b border-white/[0.08] relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute inset-0" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)", backgroundSize: "72px 72px", maskImage: "linear-gradient(to bottom, transparent, black 18%, black 82%, transparent)" }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[760px] h-[420px] rounded-full bg-primary/[0.055] blur-[140px]" />
        </div>
        <div className="site-container relative z-10">
          <motion.div className="text-center mb-16" initial={prefersReducedMotion ? false : { opacity: 0, y: 34 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.6 }} transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white tracking-tight">
              By the Numbers
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {[
              { label: "Total Transaction Volume", value: totalVolumeFormatted, icon: TrendingUp },
              { label: "Trades Completed", value: totalTrades.toString(), icon: ArrowLeftRight },
              { label: "Community Members", value: metrics.communitySize, icon: Users },
              { label: "Year Founded", value: metrics.activeSince, icon: Ribbon },
            ].map((sc, index) => {
              const Icon = sc.icon;
              return (
                <motion.div
                  key={sc.label}
                  initial={prefersReducedMotion ? false : metricCardEntrances[index]}
                  whileInView={{ opacity: 1, x: 0, y: 0, rotate: 0, scale: 1, filter: "blur(0px)" }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 1.05, delay: (["Total Transaction Volume", "Trades Completed", "Community Members", "Year Founded"].indexOf(sc.label) % 4) * 0.13, ease: [0.16, 1, 0.3, 1] }}
                >
                  <GlassCard className="relative h-full flex flex-col items-center justify-center text-center min-w-0 rounded-2xl bg-[#0A0A0A] border-0 p-8 backdrop-blur-none transition-all duration-300 hover:bg-[#0E0E0E] hover:border-white/[0.12]">
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mb-4">
                      <Icon className="w-5 h-5 md:w-6 md:h-6" />
                    </div>
                    <div className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-white leading-none">
                      {sc.value}
                    </div>
                    <span className="text-[10px] md:text-xs font-mono uppercase text-muted-foreground tracking-wider block mt-3">{sc.label}</span>
                    {sc.subValue && (
                      <div className="text-[10px] font-mono text-muted-foreground mt-1">{sc.subValue}</div>
                    )}
                  </GlassCard>
                </motion.div>
              );
            })}
          </div>


        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 bg-black relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.17) 1px, transparent 1px)", backgroundSize: "26px 26px", maskImage: "radial-gradient(ellipse at center, black 12%, transparent 78%)" }} />
          <div className="absolute -top-40 -right-24 w-[560px] h-[560px] rounded-full bg-primary/[0.055] blur-[145px]" />
          <div className="absolute -bottom-48 -left-24 w-[520px] h-[520px] rounded-full bg-blue-400/[0.035] blur-[145px]" />
        </div>
        <div className="site-container relative z-10">
          <motion.div className="text-center max-w-2xl mx-auto mb-12" initial={prefersReducedMotion ? false : { opacity: 0, y: 34 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.6 }} transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mb-4 tracking-tight">{projectsTeaser.title}</h2>
          </motion.div>
          
          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            {featuredProjects.map((project, i) => (
              <MotionGlassCard 
                key={project.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 48, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8, delay: i * 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="p-4 group rounded-2xl border-0 hover:border-0 transition-all duration-300 bg-white/[0.01]"
              >
                <div className="aspect-video rounded-2xl overflow-hidden mb-6 relative bg-zinc-950 border-0 flex flex-col justify-between">
                  {/* Browser Header */}
                  <div className="bg-zinc-900/80 px-4 py-2 border-b border-white/5 flex items-center justify-between shrink-0">
                    <div className="flex gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-red-500/60 inline-block" />
                      <span className="w-2 h-2 rounded-full bg-yellow-500/60 inline-block" />
                      <span className="w-2 h-2 rounded-full bg-green-500/60 inline-block" />
                    </div>
                    <div className="bg-black/40 border border-white/[0.04] rounded px-3 py-0.5 text-[9px] text-white/40 font-mono flex items-center gap-1">
                      <span className="text-primary">●</span>
                      <span>
                        {project.id === "w3c-digital-network" && "web3currency.online"}
                        {project.id === "gold-marine-group" && "goldmarinegroup.com"}
                        {project.id === "demola-adetola" && "demolaadetola.ng"}
                        {project.id === "w3c-test-token-tracker" && "tw3c-tracker.vercel.app"}
                        {project.id === "w3c-pi-bookings" && "app.web3currency.online"}
                        {project.id === "ceecar" && "t.me/ceecarbot"}
                      </span>
                    </div>
                    <div className="w-6 shrink-0" />
                  </div>

                  {/* Mockup Preview Area */}
                  <div className="relative flex-1 w-full h-full overflow-hidden">
                    <img 
                      src={project.previewImage} 
                      alt={project.title} 
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent pointer-events-none" />
                    
                  </div>
                </div>
                <div className="px-4 pb-4">
                  <h3 className="text-2xl font-display font-bold text-white mb-3 transition-colors">{project.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">
                    {project.shortDescription}
                  </p>
                </div>
              </MotionGlassCard>
            ))}
          </div>

          <div className="flex flex-col items-center justify-center mt-12 gap-3">
            <Link href="/projects" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border-0 bg-white/5 hover:bg-white/10 hover:border-0 hover:text-primary text-white text-sm font-semibold transition-all duration-300">
              {projectsTeaser.ctaText} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Live TheReviews testimonials */}
      <section className="py-20 md:py-24 bg-black relative overflow-hidden border-t border-white/[0.08]">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[780px] rounded-full border border-white/[0.045]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[590px] h-[590px] rounded-full border border-white/[0.04]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[390px] h-[390px] rounded-full border border-primary/[0.07]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(255,255,255,0.045),transparent_66%)]" />
          <div className="absolute -bottom-48 right-[8%] w-[500px] h-[500px] rounded-full bg-primary/[0.045] blur-[140px]" />
        </div>
        <div className="site-container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="text-4xl font-display font-bold text-white mb-4 tracking-tight">What People Say</h2>
            <p className="text-sm text-muted-foreground mb-5">Published customer reviews from TheReviews.</p>
            <div className="flex justify-center">
              <a
                href="https://thereviews.net/review/web3currency.online?utm_source=homepage-testimonials"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-lg transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                aria-label="Read W3C Digital Network customer reviews on TheReviews"
              >
                <img
                  src="https://thereviews.net/api/badge/web3currency.online.svg?theme=dark"
                  alt="W3C Digital Network customer rating on TheReviews"
                  height="44"
                  className="h-11 w-auto"
                  loading="lazy"
                />
              </a>
            </div>
          </motion.div>

          {reviewsLoading ? (
            <div className="text-center py-12 text-sm text-muted-foreground" role="status">Loading customer reviews…</div>
          ) : reviewsError ? (
            <div className="text-center py-12">
              <p className="text-sm text-muted-foreground mb-4">Reviews are temporarily unavailable.</p>
              <a href={reviewsProfileUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:text-white transition-colors">Read reviews directly on TheReviews</a>
            </div>
          ) : reviews.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-sm text-muted-foreground mb-4">No published reviews yet.</p>
              <a href={reviewsProfileUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:text-white transition-colors">Visit the W3C review page</a>
            </div>
          ) : (
            <>
              <div className="w-full">
                <div
                  ref={testimonialsScrollRef}
                  onScroll={handleTestimonialsScroll}
                  onMouseEnter={() => setIsTestimonialPaused(true)}
                  onMouseLeave={() => setIsTestimonialPaused(false)}
                  onMouseDown={() => setIsTestimonialPaused(true)}
                  onMouseUp={() => setIsTestimonialPaused(false)}
                  onTouchStart={() => setIsTestimonialPaused(true)}
                  onTouchEnd={() => setIsTestimonialPaused(false)}
                  onTouchCancel={() => setIsTestimonialPaused(false)}
                  className="flex w-full overflow-x-auto snap-x snap-mandatory gap-4 touch-pan-x scrollbar-hide"
                  style={{ scrollbarWidth: "none" }}
                >
                  {carouselReviews.map((review, idx) => {
                    const reviewText = review.body || "";
                    return (
                      <MotionGlassCard
                        key={`${review.id}-${idx}`}
                        className="p-7 md:p-8 border-0 bg-white/[0.025] flex flex-col justify-between min-w-0 shrink-0 basis-full md:basis-[calc(50%-0.5rem)] xl:basis-[calc(33.333%-0.667rem)] snap-start min-h-[260px]"
                      >
                        <div>
                          <div className="flex gap-0.5 mb-4 text-amber-400" aria-label={`${review.rating} out of 5 stars`}>
                            {Array.from({ length: Math.max(0, Math.min(5, review.rating || 0)) }).map((_, i) => (
                              <span key={i} className="text-sm font-bold">★</span>
                            ))}
                          </div>
                          <p className="text-white/80 text-sm leading-relaxed mb-6 italic">"{reviewText || "The customer left a rating."}"</p>
                        </div>
                        <div className="border-t border-white/[0.06] pt-4 flex items-center justify-between gap-3">
                          <div className="min-w-0">
                            <p className="text-sm font-bold text-white leading-none mb-1">{review.author || "Customer"}</p>
                          </div>
                          <a href={review.url || reviewsProfileUrl} target="_blank" rel="noopener noreferrer" className="shrink-0 inline-flex items-center text-[10px] font-mono font-medium text-primary hover:text-white transition-colors">
                            TheReviews ↗
                          </a>
                        </div>
                      </MotionGlassCard>
                    );
                  })}
                </div>
                {reviews.length > 1 && (
                  <div className="mt-6 flex items-center justify-center gap-4">
                    <button
                      type="button"
                      onClick={() => moveTestimonials("previous")}
                      className="hidden md:inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/70 transition-colors hover:border-primary/50 hover:bg-primary/10 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      aria-label="Previous customer review"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <div className="flex max-w-[70%] items-center justify-center gap-2 overflow-hidden" aria-label="Customer review navigation">
                      {reviews.map((_, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => {
                            const step = getTestimonialStep();
                            testimonialsScrollRef.current?.scrollTo({ left: idx * step, behavior: "smooth" });
                          }}
                          className={"h-2 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary " + (activeTestimonial === idx ? "w-6 bg-primary" : "w-2 bg-white/25 hover:bg-white/50")}
                          aria-label={`Go to customer review ${idx + 1}`}
                          aria-current={activeTestimonial === idx ? "true" : undefined}
                        />
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => moveTestimonials("next")}
                      className="hidden md:inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/70 transition-colors hover:border-primary/50 hover:bg-primary/10 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      aria-label="Next customer review"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </section>


      {/* Help Hub & FAQ Section */}
      <section id="homepage-faq-section" className="py-20 md:py-24 bg-black border-t border-white/[0.08] relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px]" />
          <div className="absolute -top-12 right-[5%] text-[26rem] leading-none font-display font-black text-white/[0.018] select-none">?</div>
          <div className="absolute bottom-8 left-[7%] text-[9rem] leading-none font-display font-black text-primary/[0.035] select-none">?</div>
          <div className="absolute inset-0 bg-grid-fade opacity-15" />
        </div>
        <div className="site-container relative z-10">
          <motion.div className="text-center max-w-3xl mx-auto mb-12 md:mb-14" initial={prefersReducedMotion ? false : { opacity: 0, y: 38 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.55 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white tracking-tight">
              How can I help you today?
            </h2>
          </motion.div>
          <div className="max-w-4xl mx-auto">
            <motion.div className="flex flex-wrap justify-center gap-2 mb-10" initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}>
              {[
                { id: "about", label: "About" },
                { id: "web-dev", label: "Web Design & Development" },
                { id: "consulting", label: "Digital Solutions" },
                { id: "p2p", label: "W3C DESK" },
                { id: "community", label: "Community" },
                { id: "communication", label: "Channels" },
                { id: "projects", label: "Projects" }
              ].map((cat) => {
                const isSelected = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    id={`help-cat-btn-${cat.id}`}
                    onClick={() => {
                      setSelectedCategory(cat.id);
                      setExpandedFaq(null);
                    }}
                    className={`text-xs font-mono px-3.5 py-1.5 rounded-full transition-all duration-300 border ${
                      isSelected
                        ? "bg-primary text-black font-bold border-primary"
                        : "bg-white/[0.02] text-white/60 hover:text-white border-white/10 hover:bg-white/[0.05]"
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </motion.div>
            <motion.div className="space-y-1" initial={prefersReducedMotion ? false : { opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.18 }} transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}>
              <AnimatePresence mode="popLayout">
                {filteredFaqs.length > 0 ? (
                  filteredFaqs.map((faq, index) => {
                    const isOpen = expandedFaq === faq.q;
                    return (
                      <motion.div
                        key={faq.q}
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.3 }}
                        className="border-b border-white/[0.08]"
                      >
                        <button
                          id={`faq-toggle-btn-${index}`}
                          onClick={() => setExpandedFaq(isOpen ? null : faq.q)}
                          className="w-full text-left py-5 flex items-start justify-between gap-4 focus:outline-none focus-visible:ring-1 focus-visible:ring-primary/30"
                        >
                          <div className="space-y-1">
                            <span className="text-[9px] font-mono uppercase tracking-widest text-primary font-bold">
                              {faq.category === "web-dev" ? "Web Design & Development" : faq.category === "p2p" ? "Crypto P2P" : faq.category === "consulting" ? "Digital Solutions" : faq.category === "about" ? "About" : faq.category === "community" ? "Community" : faq.category === "communication" ? "Channels" : faq.category === "projects" ? "Projects" : faq.category || "General"}
                            </span>
                            <h3 className="font-display font-bold text-white text-sm sm:text-base md:text-md pt-2">{faq.q}</h3>
                          </div>
                          <div className="mt-1 shrink-0">
                            <ChevronDown className={`w-4 h-4 text-white/50 transition-transform duration-300 ${isOpen ? "rotate-180 text-primary" : ""}`} />
                          </div>
                        </button>
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              id={`faq-answer-container-${index}`}
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.25, ease: "easeInOut" }}
                              className="overflow-hidden"
                            >
                              <div className="pb-5 text-xs sm:text-sm text-muted-foreground leading-relaxed space-y-4">
                                <p className="whitespace-pre-line">{faq.a}</p>
                                <div className="pt-2 flex flex-wrap justify-end gap-2 border-t border-white/[0.04]">
                                  {faq.action ? (
                                    faq.action.isExternal ? (
                                      <a id={`faq-action-${index}`} href={faq.action.url} target="_blank" rel="noopener noreferrer" className="inline-flex w-fit items-center gap-2 px-4 py-2 rounded-xl bg-primary text-black font-mono font-bold text-xs hover:bg-opacity-90 transition-all duration-300">
                                        {faq.action.label}<ArrowRight className="w-3.5 h-3.5 text-black" />
                                      </a>
                                    ) : (
                                      <Link id={`faq-action-${index}`} href={faq.action.url} className="inline-flex w-fit items-center gap-2 px-4 py-2 rounded-xl bg-primary text-black font-mono font-bold text-xs hover:bg-opacity-90 transition-all duration-300">
                                        {faq.action.label}<ArrowRight className="w-3.5 h-3.5 text-black" />
                                      </Link>
                                    )
                                  ) : null}
                                  {faq.secondaryAction ? (
                                    faq.secondaryAction.isExternal ? (
                                      <a id={`faq-secondary-action-${index}`} href={faq.secondaryAction.url} target="_blank" rel="noopener noreferrer" className="inline-flex w-fit items-center gap-2 px-4 py-2 rounded-xl border border-white/10 text-white font-mono font-bold text-xs hover:bg-white/[0.05] transition-all duration-300">
                                        {faq.secondaryAction.label}<ArrowRight className="w-3.5 h-3.5" />
                                      </a>
                                    ) : (
                                      <Link id={`faq-secondary-action-${index}`} href={faq.secondaryAction.url} className="inline-flex w-fit items-center gap-2 px-4 py-2 rounded-xl border border-white/10 text-white font-mono font-bold text-xs hover:bg-white/[0.05] transition-all duration-300">
                                        {faq.secondaryAction.label}<ArrowRight className="w-3.5 h-3.5" />
                                      </Link>
                                    )
                                  ) : null}
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    );
                  })
                ) : (
                  <motion.div key="no-results" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12">
                    <HelpCircle className="w-10 h-10 text-white/20 mx-auto mb-3" />
                    <h3 className="font-display font-bold text-white text-base">No questions found</h3>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Final Call-to-Action */}
      <section className="py-24 md:py-32 relative overflow-hidden bg-black">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute inset-0 bg-grid-fade opacity-20" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-primary/5 rounded-full blur-[140px]" />
          <div className="absolute -top-36 -right-24 w-[520px] h-[520px] rounded-full border border-white/[0.035]" />
          <div className="absolute -bottom-48 -left-24 w-[620px] h-[620px] rounded-full border border-primary/[0.045]" />
        </div>
        
        <div className="site-container relative z-10">
          <motion.div className="relative rounded-[2.5rem] border border-white/[0.08] bg-white/[0.015] backdrop-blur-md px-8 py-12 md:p-16 overflow-hidden" initial={prefersReducedMotion ? false : { opacity: 0, y: 52, scale: 0.975 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/[0.01] rounded-full blur-3xl pointer-events-none" />

            {/* Mobile Founder Consultation */}
            <div className="md:hidden text-center">
              <h2 className="text-3xl font-display font-bold text-white tracking-tight leading-[1.15]">
                {cta.title}
              </h2>
              <p className="mt-5 text-base text-muted-foreground leading-relaxed">
                {cta.description}
              </p>

              <div className="relative mt-8 pt-6 border-t border-white/[0.06] flex items-center justify-start gap-4 text-left">
                <FounderAvatar />
                <div className="min-w-0 flex-1 text-left">
                  <div className="font-display font-bold text-white text-base leading-tight">{branding.founderName}</div>
                  <div className="text-xs text-muted-foreground font-mono mt-1">{branding.businessName}</div>
                </div>
                <Link
                  href="/contact"
                  aria-label="Contact JA₭Ξ"
                  className="shrink-0 w-9 h-9 rounded-full border border-primary/30 bg-primary/10 text-primary flex items-center justify-center hover:bg-primary/20 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
                >
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Desktop / Tablet Founder Consultation */}
            <div className="hidden md:flex justify-center">
              {/* Left Column: Premium Pitch & Founder Info */}
              <div className="w-full max-w-3xl space-y-6 text-center">
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white tracking-tight leading-[1.15]">
                  {cta.title}
                </h2>
                
                <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                  {cta.description}
                </p>
                
                <div className="pt-6 border-t border-white/[0.06] flex items-center justify-start gap-4 text-left">
                  <FounderAvatar sizeClass="w-12 h-12" />
                  <div className="min-w-0 flex-1 text-left">
                    <div className="font-display font-bold text-white text-base leading-tight">{branding.founderName}</div>
                    <div className="text-xs text-muted-foreground font-mono mt-0.5">{branding.businessName}</div>
                  </div>
                  <Link
                    href="/contact"
                    aria-label="Contact JA₭Ξ"
                    className="shrink-0 w-9 h-9 rounded-full border border-primary/30 bg-primary/10 text-primary flex items-center justify-center hover:bg-primary/20 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
              
            </div>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
}
