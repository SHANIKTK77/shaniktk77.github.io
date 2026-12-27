import { render, screen, within, act, fireEvent } from "@testing-library/react";
import App from "./App";
import * as data from "./data";
import { games, soloProject, featuredApps, moreApps, iosConversion, profile, experience, skills } from "./data";

const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

afterEach(() => {
  localStorage.clear();
  delete document.documentElement.dataset.theme;
});

test("renders the intro and every section", () => {
  render(<App />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/^Shadman Khan Khattak$/);
  profile.roles.forEach((role) => expect(screen.getByText(role)).toBeInTheDocument());
  [
    "About me",
    "Professional experience",
    "Games I've worked on",
    "Android to iOS Game Conversions",
    "Technical expertise",
    "Independent Development & Published Applications",
    "More published applications",
    "Achievements",
    "Get in touch",
  ].forEach((name) => {
    expect(screen.getByRole("heading", { level: 2, name })).toBeInTheDocument();
  });
});

test("every in-page link points at something that exist", () => {
  const { container } = render(<App />);
  container.querySelectorAll('a[href^="#"]').forEach((link) => {
    const id = link.getAttribute("href").slice(1);
    expect(container.querySelector(`#${id}`)).not.toBeNull();
  });
});

test("lists every company game, linked only while it's on Google Play", () => {
  render(<App />);
  const ledger = within(document.querySelector(".ledger__rows"));

  games.forEach((game) => {
    const name = new RegExp(`^${escape(game.title)}`);
    expect(ledger.getByRole("heading", { name })).toBeInTheDocument();
    if (game.playStore) {
      expect(ledger.getByRole("link", { name })).toHaveAttribute("href", game.playStore);
    } else {
      expect(ledger.queryByRole("link", { name })).toBeNull();
    }
  });
  expect(ledger.queryByText(soloProject.title)).toBeNull();
});

test("all ten SK_Tech apps link to their exact Google Play package", () => {
  render(<App />);
  const hrefs = (id) =>
    [...document.querySelectorAll(`#${id} li a[target="_blank"], #${id} article a[target="_blank"]`)].map((a) =>
      new URL(a.href).searchParams.get("id")
    );
  // Package ids are case-sensitive
  expect(hrefs("projects")).toEqual([
    "com.sktech.miniquest",
    "com.SK_Tech.Purrfect_Logic",
    "com.sk_tech.filemaster",
    "com.kidslearningworld.kids_learning_world",
    "com.sktech.expensemate",
  ]);
  expect(hrefs("more-apps")).toEqual([
    "com.sk_tech.smart_scanner",
    "com.sktech.smartcalc",
    "com.sktech.gallery.app",
    "com.sktech.recorderpro",
    "com.sk_tech.herdays",
  ]);
});

test("all ten iOS conversions link to their exact App Store id", () => {
  render(<App />);
  const cards = within(document.querySelector(".port__games"));
  const ids = iosConversion.games.map((game) => {
    const link = cards.getByRole("link", { name: new RegExp(`App Store.*${escape(game.title)}`) });
    expect(link).toHaveAttribute("href", game.appStore);
    return link.href.match(/\/id(\d+)$/)[1];
  });
  expect(ids).toEqual([
    "6444520977",
    "6476402868",
    "6670393024",
    "6754969501",
    "6755181219",
    "6758295111",
    "6764258648",
    "6791472815",
    "6791947020",
    "6800670952",
  ]);
});

test("no store listing is linked twice", () => {
  render(<App />);
  const urls = [...document.querySelectorAll('a[href*="play.google.com"], a[href*="apps.apple.com"]')].map((a) => a.href);
  expect(urls).toHaveLength(36);
  expect(new Set(urls).size).toBe(urls.length);
});

test("every SK_Tech app shows its tech", () => {
  render(<App />);
  const shown = [...document.querySelectorAll(".tech")].map((list) =>
    [...list.children].map((li) => li.textContent)
  );
  expect(shown).toEqual([...featuredApps, ...moreApps].map((app) => app.tech));
  moreApps.forEach((app) => expect(app.tech).toEqual(["Flutter"]));
});

test("shows the headline numbers from the data", () => {
  render(<App />);
  const panel = document.querySelector("#achievements");
  ["325M+", "0.24%", "~5x", "5+"].forEach((value) =>
    expect(within(panel).getAllByText(value).length).toBeGreaterThan(0)
  );
  expect(within(panel).getByText(/ANR rate went from 0.45% to 0.24%/)).toBeInTheDocument();
  expect(within(panel).getByText(/Draw calls went from 450 to 90/)).toBeInTheDocument();
});

test("shows all experience and skills", () => {
  render(<App />);
  experience.forEach((job) => expect(screen.getByRole("heading", { name: job.role })).toBeInTheDocument());
  const spec = within(document.querySelector("#expertise"));
  skills.forEach((group) => {
    expect(spec.getByRole("button", { name: group.group })).toBeInTheDocument();
    group.items.forEach((item) => expect(spec.getByText(item)).toBeInTheDocument());
  });
});

