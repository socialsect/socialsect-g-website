import { MetadataRoute } from "next";

const AI_AND_CRAWLER_AGENTS = [
  "*",
  "Googlebot",
  "Bingbot",
  "Slurp",
  "DuckDuckBot",
  "Baiduspider",
  "YandexBot",
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  "Google-Extended",
  "CCBot",
  "anthropic-ai",
  "ClaudeBot",
  "Claude-Web",
  "PerplexityBot",
  "Amazonbot",
  "Applebot",
  "Applebot-Extended",
  "Bytespider",
  "cohere-ai",
  "Diffbot",
  "FacebookBot",
  "Meta-ExternalAgent",
  "Omgilibot",
  "YouBot",
  "AI2Bot",
  "MistralAI-User",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: AI_AND_CRAWLER_AGENTS.map((userAgent) => ({
      userAgent,
      disallow: "/",
    })),
  };
}
