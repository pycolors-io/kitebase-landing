# Kitebase — Developer-tool Landing Page

**A free Next.js landing page template for API platforms and developer tools — by PyColors.**

Kitebase is a fictional event API used to demonstrate a complete, production-shaped
marketing site: a landing page, a pricing page with a plan comparison and a
changelog. Replace the copy and sample data with your own product.

Built with:

- Next.js 16 App Router (Server Components by default)
- TypeScript
- Tailwind CSS v4
- [PyColors UI](https://pycolors.io/ui) and PyColors Tokens
- `next-themes` for light and dark themes
- `lucide-react` icons

## Pages

| Route        | Content                                                                                       |
| ------------ | --------------------------------------------------------------------------------------------- |
| `/`          | Hero with product preview, how it works, features, SDK tabs, observability, pricing, FAQ, CTA |
| `/pricing`   | Monthly / yearly plans, full comparison table, FAQ                                            |
| `/changelog` | Dated release entries                                                                         |

## Signature style

The visual language follows the PyColors Signature style: graphite neutrals,
one violet accent, serif display headings, a fine grid surface, Fibonacci
geometry and full-width ink chapters. The hero is an ink band whose product
panel overlaps the next section.

Everything lives in `src/app/globals.css`:

- `.kb-ink` applies the dark graphite palette to a section, in both themes.
- `.kb-overlap` stops the ink band part-way through the hero panel.
- `.kb-grid-surface` paints the fading 2.5rem grid.
- `.kb-display`, `.kb-heading` and `.kb-mark` provide the editorial type.

The template uses system font stacks (sans, serif and mono), so it makes no
external font requests.

## Customize

- Copy, plans, FAQ and changelog entries: `src/data/*`.
- Site name, navigation and URLs: `src/config/site.ts`.
- Palette and radii: the token blocks at the top of `src/app/globals.css`.

Dashboard figures in `src/data/dashboard.ts` are illustrative sample data.

## Development

From the Kitebase directory, use Node 24 and the pnpm version in `package.json`:

```bash
pnpm install
pnpm dev
pnpm lint
pnpm types:check
pnpm test
pnpm build
```

Set `NEXT_PUBLIC_APP_URL` (see `.env.example`) to the deployed URL so metadata,
`robots.txt` and `sitemap.xml` use the right origin.

## Accessibility

- Skip link, landmark regions and one `h1` per page.
- SDK and billing-period switches use PyColors UI Tabs (arrow keys, Home, End).
- The FAQ uses native `details` / `summary` disclosures.
- Decorative geometry and icons are hidden from assistive technology.
- Motion is limited to a short entrance and disabled with reduced motion.

## Need more than a landing page?

PyColors Starter Pro adds authentication, billing, email and a product
dashboard: <https://pycolors.io/starters/pro>.

## License

MIT — see [LICENSE](./LICENSE).
