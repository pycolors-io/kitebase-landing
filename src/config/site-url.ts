const LOCAL_URL = "http://localhost:3000";

type SiteUrlEnv = {
  readonly NEXT_PUBLIC_APP_URL?: string;
  readonly VERCEL_PROJECT_PRODUCTION_URL?: string;
};

function withProtocol(value: string) {
  if (/^[a-z][a-z\d+.-]*:\/\//i.test(value)) return value;
  return /^(localhost|127\.0\.0\.1)(:|\/|$)/i.test(value)
    ? `http://${value}`
    : `https://${value}`;
}

function normalize(value: string, source: string) {
  let url: URL;
  try {
    url = new URL(withProtocol(value));
  } catch {
    throw new Error(
      `${source} must be a public URL such as https://kitebase.example.com (received "${value}").`,
    );
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") {
    throw new Error(`${source} must use http or https (received "${value}").`);
  }
  return `${url.origin}${url.pathname}`.replace(/\/+$/, "");
}

/**
 * The public origin used for canonical URLs, Open Graph, robots.txt and the
 * sitemap. Order: NEXT_PUBLIC_APP_URL, then the Vercel production domain, then
 * localhost for development.
 */
export function resolveSiteUrl(env: SiteUrlEnv): {
  url: string;
  source: "NEXT_PUBLIC_APP_URL" | "VERCEL_PROJECT_PRODUCTION_URL" | "default";
} {
  const configured = env.NEXT_PUBLIC_APP_URL?.trim();
  if (configured)
    return {
      url: normalize(configured, "NEXT_PUBLIC_APP_URL"),
      source: "NEXT_PUBLIC_APP_URL",
    };

  const vercel = env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercel)
    return {
      url: normalize(vercel, "VERCEL_PROJECT_PRODUCTION_URL"),
      source: "VERCEL_PROJECT_PRODUCTION_URL",
    };

  return { url: LOCAL_URL, source: "default" };
}
