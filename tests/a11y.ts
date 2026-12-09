import { expect } from "vitest";
import { axe } from "vitest-axe";
import "vitest-axe/extend-expect";

// jsdom has no computed Tailwind styles, so contrast is checked in the browser.
const AXE_OPTIONS = {
  rules: { "color-contrast": { enabled: false } },
} as const;

export async function expectNoA11yViolations(container: Element) {
  const results = await axe(container, AXE_OPTIONS);
  expect(results).toHaveNoViolations();
}
