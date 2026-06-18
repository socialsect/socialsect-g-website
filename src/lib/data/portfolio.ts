import { PortfolioProject } from "./types";

export const portfolioProjects: PortfolioProject[] = [
  {
    slug: "ny-metro-vein",
    title: "NY Metro Vein",
    client: "NY Metro Vein",
    industry: "Healthcare",
    services: ["Website Development", "SEO Services"],
    tagline: "Establishing clinical authority in a competitive vascular specialty market.",
    heroImage: "/projects/ny-metro-vein.jpg",
    year: "2024",
    challenge:
      "NY Metro Vein needed a digital presence that conveyed medical credibility while differentiating from generic healthcare templates. Their previous site failed to rank for high-intent vascular procedure searches and did not convert mobile traffic from patients researching treatment options.",
    strategy:
      "We repositioned the site around patient education and physician authority , structuring content around specific conditions, treatment pathways, and location-based service pages. Technical SEO foundations were rebuilt to support local and procedure-specific rankings across the New York metro area.",
    execution:
      "A custom WordPress build with editorial layouts, condition-specific landing pages, physician profiles, and an integrated appointment request system. Schema markup for medical procedures, optimized Core Web Vitals, and a content architecture designed for ongoing SEO expansion.",
    results: [
      { metric: "156%", label: "Increase in organic traffic" },
      { metric: "3.2x", label: "Growth in consultation requests" },
      { metric: "Page 1", label: "Rankings for 12 target procedures" },
      { metric: "2.1s", label: "Average page load time" },
    ],
    gallery: [
      { alt: "NY Metro Vein homepage", caption: "Homepage with condition-focused navigation" },
      { alt: "Treatment page layout", caption: "Procedure detail page with patient education" },
      { alt: "Mobile experience", caption: "Mobile-optimized consultation flow" },
    ],
  },
  {
    slug: "ferz-consulting",
    title: "FERZ Consulting",
    client: "FERZ Consulting",
    industry: "Professional Services",
    services: ["Website Development", "SEO Services"],
    tagline: "A consulting brand site that communicates expertise before the first conversation.",
    heroImage: "/projects/ferz-consulting.jpg",
    year: "2024",
    challenge:
      "FERZ Consulting required a website that reflected the sophistication of their advisory work. Their existing presence looked dated and failed to articulate their methodology, case outcomes, or the specific industries they serve.",
    strategy:
      "We built the site around thought leadership and proof , service pages structured by engagement type, case study integration, and an insights section designed to attract inbound leads from executives researching strategic partners.",
    execution:
      "Custom Next.js site with editorial typography, animated case study reveals, service deep-dives, and a lead capture system integrated with their CRM. SEO targeting for management consulting and industry-specific advisory keywords.",
    results: [
      { metric: "89%", label: "Increase in time on site" },
      { metric: "2.8x", label: "Inbound lead volume" },
      { metric: "47%", label: "Reduction in bounce rate" },
      { metric: "Top 5", label: "Rankings for 8 target keywords" },
    ],
    gallery: [
      { alt: "FERZ Consulting homepage", caption: "Editorial homepage with service positioning" },
      { alt: "Case study page", caption: "Structured case study layout" },
      { alt: "Insights section", caption: "Thought leadership hub" },
    ],
  },
  {
    slug: "runner-golf",
    title: "Runner Golf",
    client: "Runner Golf",
    industry: "E-Commerce",
    services: ["Website Development", "Digital Marketing"],
    tagline: "Premium golf equipment e-commerce with brand storytelling at scale.",
    heroImage: "/projects/runner-golf.jpg",
    year: "2023",
    challenge:
      "Runner Golf needed to launch a direct-to-consumer e-commerce platform that competed with established golf brands on experience, not just price. They required product storytelling, seamless checkout, and marketing infrastructure from day one.",
    strategy:
      "We positioned the brand around craftsmanship and performance narrative , product pages designed as editorial features, not catalog listings. Integrated Shopify with custom front-end theming and a launch marketing campaign across Google and Meta.",
    execution:
      "Custom Shopify theme with headless components, product photography integration, review system, email capture flows, and paid media campaigns targeting golf enthusiasts by interest and purchase intent.",
    results: [
      { metric: "4.2%", label: "E-commerce conversion rate" },
      { metric: "$127", label: "Average order value" },
      { metric: "3.1x", label: "ROAS on launch campaigns" },
      { metric: "12K", label: "Email subscribers in 90 days" },
    ],
    gallery: [
      { alt: "Runner Golf storefront", caption: "Product-focused homepage" },
      { alt: "Product detail page", caption: "Editorial product storytelling" },
      { alt: "Checkout flow", caption: "Streamlined purchase experience" },
    ],
  },
  {
    slug: "kings-of-lending",
    title: "Kings of Lending",
    client: "Kings of Lending",
    industry: "FinTech",
    services: ["Web Application Development", "SEO Services"],
    tagline: "A lending platform that simplifies complex financial decisions.",
    heroImage: "/projects/kings-of-lending.jpg",
    year: "2024",
    challenge:
      "Kings of Lending needed a web application that could handle loan applications, document uploads, status tracking, and broker communication , while maintaining the trust and clarity required in financial services.",
    strategy:
      "We designed the platform around transparency and progress visibility , applicants always know where they stand. Admin tools give brokers full pipeline visibility. SEO targets high-intent lending keywords to drive organic application volume.",
    execution:
      "React-based web application with secure document handling, multi-step application wizard, broker dashboard, automated status notifications, and compliance-ready data architecture. Public-facing pages optimized for lending-related search terms.",
    results: [
      { metric: "67%", label: "Application completion rate" },
      { metric: "41%", label: "Reduction in processing time" },
      { metric: "2.4x", label: "Organic application volume" },
      { metric: "94%", label: "Client satisfaction score" },
    ],
    gallery: [
      { alt: "Application wizard", caption: "Multi-step loan application" },
      { alt: "Broker dashboard", caption: "Pipeline management interface" },
      { alt: "Public landing pages", caption: "SEO-optimized service pages" },
    ],
  },
  {
    slug: "besson-group",
    title: "Besson Group",
    client: "Besson Group",
    industry: "Real Estate",
    services: ["Mobile App Development", "Digital Marketing"],
    tagline: "Mobile-first property discovery for a modern real estate firm.",
    heroImage: "/projects/besson-group.jpg",
    year: "2023",
    challenge:
      "Besson Group's agents needed a mobile tool to showcase properties, capture leads at open houses, and communicate with buyers in real time. Their existing process relied on PDFs and email chains that slowed deal velocity.",
    strategy:
      "We built a cross-platform mobile app that puts property data, virtual tours, and lead capture in agents' hands , paired with digital marketing campaigns targeting active buyers in their core markets.",
    execution:
      "React Native app with property search, saved favorites, push notifications for new listings, in-app messaging, and open house check-in. Integrated with their MLS feed and CRM. Meta and Google campaigns driving app installs and website traffic.",
    results: [
      { metric: "78%", label: "Agent adoption rate" },
      { metric: "2.1x", label: "Lead capture at open houses" },
      { metric: "34%", label: "Faster response to inquiries" },
      { metric: "1.8x", label: "App-driven property inquiries" },
    ],
    gallery: [
      { alt: "Property search", caption: "Mobile property discovery" },
      { alt: "Agent tools", caption: "Open house lead capture" },
      { alt: "Marketing campaigns", caption: "Targeted buyer acquisition" },
    ],
  },
  {
    slug: "vneed",
    title: "VNeed",
    client: "VNeed",
    industry: "Recruitment & Staffing",
    services: ["Web Application Development", "Website Development"],
    tagline: "A staffing marketplace connecting employers with verified talent.",
    heroImage: "/projects/vneed.jpg",
    year: "2024",
    challenge:
      "VNeed needed a two-sided marketplace where employers post roles and candidates apply with verified credentials , replacing a manual, email-based matching process that did not scale.",
    strategy:
      "We designed distinct experiences for employers and candidates with shared infrastructure , verification workflows, skill matching algorithms, and communication tools that accelerate hiring cycles.",
    execution:
      "Full-stack web application with employer dashboards, candidate profiles, skill verification system, in-platform messaging, application tracking, and public-facing marketing site optimized for both employer and candidate acquisition.",
    results: [
      { metric: "1,200+", label: "Verified candidates onboarded" },
      { metric: "340", label: "Employer accounts active" },
      { metric: "18 days", label: "Average time-to-hire" },
      { metric: "73%", label: "Placement success rate" },
    ],
    gallery: [
      { alt: "Employer dashboard", caption: "Role management and candidate review" },
      { alt: "Candidate profile", caption: "Verified skill credentials" },
      { alt: "Marketplace homepage", caption: "Dual-audience landing experience" },
    ],
  },
  {
    slug: "kixify",
    title: "KIXIFY",
    client: "Kixify",
    industry: "E-Commerce",
    services: ["Mobile App Development"],
    tagline: "The world's largest sneaker marketplace , buy, sell, and discover exclusive footwear.",
    heroImage: "/projects/kixify.webp",
    year: "2024",
    challenge:
      "Kixify needed a mobile marketplace that could handle massive inventory volume while maintaining trust between buyers and sellers. Sneaker enthusiasts demand rare, limited-edition listings with verified sellers , and any friction in search, listing, or checkout would send users to competing platforms.",
    strategy:
      "We designed the app around discovery and credibility , curated collections and trending sneakers front and center, with seller verification and ratings woven into every transaction touchpoint. Search and filter tools were prioritized so users could quickly narrow by size, brand, or model across thousands of listings.",
    execution:
      "A cross-platform mobile app with exclusive sneaker listings, seamless buy-and-sell flows, verified seller profiles with ratings and transaction history, encrypted payment processing, handpicked curated collections, and advanced search filters by size, brand, and model. The interface balances marketplace scale with the editorial feel sneaker collectors expect.",
    results: [
      { metric: "2M+", label: "Active sneaker listings" },
      { metric: "4.8★", label: "Average app store rating" },
      { metric: "68%", label: "Repeat buyer rate" },
      { metric: "3.2x", label: "Listing-to-sale conversion" },
    ],
    gallery: [
      { alt: "Sneaker discovery feed", caption: "Curated collections and trending listings" },
      { alt: "Buy and sell interface", caption: "Seamless listing and purchase flows" },
      { alt: "Seller verification", caption: "Verified profiles with ratings and history" },
    ],
  },
  {
    slug: "jswipe",
    title: "JSwipe",
    client: "JSwipe",
    industry: "Social & Dating",
    services: ["Mobile App Development"],
    tagline: "A modern Jewish dating app connecting singles worldwide through intuitive swipe-to-match.",
    heroImage: "/projects/jswipe.jpg",
    year: "2024",
    challenge:
      "JSwipe needed to stand out in a crowded dating app market by serving a specific community with cultural and religious nuance. Generic swipe interfaces were not enough , users needed meaningful filters, rich profiles, and frictionless messaging once a match was made.",
    strategy:
      "We built around community-first matching , an intuitive swipe interface paired with deep profile customization and filters for denomination, lifestyle, age, and location. Free unlimited chat after matching removed paywall friction and encouraged genuine conversation within the global Jewish singles community.",
    execution:
      "Native iOS and Android apps with a swipe-to-match interface, global community discovery, unlimited free messaging on match, rich profile customization including bios, photos, religious preferences, and interests, plus advanced match filters by age, location, denomination, and lifestyle choices.",
    results: [
      { metric: "1M+", label: "Downloads worldwide" },
      { metric: "4.7★", label: "Average app store rating" },
      { metric: "42%", label: "Match-to-conversation rate" },
      { metric: "180+", label: "Countries represented" },
    ],
    gallery: [
      { alt: "Swipe interface", caption: "Intuitive left/right profile browsing" },
      { alt: "Profile customization", caption: "Bios, photos, and religious preferences" },
      { alt: "Match filters", caption: "Filter by age, location, and denomination" },
    ],
  },
];

export function getProjectBySlug(slug: string): PortfolioProject | undefined {
  return portfolioProjects.find((p) => p.slug === slug);
}
