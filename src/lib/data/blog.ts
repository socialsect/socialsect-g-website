import { BlogPost } from "./types";

export const blogCategories = [
  "Website Development",
  "SEO",
  "Digital Marketing",
  "Mobile Apps",
  "Web Apps",
  "Industry Insights",
];

export const blogPosts: BlogPost[] = [
  {
    slug: "why-website-speed-affects-conversions",
    title: "Why Website Speed Directly Affects Your Conversion Rate",
    excerpt: "A 1-second delay in page load time can reduce conversions by 7%. Here is what to measure and how to fix it.",
    category: "Website Development",
    date: "2025-05-12",
    readTime: "6 min",
    content: [
      "Page speed is not a technical vanity metric. It is a direct lever on revenue. Google's research shows that as page load time increases from 1 to 3 seconds, the probability of bounce increases by 32%. At 5 seconds, that probability jumps to 90%.",
      "For businesses investing in SEO and paid traffic, slow pages mean you are paying to send visitors to an experience that rejects them. The fix starts with measurement: Core Web Vitals , Largest Contentful Paint, First Input Delay, and Cumulative Layout Shift , give you a diagnostic baseline.",
      "Common culprits include unoptimized images, render-blocking JavaScript, excessive third-party scripts, and server response times. Addressing these systematically , not with band-aid caching alone , creates durable performance improvements.",
      "At SocialSect, performance optimization is built into our development process, not added as an afterthought. Every site we deliver targets sub-2.5-second load times on mobile.",
    ],
  },
  {
    slug: "seo-content-clusters-guide",
    title: "Building Content Clusters That Actually Rank",
    excerpt: "Topic clusters are not a buzzword , they are a structural approach to dominating search intent in your market.",
    category: "SEO",
    date: "2025-04-28",
    readTime: "8 min",
    content: [
      "Most businesses approach SEO page by page , one keyword, one article, one hope. Topic clusters invert this. You identify a pillar topic central to your business, create a comprehensive pillar page, then build supporting content that links back to it.",
      "This structure signals topical authority to search engines. Instead of ranking for one keyword, you rank for an entire category of related searches. A healthcare practice might build a pillar around 'varicose vein treatment' with supporting pages on causes, procedures, recovery, and insurance coverage.",
      "The key is intent mapping. Each supporting article should target a specific question your buyers ask during their research phase. Internal linking between cluster pages reinforces the relationship and distributes ranking authority.",
      "Clusters require planning before production. We map keyword opportunities, content gaps, and competitive positioning before writing a single word. The result is an SEO asset that compounds in value over months and years.",
    ],
  },
  {
    slug: "healthcare-digital-marketing-compliance",
    title: "Digital Marketing for Healthcare Without Compliance Risk",
    excerpt: "How to run effective patient acquisition campaigns while respecting HIPAA and medical advertising guidelines.",
    category: "Industry Insights",
    date: "2025-04-15",
    readTime: "7 min",
    content: [
      "Healthcare marketing operates under constraints that most industries do not face. HIPAA limits how patient information can be used in marketing. State medical boards regulate advertising claims. Google and Meta have specific policies for healthcare advertisers.",
      "The risk is not just regulatory , it is reputational. A healthcare organization that mishandles patient data in a marketing context loses trust that takes years to rebuild.",
      "Compliant healthcare marketing starts with infrastructure: secure form handling, proper consent mechanisms, and analytics configurations that do not expose protected health information. Campaign creative must avoid guarantees of outcomes and follow platform-specific healthcare advertising policies.",
      "Despite these constraints, effective patient acquisition is absolutely achievable. Educational content marketing, local SEO, and carefully structured paid campaigns can drive consultation volume while maintaining full compliance. The businesses that navigate this well gain a significant competitive advantage.",
    ],
  },
  {
    slug: "web-app-vs-website-decision",
    title: "When Your Business Needs a Web App, Not a Website",
    excerpt: "The distinction matters for budget, timeline, and long-term scalability. Here is how to decide.",
    category: "Web Apps",
    date: "2025-03-22",
    readTime: "5 min",
    content: [
      "A website presents information and captures leads. A web application performs functions , processing transactions, managing data, automating workflows. The distinction determines architecture, cost, and timeline.",
      "If your users need to log in, upload documents, track status, manage accounts, or interact with dynamic data, you likely need a web application. If your goal is to inform, persuade, and convert visitors into inquiries, a website is the right tool.",
      "Many businesses start with a website and evolve into a web application as operational complexity grows. Planning for this evolution , choosing a tech stack and architecture that supports future features , saves significant redevelopment cost.",
      "We help clients make this decision during discovery. The wrong choice wastes months and budget. The right choice creates a foundation that scales with the business.",
    ],
  },
  {
    slug: "mobile-app-roi-framework",
    title: "A Framework for Evaluating Mobile App ROI",
    excerpt: "Before investing in mobile development, answer these five questions about your users and business model.",
    category: "Mobile Apps",
    date: "2025-03-08",
    readTime: "6 min",
    content: [
      "Mobile apps are expensive to build and maintain. Before committing, businesses should evaluate whether mobile delivers unique value that responsive web cannot.",
      "The five questions: Do your users need offline access? Is push notification engagement critical to your model? Do native device features (camera, GPS, biometrics) enable core functionality? Will users interact daily or weekly? Does your competitive landscape already offer mobile apps that set buyer expectations?",
      "If most answers are yes, mobile development is justified. If users interact occasionally and a responsive website covers their needs, invest in web first and add mobile when usage data supports it.",
      "Cross-platform frameworks like React Native reduce cost when you need both iOS and Android, but they are not free , maintenance, app store compliance, and OS updates add ongoing overhead that websites do not have.",
    ],
  },
  {
    slug: "digital-marketing-attribution-guide",
    title: "Marketing Attribution That Actually Informs Decisions",
    excerpt: "Most businesses track clicks but not revenue. Here is how to connect marketing spend to closed deals.",
    category: "Digital Marketing",
    date: "2025-02-18",
    readTime: "7 min",
    content: [
      "Marketing attribution fails when tracking stops at the form submission. A lead is not a result , a closed deal is. Connecting marketing channels to revenue requires CRM integration, UTM discipline, and multi-touch attribution modeling.",
      "Start with the basics: every campaign URL tagged, every form submission captured with source data, every lead synced to your CRM with origin metadata. Without this foundation, attribution analysis is guesswork.",
      "Multi-touch models , linear, time-decay, position-based , distribute credit across touchpoints rather than assigning all value to the last click. For B2B with long sales cycles, this is essential. A prospect may encounter your brand through SEO, retargeting, and email before converting.",
      "The goal is not perfect attribution , it is directional clarity. Knowing that LinkedIn drives enterprise demos while Google captures mid-funnel researchers allows intelligent budget allocation. That is the difference between marketing as a cost center and marketing as a growth engine.",
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function getBlogPostsByCategory(category: string): BlogPost[] {
  return blogPosts.filter((p) => p.category === category);
}
