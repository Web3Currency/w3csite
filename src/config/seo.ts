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
    description: "Practical digital services from JAKE: website design and development, digital solutions, crypto P2P through W3C DESK, and a Web3 community.",
    keywords: ["Web3", "Crypto P2P", "W3C DESK", "Website Design", "Web Development", "AI Tools", "Digital Solutions", "JAKE", "W3C"]
  },
  home: {
    title: "W3C Digital Network",
    description: "Practical digital services from JAKE, including website design and development, digital solutions, direct crypto P2P through W3C DESK, and a Web3 community."
  },
  about: {
    title: "About JAKE | W3C Digital Network",
    description: "The story, principles, and verified track record behind JAKE and W3C Digital Network."
  },
  services: {
    title: "Services | W3C Digital Network",
    description: "Explore W3C Digital Network services: practical digital solutions, website design and development, crypto P2P through W3C DESK, and a Web3 learning community."
  },
  projects: {
    title: "Projects & Outcomes | W3C Digital Network",
    description: "Explore a selection of verified digital solutions, web infrastructure, P2P operations, and community milestones built by JAKE."
  },
  community: {
    title: "Community Hub | W3C Digital Network",
    description: "Join JAKE's private WhatsApp network for Web3 education, networking, and digital skill building."
  },
  contact: {
    title: "Contact JAKE | W3C Digital Network",
    description: "Get in touch with JAKE for Digital Solutions, website development, W3C DESK, or community access."
  },
  cryptoP2P: {
    title: "W3C DESK, Crypto P2P | W3C Digital Network",
    description: "A direct peer-to-peer service for buying and selling supported crypto for Naira, coordinated directly on WhatsApp with JAKE. W3C DESK is not an exchange, broker, or investment platform."
  },
  webDev: {
    title: "Website Design & Development | W3C Digital Network",
    description: "Professional business websites, school websites, and custom web apps built cleanly and delivered fast by JAKE."
  },
  digitalConsulting: {
    title: "Digital Solutions | W3C Digital Network",
    description: "Practical Digital Solutions from JAKE for people, creators, and businesses. Clear help without unnecessary jargon."
  },
  communityService: {
    title: "W3C Community | W3C Digital Network",
    description: "A free, WhatsApp-based Web3 learning community founded by JAKE, built to make crypto and Web3 easy, safe, and educational."
  }
};
