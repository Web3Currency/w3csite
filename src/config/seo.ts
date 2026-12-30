export interface MetaConfig {
  title: string;
  description: string;
  keywords?: string[];
  ogImage?: string;
  canonicalUrl?: string;
}

export interface SEOConfig {
  default: MetaConfig;
  home: MetaConfig;
  about: MetaConfig;
  services: MetaConfig;
  projects: MetaConfig;
  community: MetaConfig;
  contact: MetaConfig;
  cryptoP2P: MetaConfig;
  webDev: MetaConfig;
  digitalConsulting: MetaConfig;
  communityService: MetaConfig;
}

export const seo: SEOConfig = {
  default: {
    title: "W3C Digital Network",
    description: "W3C Digital Network, founded by JA₭Ξ (0xjake8), delivers practical web development, Pi Network ecosystem apps, AI digital solutions, and verified P2P crypto services via W3C DESK.",
    keywords: ["Web3", "Crypto P2P", "W3C DESK", "Website Design", "Web Development", "AI Tools", "Digital Solutions", "JA₭Ξ", "W3C"]
  },
  home: {
    title: "W3C Digital Network",
    description: "W3C Digital Network, founded by JA₭Ξ (0xjake8), delivers practical web development, Pi Network ecosystem apps, AI digital solutions, and verified P2P crypto services via W3C DESK."
  },
  about: {
    title: "About JA₭Ξ | W3C Digital Network",
    description: "Meet JA₭Ξ (0xjake8), founder of W3C Digital Network (RC: 9579098)—a Nigerian web developer, Web3 builder, and digital educator focused on accessible tech and transparent execution."
  },
  services: {
    title: "Services | W3C Digital Network",
    description: "Explore W3C Digital Network services: practical digital solutions, website design and development, crypto P2P through W3C DESK, and a Web3 learning community."
  },
  projects: {
    title: "Projects & Outcomes | W3C Digital Network",
    description: "Explore a selection of verified digital solutions, web infrastructure, P2P operations, and community milestones built by JA₭Ξ."
  },
  community: {
    title: "Community Hub | W3C Digital Network",
    description: "Join JA₭Ξ's private WhatsApp network for Web3 education, networking, and digital skill building."
  },
  contact: {
    title: "Contact JA₭Ξ | W3C Digital Network",
    description: "Get in touch with JA₭Ξ for Digital Solutions, website development, W3C DESK, or community access."
  },
  cryptoP2P: {
    title: "W3C DESK, Crypto P2P | W3C Digital Network",
    description: "A direct peer-to-peer service for buying and selling supported crypto for Naira, coordinated directly on WhatsApp with JA₭Ξ. W3C DESK is not an exchange, broker, or investment platform."
  },
  webDev: {
    title: "Website Design & Development | W3C Digital Network",
    description: "Professional business websites, school websites, and custom web apps built cleanly and delivered fast by JA₭Ξ."
  },
  digitalConsulting: {
    title: "Digital Solutions | W3C Digital Network",
    description: "Practical Digital Solutions from JA₭Ξ for people, creators, and businesses. Clear help without unnecessary jargon."
  },
  communityService: {
    title: "W3C Community | W3C Digital Network",
    description: "A free, WhatsApp-based Web3 learning community founded by JA₭Ξ, built to make crypto and Web3 easy, safe, and educational."
  }
};
