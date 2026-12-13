// SPDX-License-Identifier: MIT
import { existsSync, readFileSync } from "node:fs";
import starlight from "@astrojs/starlight";
import { defineConfig } from "astro/config";

const base = "/just-direct-website";
const tocFile = new URL("./src/data/docs-toc.json", import.meta.url);
const toc = JSON.parse(readFileSync(tocFile, "utf8"));
const hasGuide = (slug) => existsSync(new URL(`./src/content/docs/docs/${slug}.md`, import.meta.url));
const groups = toc.map(({ group, section, items }) => ({
  label: group ?? section,
  items: items.filter(({ slug }) => hasGuide(slug)).map(({ slug }) => ({ slug: `docs/${slug}` })),
})).filter(({ items }) => items.length);
if (hasGuide("whats-new") && !toc.some(({ items }) => items.some(({ slug }) => slug === "whats-new"))) {
  groups.push({ label: "Releases", items: [{ slug: "docs/whats-new" }] });
}

export default defineConfig({
  site: "https://delebash.github.io",
  base: "/just-direct-website",
  redirects: { "/docs/": `${base}/docs/getting-started/` },
  integrations: [
    starlight({
      title: "JustDirect",
      description: "JustDirect user guide",
      logo: { src: "./src/assets/mark.png" },
      favicon: "/icon.png",
      social: [{ icon: "github", label: "GitHub", href: "https://github.com/delebash/just-direct" }],
      sidebar: [
        { label: "Overview", link: "/" },
        { label: "Features", link: "/features/" },
        ...groups,
      ],
      lastUpdated: false,
      credits: false,
    }),
  ],
  devToolbar: { enabled: false },
});
