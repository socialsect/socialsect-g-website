/** Patterns matched against User-Agent (case-insensitive). */
const BOT_PATTERNS: RegExp[] = [
  /\b(bot|crawler|spider|scraper|scraping)\b/i,
  /\b(curl|wget|httpclient|libwww|go-http|python-requests|python-urllib|axios\/|node-fetch|java\/|okhttp)\b/i,
  /\b(headless|phantomjs|selenium|puppeteer|playwright|webdriver)\b/i,
  // Search engines
  /\b(googlebot|bingbot|slurp|duckduckbot|baiduspider|yandexbot|sogou|exabot|applebot|petalbot|semrushbot|ahrefsbot|mj12bot|dotbot|rogerbot|seznambot|screaming frog)\b/i,
  // AI / LLM crawlers
  /\b(gptbot|chatgpt-user|chatgpt|oai-searchbot|anthropic|claudebot|claude-web|claude-user|perplexitybot|perplexity|cohere-ai|bytespider|ccbot|google-extended|amazonbot|applebot-extended|diffbot|meta-externalagent|facebookbot|omgili|youbot|ai2bot|cohere|mistralai|ai-agent|aiagent)\b/i,
  // Social / preview / archivers
  /\b(facebookexternalhit|twitterbot|linkedinbot|telegrambot|discordbot|whatsapp|slackbot|embedly|pinterest|outbrain|quora link preview|archive\.org|ia_archiver|wayback)\b/i,
  // SEO / monitoring tools
  /\b(nutch|scoutjet|blexbot|megaindex|serpstat|majestic|rogerbot|sitebulb|netcraft|uptimerobot|pingdom|gtmetrix)\b/i,
];

export function isBlockedBot(userAgent: string | null): boolean {
  if (!userAgent || userAgent.trim().length === 0) {
    return true;
  }

  return BOT_PATTERNS.some((pattern) => pattern.test(userAgent));
}
