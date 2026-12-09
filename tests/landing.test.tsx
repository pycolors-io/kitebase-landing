import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ChangelogPage from "@/app/changelog/page";
import HomePage from "@/app/page";
import PricingPage from "@/app/pricing/page";
import { PricingPlans } from "@/components/sections/pricing-plans";
import { SiteFooter } from "@/components/layout/site-footer";
import { expectNoA11yViolations } from "./a11y";

describe("landing page", () => {
  it("renders one h1 and every home section", async () => {
    const { container } = render(<HomePage />);

    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    for (const name of [
      /trusted pipeline/i,
      /everything between your product/i,
      /one call/i,
      /see every delivery/i,
      /start free/i,
      /questions, answered/i,
      /ship the event/i,
    ]) {
      expect(
        screen.getByRole("heading", { level: 2, name }),
      ).toBeInTheDocument();
    }
    await expectNoA11yViolations(container);
  });

  it("switches SDK snippets from the keyboard", async () => {
    render(<HomePage />);
    const node = screen.getByRole("tab", { name: "Node.js" });

    act(() => node.focus());
    fireEvent.keyDown(node, { key: "ArrowRight" });

    const python = screen.getByRole("tab", { name: "Python" });
    await waitFor(() => expect(python).toHaveFocus());
    expect(python).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tabpanel", { name: "Python" })).toHaveTextContent(
      "from kitebase import Kitebase",
    );
  });
});

describe("pricing toggle", () => {
  const prices = () =>
    within(screen.getByRole("tabpanel"))
      .getAllByText(/^\$\d+$/)
      .map((node) => node.textContent);

  it("shows monthly prices by default and yearly prices after arrow navigation", async () => {
    render(<PricingPlans />);
    const monthly = screen.getByRole("tab", { name: "Monthly" });

    expect(monthly).toHaveAttribute("aria-selected", "true");
    expect(prices()).toEqual(["$0", "$29", "$199"]);

    act(() => monthly.focus());
    fireEvent.keyDown(monthly, { key: "ArrowRight" });

    const yearly = screen.getByRole("tab", { name: "Yearly" });
    await waitFor(() => expect(yearly).toHaveFocus());
    expect(yearly).toHaveAttribute("aria-selected", "true");
    expect(prices()).toEqual(["$0", "$24", "$166"]);
    expect(screen.getAllByText("per month, billed yearly")).toHaveLength(2);
  });

  it("renders an accessible comparison table", async () => {
    const { container } = render(<PricingPage />);
    const table = screen.getByRole("table", { name: "Plan comparison" });

    expect(
      within(table).getByRole("rowheader", { name: "SAML SSO" }),
    ).toBeInTheDocument();
    expect(within(table).getAllByText("Included").length).toBeGreaterThan(0);
    await expectNoA11yViolations(container);
  });
});

describe("changelog and footer", () => {
  it("lists dated releases", async () => {
    const { container } = render(<ChangelogPage />);

    const dates = container.querySelectorAll("time[datetime]");
    expect(dates.length).toBeGreaterThanOrEqual(3);
    expect(
      screen.getByRole("heading", { level: 2, name: "Schema drafts" }),
    ).toBeInTheDocument();
    await expectNoA11yViolations(container);
  });

  it("credits PyColors and links to Starter Pro", () => {
    render(<SiteFooter />);

    expect(
      screen.getByRole("link", { name: /see starter pro/i }),
    ).toHaveAttribute("href", "https://pycolors.io/starters/pro");
  });
});
