// SPDX-License-Identifier: MIT
export const walkthrough = {
  positioning: {
    heading: "Your film studio,",
    accent: "on your computer.",
    lede: "Take a story through planning, shots, sound, and a finished cut. Keep the creative choices in your hands at each stage.",
    note: "You can run Make the film for the next steps and return to any shot, card, or edit when you want to refine it.",
    pillars: [
      {
        label: "Local production",
        title: "Keep the film in your studio.",
        body: "Run the production engines on your computer and keep the scripts, reference images, shots, and edits together in the film project.",
      },
      {
        label: "Model choice",
        title: "Set up the tools for each shot.",
        body: "Choose which AI models handle planning, images, video, and sound. Connect JustVoice when you want reusable character voices for dialogue.",
      },
      {
        label: "Open source",
        title: "Work from a studio you can inspect.",
        body: "JustDirect is free and open source. Download it for your desktop or browse the code, and choose the engines and models for your projects.",
      },
    ],
  },
  intro: "Follow The Last Light, a three-shot lighthouse short, from the story and reference cards to rendered clips, sound, and the final cut.",
  width: 1320,
  height: 835,
  groups: [
    {
      id: "planning",
      rows: [
        {
          title: "Films", file: "screenshots/films.webp",
          heading: "Keep your projects together.",
          body: "Keep each film’s story, reference cards, shots, and edit together. Open a project from Films or start a new one in a wide, tall, or square format.",
          alt: "JustDirect Films with the sample short The Last Light in the project library.",
        },
        {
          title: "Story", file: "screenshots/story.webp",
          heading: "Give the film a premise and a look.",
          body: "Write the story and describe its visual direction. Plan the shots from that brief, or use Make the film to run the remaining steps, then review the results in each workspace.",
          alt: "The Last Light’s Story tab with the short’s premise, look, and output size.",
          guide: "films#story", link: "Write the story",
        },
        {
          title: "Cards", file: "film-cards.webp",
          heading: "Reuse your visual references.",
          body: "Keep the cast, locations, props, and visual references consistent across shots. Paint an image for a card or add an image you already have, then reuse the card anywhere it appears.",
          alt: "Cards for the film’s cast and lighthouse locations, illustrated with their reference images.",
          guide: "films#cards", link: "Build the film’s reference cards",
        },
        {
          title: "Character card", file: "screenshots/card-editor.webp",
          heading: "Give a character a look and a voice.",
          body: "Give a character a written description, a picture, and a voice. With JustVoice connected, you can make a reusable character voice from a description or clone it from a reference recording.",
          alt: "Ines’s character card with her portrait, character description, and voice controls.",
          guide: "films#voices", link: "Set up character voices",
        },
      ],
    },
    {
      id: "clips",
      rows: [
        {
          title: "Shots", file: "film-shots.webp",
          heading: "Review the film shot by shot.",
          body: "Review the shot list in order, with composition, camera movement, timing, dialogue, and the chosen frame. Reorder shots or edit any entry as the film takes shape.",
          alt: "Three shots in The Last Light with painted frames, shot descriptions, and dialogue.",
          guide: "films#shots", link: "Work in the Shots tab",
        },
        {
          title: "Shot editor", file: "screenshots/shot-editor.webp",
          heading: "Set the action, framing, and dialogue.",
          body: "Edit the action, camera direction, length, and dialogue for a shot. Attach the cards that belong in the frame and specify who speaks and how they deliver the line.",
          alt: "The second shot’s editor with framing, action, cast, and dialogue fields.",
        },
        {
          title: "First frames", file: "screenshots/frames.webp",
          heading: "Pick the image that starts the shot.",
          body: "Generate first-frame candidates from the cards and compare them before making a clip. A vision model can check the candidates against the shot; you can pick the frame yourself.",
          alt: "The first-frame chooser with the selected key handoff frame for shot two.",
          guide: "films#first-frames", link: "Choose a first frame",
        },
        {
          title: "Clips", file: "screenshots/clips.webp",
          heading: "Give the shot motion.",
          body: "Turn the first frame into motion. Use the shot’s dialogue, draw paths, or guide the movement with a video or motion capture take. Preview a clip and select the take for the film.",
          alt: "The clip editor showing render options and a clip for the lighthouse handoff.",
          guide: "films#clips", link: "Animate a shot",
        },
      ],
    },
    {
      id: "cut",
      rows: [
        {
          title: "Cut", file: "film-cut.webp",
          heading: "Trim, sequence, and score the film.",
          body: "Review the sequence, trim clips, and choose a cut, dissolve, or fade. Add music, songs with your lyrics, or sound effects, then adjust when each sound starts and how it fades.",
          alt: "Cut with three ordered shots, trim and transition controls, and the film’s audio.",
          guide: "films#cut", link: "Assemble the cut",
        },
        {
          title: "Export the film", file: "screenshots/export.webp",
          heading: "Review and save the finished cut.",
          body: "Join the clips and audio into an MP4. Watch the exported film in the app and save it when the cut is ready.",
          alt: "The finished lighthouse short in JustDirect’s exported film preview.",
          guide: "films#export-the-film", link: "Export an MP4",
        },
      ],
    },
    {
      id: "motion",
      rows: [
        {
          title: "Motion Capture", file: "screenshots/mocap.webp",
          heading: "Bring a performance into a shot.",
          body: "Capture body, finger, and face motion from a video and use the pose to guide a shot. Export animation as FBX, BVH, GLB, USD, or Live Link Face CSV. Send live webcam tracking over VMC or OSC.",
          alt: "JustDirect Motion Capture with controls for taking motion from a video or working live.",
          guide: "motion-capture", link: "Capture and export motion",
        },
      ],
    },
    {
      id: "settings",
      rows: [
        {
          title: "AI Settings", file: "screenshots/ai.webp",
          heading: "Choose the engines for your machine.",
          body: "Install the engines and models you need for images, clips, sound, and planning. Pick a model for each feature and use the hardware information to choose what fits your computer.",
          alt: "JustDirect AI Settings showing the Images runtime and the available engine tabs.",
          guide: "ai-providers", link: "Set up the AI",
        },
        {
          title: "AI Tasks", file: "screenshots/tasks.webp",
          heading: "Follow the film’s jobs.",
          body: "Watch generation and export jobs in one panel. Expand a job to see what it is doing, and cancel work from the panel when you need to change direction.",
          alt: "The AI Tasks panel open beside JustDirect’s settings.",
          guide: "ai-features", link: "See the production tasks",
        },
        {
          title: "App Settings", file: "screenshots/settings.webp",
          heading: "Set your production defaults.",
          body: "Set the defaults for planning, frame choices, clips, and export. App Settings also covers appearance, storage, backups, and access from another device.",
          alt: "JustDirect App Settings with sections for production defaults and system preferences.",
          guide: "settings", link: "Configure the app",
        },
      ],
    },
  ],
};
