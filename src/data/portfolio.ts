export interface Project {
  id: string;
  title: string;
  category: string;
  shortDescription: string;
  /** Shared source for the project card preview and project-page social images. */
  previewImage: string;
  problem: string;
  role: string;
  tags: string[];
  status: "Active • Ongoing" | "Completed" | "Prototype • Active" | "In Development" | string;
  statusColorClass: string;
  colorClass: string;
  externalLink?: string;
  overview: string;
  challenge: string;
  approach: string;
  solution: string;
  lessonsLearned: string;
  relatedServices: { label: string; href: string }[];
  keyHighlights: string[];
  keyFeatures: string[];
  futureImprovements?: string[];
}

export const projects: Project[] = [
  {
    id: "w3c-pi-bookings",
    previewImage: "/images/projects/w3c-pi-bookings.jpg",
    title: "W3C Pi Bookings",
    category: "Internal Web3 Tool",
    shortDescription: "A Pi-native marketplace being developed to help clients find services, book providers, and pay with Pi.",
    problem: "Making it easier for clients to find digital services, connect with providers, and manage a booking in one place.",
    role: "Product Designer & Core Developer",
    tags: ["React", "TypeScript", "Database", "API", "Pi Network"],
    status: "In Development",
    statusColorClass: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    colorClass: "text-orange-400 bg-orange-400/10",
    externalLink: "https://app.web3currency.online",
    overview: "W3C Pi Bookings is a digital service marketplace in development. It brings service listings, provider profiles, bookings, Pi payment workflows, and communication between clients and providers into one place.",
    challenge: "Helping clients discover services and work with providers through a clear booking process, while supporting the steps that follow a booking.",
    approach: "Build a marketplace where clients can browse services and providers, make bookings, and follow progress as providers accept and deliver the work.",
    solution: "The project includes service discovery, provider profiles, booking and Pi payment workflows, messaging, delivery updates, reviews, and related settlement processes. Live payment readiness and production operation depend on deployment and configuration.",
    lessonsLearned: "A useful marketplace needs to make each step clear—from finding a service and booking it to communicating with the provider and confirming delivery.",
    keyHighlights: ["Service and provider discovery", "Booking and Pi payment workflows", "Provider delivery and client confirmation", "Client-provider messaging"],
    keyFeatures: ["Browse services and provider profiles", "Create and manage bookings", "Support Pi payment and booking reconciliation workflows", "Track delivery, request revisions, and review completed services"],
    relatedServices: [
      { label: "Website Design & Development", href: "/services?tab=web" },
      { label: "Digital Consulting & Strategy", href: "/services?tab=consulting" }
    ]
  },
  {
    id: "w3c-digital-network",
    previewImage: "/images/projects/w3c-digital-network.jpg",
    title: "W3C Digital Network",
    category: "Personal Brand Website",
    shortDescription: "The official digital workspace of W3C Digital Network. This project serves as the central platform for my services, community, and digital presence. It is continuously improved as I grow my skills, refine the brand, and expand what W3C offers.",
    problem: "To demonstrate operational capabilities and real-world skills transparently through a premium, high-performance web experience.",
    role: "Lead Architect, UI Designer & Core Developer",
    tags: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    status: "Active • Ongoing",
    statusColorClass: "bg-purple-500/10 text-purple-400 border-purple-500/20",
    colorClass: "text-purple-400 bg-purple-400/10",
    overview: "W3C Digital Network is my flagship product. Rather than just a personal website, it stands as a living testament to modern development standards, interactive components, and digital craftsmanship. It serves as the primary portal for digital strategy, Web3 tools, and OTC desk access.",
    challenge: "Traditional portfolios feel static, empty, and fail to showcase active progress or digital workflow maturity. The challenge was building an online presence that serves as a living demonstration of modern design standards, lightning-fast rendering, and active operational capacity.",
    approach: "Design the workspace using a high-density, eye-safe grid that represents both advisory services and technical builds under one unified brand. Prioritize flawless page transitions, responsive touch targets, and clean dark-mode typography.",
    solution: "A responsive website that brings W3C Digital Network’s brand, services, projects, and contact information together in one place. The site is actively maintained and updated as the network’s work and offerings evolve.",
    lessonsLearned: "A portfolio should describe what the live website actually offers. Keeping the project description aligned with implemented features is essential for accuracy and trust.",
    keyHighlights: [
      "W3C Digital Network brand and service presentation",
      "Project portfolio and case studies",
      "Responsive website layout",
      "Ongoing content and website updates"
    ],
    keyFeatures: [
      "Information about W3C Digital Network and its offerings",
      "Portfolio entries describing selected projects",
      "Navigation to relevant website sections and contact pathways",
      "Responsive layouts for mobile and desktop"
    ],
    relatedServices: [
      { label: "Website Design & Development", href: "/services?tab=web" },
      { label: "Digital Consulting & Strategy", href: "/services?tab=consulting" }
    ]
  },
  {
    id: "gold-marine-group",
    previewImage: "/images/projects/gold-marine-group.jpg",
    title: "Gold Marine Energy Service",
    category: "Corporate Website",
    shortDescription: "A corporate website project combining structured service pages, company information, career and contact sections, and a certificate-verification feature.",
    problem: "The project required a clear corporate web presence for a multi-service energy business, with structured information and supporting digital features for its training and certification activity.",
    role: "Website Design & Development",
    tags: ["React", "TypeScript", "Database", "API"],
    status: "Completed",
    statusColorClass: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    colorClass: "text-emerald-400 bg-emerald-400/10",
    externalLink: "https://goldmarinegroup.com",
    overview: "A corporate website build demonstrating how to organize a multi-service business online. The work brings service information, company and career content, contact routes, Academy resources, and certificate verification into a single web experience.",
    challenge: "Presenting several business service areas without making the website difficult to navigate, while also supporting training-related information and certificate checks.",
    approach: "Structure the site around the company’s service areas and key visitor needs, then add supporting pages and a certificate-verification flow for training credentials.",
    solution: "Delivered a corporate website with organized service information, company and policy pages, careers and contact routes, Academy content, and certificate verification. The project demonstrates the ability to build a business website that combines clear information architecture with a practical supporting workflow—not just a set of promotional pages.",
    lessonsLearned: "Corporate websites for service businesses need a clear structure for multiple service areas, with supporting tools integrated where they solve a real user need.",
    keyHighlights: [
      "Corporate website and service information architecture",
      "Multi-service business presentation",
      "Academy and supporting content sections",
      "Certificate-verification feature",
      "Careers, policies, and contact pages"
    ],
    keyFeatures: [
      "Organized pages for the company’s service areas",
      "Company, policy, careers, and contact sections",
      "Academy content and certificate-verification workflow",
      "Integrated supporting pages within one corporate website"
    ],
    relatedServices: [
      { label: "Website Design & Development", href: "/services?tab=web" },
      { label: "Digital Consulting & Strategy", href: "/services?tab=consulting" }
    ]
  },
  {
    id: "w3c-test-token-tracker",
    previewImage: "/images/projects/w3c-test-token-tracker.jpg",
    title: "Pi Token Explorer",
    category: "Web3 Data Application",
    shortDescription: "A Pi Testnet token explorer with searchable listings, market statistics, token-level data, and liquidity-pool information.",
    problem: "Pi Testnet token and liquidity information can be scattered across different sources, making it harder to discover projects and review their available market data.",
    role: "Product Designer & Core Developer",
    tags: ["Next.js", "React", "TypeScript", "Supabase", "Pi Network", "SWR"],
    status: "Prototype • Active",
    statusColorClass: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    colorClass: "text-blue-400 bg-blue-400/10",
    externalLink: "https://apppitokenexplor8194.pinet.com/",
    overview: "Pi Token Explorer is a mobile-first data application for exploring tokens and Pi-based liquidity on Pi Network Testnet. It brings token discovery, market statistics, token details, and pool information into one interface.",
    challenge: "Build a clear discovery experience over indexed Testnet data, while accounting for information that may be delayed, incomplete, or unavailable for individual tokens and pools.",
    approach: "Use a searchable, filterable, sortable, and paginated token registry, with dedicated token and pool data views. The frontend retrieves data through Next.js API routes backed by a Supabase explorer data layer, with client-side revalidation through SWR.",
    solution: "The application includes token listings and market overview statistics, token snapshots and metadata, liquidity-pool details and volume data, and supported Pi Browser authentication through the Pi SDK. It demonstrates the ability to build a Web3 data product that connects indexed network data, backend API routes, and a responsive discovery interface.",
    lessonsLearned: "A useful blockchain explorer depends on presenting indexed data clearly while communicating its limits—especially when coverage, freshness, or availability varies by asset or pool.",
    keyHighlights: [
      "Searchable, filterable, sortable, and paginated Pi Testnet token registry",
      "Token-level market and metadata views",
      "Liquidity-pool information and volume data",
      "Supabase-backed data layer exposed through Next.js API routes",
      "SWR client refresh and supported Pi Browser authentication"
    ],
    keyFeatures: [
      "Browse and refine the indexed Pi Testnet token registry",
      "Review token prices, liquidity, market changes, and ranking data where available",
      "View token snapshots, metadata, and supported supply, holder, trustline, or order-book fields",
      "Explore liquidity-pool information and volume data for supported periods",
      "Refresh client data and sign in through the Pi SDK when supported in Pi Browser"
    ],
    futureImprovements: [
      "Expand historical transaction indexing and persistent data coverage",
      "Add configurable alerts for notable token or liquidity activity"
    ],
    relatedServices: [
      { label: "Web3 Product Development", href: "/services?tab=web3" },
      { label: "Digital Consulting & Strategy", href: "/services?tab=consulting" }
    ]
  },
  {
    id: "demola-adetola",
    previewImage: "/images/projects/demola-adetola.jpg",
    title: "Demola Adetola & Co.",
    category: "Corporate Website",
    shortDescription: "A corporate real estate website presenting the firm's services and properties, with a connected enquiry form and content management tools.",
    problem: "The firm needed a professional online presence where prospective clients could explore its real estate services and property information, then make an enquiry directly.",
    role: "Website Design & Development",
    tags: ["React", "TypeScript", "Database", "Email Delivery"],
    status: "Completed",
    statusColorClass: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    colorClass: "text-emerald-400 bg-emerald-400/10",
    externalLink: "https://demolaadetola.ng",
    overview: "W3C Digital Network developed the corporate website for Demola Adetola & Co., Chartered Estate Surveyors and Valuers. The site presents the firm's services and property listings, with supporting content and administration tools.",
    challenge: "Presenting the firm's services and property information clearly while giving prospective clients a reliable way to submit enquiries.",
    approach: "Build a responsive corporate website with property discovery, service information, and connected enquiry and administration workflows.",
    solution: "The website includes property listings, company and service pages, insights content, an admin interface, and a contact form connected to a server-side endpoint that delivers enquiries through Resend. Email delivery depends on the deployment's Resend configuration.",
    lessonsLearned: "A business website needs more than a polished front end: enquiry handling and content administration are part of the working service.",
    keyHighlights: ["Corporate real estate website", "Property listings and discovery", "Connected contact form", "Administration and content tools"],
    keyFeatures: [
      "Explore property listings and the firm's professional services",
      "Submit enquiries through the connected contact form",
      "Manage website content and property media through the admin interface",
      "Responsive layouts for mobile and desktop"
    ],
    relatedServices: [
      { label: "Website Design & Development", href: "/services?tab=web" }
    ]
  }
];
