import { afterEach, describe, expect, it, vi } from "vitest";
import { resolveSiteUrl } from "@/config/site-url";

describe("resolveSiteUrl", () => {
  it("normalises the configured domain", () => {
    for (const value of [
      "https://kitebase.example.com",
      "https://kitebase.example.com/",
      " kitebase.example.com ",
    ])
      expect(resolveSiteUrl({ NEXT_PUBLIC_APP_URL: value }).url).toBe(
        "https://kitebase.example.com",
      );
    expect(resolveSiteUrl({ NEXT_PUBLIC_APP_URL: "localhost:4000" }).url).toBe(
      "http://localhost:4000",
    );
  });

  it("prefers NEXT_PUBLIC_APP_URL, then the Vercel production domain, then localhost", () => {
    expect(
      resolveSiteUrl({
        NEXT_PUBLIC_APP_URL: "https://kitebase.example.com",
        VERCEL_PROJECT_PRODUCTION_URL: "kitebase.vercel.app",
      }),
    ).toEqual({
      url: "https://kitebase.example.com",
      source: "NEXT_PUBLIC_APP_URL",
    });
    expect(
      resolveSiteUrl({ VERCEL_PROJECT_PRODUCTION_URL: "kitebase.vercel.app" }),
    ).toEqual({
      url: "https://kitebase.vercel.app",
      source: "VERCEL_PROJECT_PRODUCTION_URL",
    });
    expect(resolveSiteUrl({ NEXT_PUBLIC_APP_URL: "  " })).toEqual({
      url: "http://localhost:3000",
      source: "default",
    });
  });

  it("rejects values that are not public web URLs with an explicit message", () => {
    expect(() =>
      resolveSiteUrl({ NEXT_PUBLIC_APP_URL: "https://exa mple.com" }),
    ).toThrow(/NEXT_PUBLIC_APP_URL must be a public URL/);
    expect(() =>
      resolveSiteUrl({ NEXT_PUBLIC_APP_URL: "ftp://kitebase.example.com" }),
    ).toThrow(/must use http or https/);
  });
});

describe("site URL outputs", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
  });

  async function load(url: string) {
    vi.stubEnv("NEXT_PUBLIC_APP_URL", url);
    vi.resetModules();
    const [robots, sitemap, pricing, changelog] = await Promise.all([
      import("@/app/robots"),
      import("@/app/sitemap"),
      import("@/app/pricing/page"),
      import("@/app/changelog/page"),
    ]);
    return { robots, sitemap, pricing, changelog };
  }

  it("uses the configured domain in robots.txt and sitemap.xml", async () => {
    const { robots, sitemap } = await load("kitebase.example.com/");
    expect(robots.default().sitemap).toBe(
      "https://kitebase.example.com/sitemap.xml",
    );
    expect(sitemap.default().map((entry) => entry.url)).toEqual([
      "https://kitebase.example.com",
      "https://kitebase.example.com/pricing",
      "https://kitebase.example.com/changelog",
    ]);
  });

  it("gives each page its own social title and URL", async () => {
    const { pricing, changelog } = await load("https://kitebase.example.com");
    for (const [page, path, title] of [
      [pricing, "/pricing", "Pricing · Kitebase"],
      [changelog, "/changelog", "Changelog · Kitebase"],
    ] as const) {
      expect(page.metadata.alternates?.canonical).toBe(path);
      expect(page.metadata.openGraph).toMatchObject({
        url: path,
        title,
        siteName: "Kitebase",
        type: "website",
        images: [expect.objectContaining({ url: "/opengraph-image" })],
      });
      expect(page.metadata.twitter).toMatchObject({
        card: "summary_large_image",
        title,
        images: [expect.objectContaining({ url: "/twitter-image" })],
      });
    }
  });
});
