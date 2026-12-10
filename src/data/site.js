// SPDX-License-Identifier: MIT
export const site = {
  "product": "direct",
  "name": "JustDirect",
  "tagline": "Local AI film studio",
  "headline": [
    "From a story",
    "to a finished cut."
  ],
  "description": "Plan shots, develop a consistent cast, generate clips with sound, and cut them into a film. Run the studio on your computer and edit any step by hand.",
  "hero": {
    "image": "screenshots/export.webp",
    "label": "JustDirect · Cut",
    "caption": "The Last Light example film",
    "alt": "The Last Light's exported preview above the shot timeline in JustDirect.",
    "width": 1320,
    "height": 835
  },
  "workflowTitle": "Build your film one shot at a time.",
  "workflowIntro": "Start with a story and a visual direction. Use Make the film to run the remaining steps, or make and review each shot yourself.",
  "steps": [
    {
      "title": "Plan the story",
      "body": "Break your story into shots. Define reusable cards for characters, locations, props, and looks."
    },
    {
      "title": "Make the shots",
      "body": "Generate first frames and animate them with dialogue, guides, or motion from a reference."
    },
    {
      "title": "Finish the cut",
      "body": "Arrange and trim clips, add transitions, music, and effects, and export one MP4."
    }
  ],
  "downloadNote": "JustDirect is free and open source. For local film generation, start with a GPU with 8 GB of VRAM and 32 GB of system memory. Plan for model downloads.",
  "platforms": [
    [
      "Windows",
      "64-bit installer"
    ],
    [
      "macOS",
      "Apple silicon"
    ],
    [
      "Linux",
      "AppImage"
    ]
  ]
};

const base = import.meta.env.BASE_URL.replace(/\/$/, "");
const repo = "https://github.com/delebash/just-direct";
const guide = (slug) => `${base}/docs/${slug}/`;

export const routes = {
  home: `${base}/`,
  features: `${base}/features/`,
  download: `${base}/#download`,
  docs: guide("getting-started"),
  changelog: guide("whats-new"),
  asset: (name) => `${base}/${name}`,
  repo,
  releases: `${repo}/releases/latest`,
  dev: `${repo}/blob/main/docs/dev/README.md`,
  guide,
};
