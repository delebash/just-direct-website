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
    "image": "film-shots.webp",
    "label": "JustDirect · Shots",
    "caption": "The Last Ferry example project",
    "alt": "The Shots tab in The Last Ferry, with shot descriptions, framing, timing, and dialogue.",
    "width": 1140,
    "height": 906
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
  "featuresTitle": "Direct every part of the film.",
  "featuresIntro": "Work from story and reference images to moving shots, sound, and an editable cut.",
  "features": [
    {
      "slug": "planning",
      "nav": "Planning",
      "title": "Story, cards, and shots",
      "body": "Plan your story as an editable sequence and reuse the same visual references across shots.",
      "details": [
        "Describe the story and a visual look.",
        "Generate card images or add your own.",
        "Edit framing, camera movement, duration, dialogue, and shot order."
      ],
      "guide": "films",
      "link": "Read the films guide",
      "image": {
        "file": "film-cards.webp",
        "alt": "The film’s reusable character and place cards.",
        "caption": "Cards · Characters and locations",
        "width": 1140,
        "height": 906
      }
    },
    {
      "slug": "clips",
      "nav": "Clips and dialogue",
      "title": "First frames and moving shots",
      "body": "Generate frame options using the cards, choose a first frame, and use it to make a clip.",
      "details": [
        "Compare candidate first frames and pick one.",
        "Guide movement with drawn paths, a video, or a motion capture take.",
        "Connect JustVoice for reusable character voices and rendered dialogue."
      ],
      "guide": "films",
      "link": "Read the shots and dialogue guide"
    },
    {
      "slug": "cut",
      "nav": "Cut and export",
      "title": "Make the final cut",
      "body": "Review your clips in order, then trim and transition between them.",
      "details": [
        "Choose cuts, dissolves, or fades.",
        "Lay in music, songs, and sound effects.",
        "Export the finished film as an MP4."
      ],
      "guide": "films",
      "link": "Read the cut and export guide",
      "image": {
        "file": "film-cut.webp",
        "alt": "The Cut tab with a shot timeline, transitions, and audio controls.",
        "caption": "Cut · Sequence and export",
        "width": 1140,
        "height": 906
      }
    },
    {
      "slug": "motion",
      "nav": "Motion capture",
      "title": "Capture a performance",
      "body": "Turn a reference video into motion you can use in a JustDirect shot or export to an animation tool.",
      "details": [
        "Capture body, hand, and face movement.",
        "Export formats including FBX, BVH, GLB, and USD.",
        "Send live webcam tracking over VMC or OSC."
      ],
      "guide": "motion-capture",
      "link": "Read the motion capture guide"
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