test("the career timeline lists every role and the degree with their periods", () => {
  render(<App />);
  const profiler = document.querySelector(".profiler");
  experience.forEach((job) =>
    expect(within(profiler).getByText(new RegExp(`${escape(job.role)}.*${escape(job.period)}`))).toBeInTheDocument()
  );
  expect(within(profiler).getByText(/B.Sc. Computer Science/)).toBeInTheDocument();
  // Year-only periods show whole years, not a month count nobody gave
  expect([...profiler.querySelectorAll(".profiler__span")].map((el) => el.textContent)).toEqual([
    "4y",
    "1y",
    expect.stringMatching(/^\d+y\+$/),
  ]);
});

test("contact details link correctly and the resume downloads", () => {
  render(<App />);
  screen
    .getAllByRole("link", { name: profile.email })
    .forEach((link) => expect(link).toHaveAttribute("href", `mailto:${profile.email}`));
  expect(screen.getByRole("link", { name: profile.phone })).toHaveAttribute("href", "tel:+923119029334");
  screen
    .getAllByRole("link", { name: /resume/i })
    .forEach((link) => expect(link).toHaveAttribute("download", "Shadman-Khan-Khattak-Resume.pdf"));
  expect(screen.getByRole("link", { name: "Privacy policy" })).toHaveAttribute("href", "/privacy-policy");
  expect(screen.getByRole("link", { name: "Terms of service" })).toHaveAttribute("href", "/terms-of-service");
});

test("every piece of text in data.js is on the page", () => {
  render(<App />);
  const page = document.body.textContent;
  // Shown some other way: links are checked above, the rest are drawn or parsed
  const skip = new Set(["image", "icon", "shots", "tint", "playStore", "appStore", "github", "linkedin", "timeZone", "unit", "name"]);
  const missing = [];
  const walk = (value, key) => {
    if (skip.has(key)) return;
    if (Array.isArray(value)) value.forEach((v) => walk(v, key));
    else if (value && typeof value === "object") Object.entries(value).forEach(([k, v]) => walk(v, k));
    else if (typeof value === "string") {
      const text = key === "badge" ? value.replace(" downloads", "") : value;
      if (!page.includes(text)) missing.push(text);
    }
  };
  const { developerPage, ...content } = data;
  walk(content);
  expect(missing).toEqual([]);
  expect(document.querySelector(`a[href="${developerPage}"]`)).not.toBeNull();
});

test("picking a game puts it on the hero's console", () => {
  render(<App />);
  const picker = within(screen.getByRole("list", { name: "Game on the console" }));
  const rider = picker.getByRole("button", { name: /Rider 3D/ });
  expect(rider).toHaveAttribute("aria-pressed", "false");
  fireEvent.click(rider);
  expect(rider).toHaveAttribute("aria-pressed", "true");
  // jsdom has no WebGL, so this is the flat fallback
  expect(document.querySelector(".scene img").getAttribute("src")).toBe(games.find((g) => g.title === "Rider 3D").image);
});

test("mobile menu opens, closes on Escape and returns focus", () => {
  render(<App />);
  const toggle = screen.getByRole("button", { name: /menu/i });
  expect(toggle).toHaveAttribute("aria-expanded", "false");

  fireEvent.click(toggle);
  expect(toggle).toHaveAttribute("aria-expanded", "true");
  expect(document.body).toHaveClass("is-locked");

  fireEvent.keyDown(document, { key: "Escape" });
  expect(toggle).toHaveAttribute("aria-expanded", "false");
  expect(document.body).not.toHaveClass("is-locked");
  expect(toggle).toHaveFocus();
});

test("Tab stays inside the open menu, and picking a link focuses that section", () => {
  render(<App />);
  const toggle = screen.getByRole("button", { name: /menu/i });
  fireEvent.click(toggle);

  const menu = screen.getByRole("navigation", { name: "Sections menu" });
  const links = within(menu).getAllByRole("link");
  links[links.length - 1].focus();
  fireEvent.keyDown(document, { key: "Tab" });
  expect(toggle).toHaveFocus();
  fireEvent.keyDown(document, { key: "Tab", shiftKey: true });
  expect(links[links.length - 1]).toHaveFocus();

  fireEvent.click(within(menu).getByRole("link", { name: /experience/i }));
  expect(document.getElementById("experience")).toHaveFocus();
});

test("theme switch flips the theme and remembers it", () => {
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "Switch to light theme" }));
  expect(document.documentElement.dataset.theme).toBe("light");
  expect(localStorage.getItem("theme")).toBe("light");
  expect(screen.getByRole("button", { name: "Switch to dark theme" })).toBeInTheDocument();
});

test("copy button copies the email address", async () => {
  const writeText = jest.fn().mockResolvedValue();
  Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true });

  render(<App />);
  await act(async () => {
    fireEvent.click(screen.getByRole("button", { name: /copy address/i }));
  });
  expect(writeText).toHaveBeenCalledWith(profile.email);
  expect(screen.getByRole("button", { name: /copied/i })).toBeInTheDocument();

  delete navigator.clipboard;
});
