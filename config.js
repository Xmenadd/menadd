// ============================================================
// MENADD SITE CONFIGURATION
// Edit prices, status, slots, links, and gallery images here!
// ============================================================

const SITE_CONFIG = {
  artistName: "MENADD",
  tagline: "DRAGONS • FERAL • ANTHRO • SFW / NSFW",
  commissionsOpen: true, // set to false when closed

  // Replace with your real avatar path inside /images/, e.g. "images/avatar.png"
  // Empty string uses a built-in stylized dragon placeholder
  avatarImage: "images/avatar1.jpg",

  // Direct contact & payment links
  discordServerUrl: "https://discord.gg/FQD87e2Z3r",
  discordDmUrl: "https://discord.com/users/681902163353665547",
  lavaTopUrl: "https://app.lava.top/menadd",

  socials: [
    { name: "Discord", url: "https://discord.gg/FQD87e2Z3r", icon: "discord" },
    { name: "X / Twitter", url: "https://x.com/_menadd_", icon: "x" },
    { name: "TikTok", url: "https://www.tiktok.com/@_menadd_", icon: "tiktok" },
    { name: "Fur Affinity", url: "https://www.furaffinity.net/user/menadd", icon: "paw" },
    { name: "Lava.top", url: "https://app.lava.top/menadd", icon: "card" },
    // Add your exact links below if needed (or delete lines you don't use):
    // { name: "DeviantArt", url: "https://www.deviantart.com/YOUR_NAME", icon: "da" },
    // { name: "YCH.Comm", url: "https://ych.commishes.com/user/YOUR_NAME", icon: "brush" },
    // { name: "Reddit", url: "https://www.reddit.com/user/YOUR_NAME", icon: "reddit" }
  ],

  // 3 tilted preview cards on the Home screen
  heroPreviews: [
    {
      num: "01",
      label: "SKETCH",
      image: "images/sketch1.jpg", // e.g. "images/preview-sketch.jpg"
      goTo: "builder",
      styleId: "sketch"
    },
    {
      num: "02",
      label: "SIMPLE COLOR",
      image: "images/simple1.jpg", // e.g. "images/preview-simple.jpg"
      goTo: "builder",
      styleId: "simple"
    },
    {
      num: "03",
      label: "FULL COLOR",
      image: "images/full1.jpg", // e.g. "images/preview-full.jpg"
      goTo: "builder",
      styleId: "full"
    }
  ],

  // Render styles & base prices
  // Render styles & base prices
  styles: [
    {
      id: "sketch",
      name: "Sketch",
      deadline: "~1 week",
      description: "Clean expressive sketch with light shading",
      prices: { bust: 25, half: 35, full: 45 },
      extraCharPrice: 15,
      bgRangeLabel: "+$5 – $20",
      examples: ["images/sketch1.jpg", "images/sketch2.jpg"]
    },
    {
      id: "simple",
      name: "Simple Colored",
      deadline: "~2 weeks",
      description: "Clean lineart, flat colors & soft cel-shading",
      prices: { bust: 55, half: 70, full: 100 },
      extraCharPrice: 35,
      bgRangeLabel: "+$10 – $30",
      examples: ["images/simple1.jpg", "images/simple2.jpg"]
    },
    {
      id: "full",
      name: "Full Colored",
      deadline: "~3 weeks",
      description: "Full render, atmospheric lighting & detailed textures",
      prices: { bust: 125, half: 150, full: 200 },
      extraCharPrice: 50,
      bgRangeLabel: "+$20 – $100",
      examples: ["images/full1.jpg", "images/dragon1.jpg"]
    }
  ],

  formats: [
    { id: "bust", name: "Bust" },
    { id: "half", name: "Half-body" },
    { id: "full", name: "Full-body" }
  ],

  // Fixed background tiers mapped to each render style
  backgrounds: [
    {
      id: "free",
      name: "Free / Simple",
      desc: "Solid, gradient or simple shapes",
      prices: { sketch: 0, simple: 0, full: 0 }
    },
    {
      id: "simple_bg",
      name: "Simple Scenery",
      desc: "Clouds, minimal props or abstract glow",
      prices: { sketch: 5, simple: 10, full: 20 }
    },
    {
      id: "medium_bg",
      name: "Medium Scene",
      desc: "Natural environment with atmospheric depth",
      prices: { sketch: 12, simple: 20, full: 50 }
    },
    {
      id: "detailed_bg",
      name: "Detailed Background",
      desc: "Full complex scenery, architecture or rich lighting",
      prices: { sketch: 20, simple: 30, full: 100 }
    }
  ],

  // Additional options (type: "percent" or "fixed")
  addons: [
    {
      id: "private",
      name: "Private commission (no posting)",
      hint: "Artwork will not be posted publicly",
      type: "percent",
      value: 20
    },
    {
      id: "complexity",
      name: "Complex character design",
      hint: "Intricate wings, heavy armor, detailed scales/patterns",
      type: "percent",
      value: 20
    },
    {
      id: "rush",
      name: "Rush / Priority deadline",
      hint: "Faster turnaround ahead of regular queue",
      type: "percent",
      value: 35
    },
    {
      id: "nsfw",
      name: "NSFW / Gore / Blood content",
      hint: "Marks your request as 18+ / sensitive content",
      type: "fixed",
      value: 0
    }
  ],

  // Terms of Service content
  tos: {
    iDraw: [
      "Dragons & fantasy creatures",
      "Furry / Anthro & Feral",
      "Animals",
      "NSFW (18+)",
      "Gore & Blood"
    ],
    iDontDraw: [
      "Extreme fetishes",
      "Humans",
      "Complex buildings / cityscapes",
      "Mechanical / heavy mecha things"
    ],
    rules: [
      "100% prepayment is required within 24 hours after the order is confirmed. Payment via Lava.top only.",
      "I send WIPs during the process. Free edits are available only during the sketch phase.",
      "Private commissions (no posting on my socials/portfolio) have a +20% fee.",
      "No refunds after the artwork is completed.",
      "Please do not erase my signature or claim authorship; credit me (Menadd) when posting."
    ]
  },
  gallery: [
    {
      title: "Dragon Example (1)",
      tag: "Full Colored • Dragon",
      image: "images/dragon1.jpg",
      isNsfw: false
    },
    {
      title: "Dragon Example (2)",
      tag: "Full Colored • Dragon",
      image: "images/dragon2.jpg",
      isNsfw: false
    },
    {
      title: "Dragon Example (3)",
      tag: "Full Colored • Dragon",
      image: "images/dragon2.jpg",
      isNsfw: false
    },
    {
      title: "Dragon Example (4)",
      tag: "Full Colored • Dragon",
      image: "images/dragon4.jpg",
      isNsfw: false
    },
    {
      title: "Feral",
      tag: "Sketch • Feral",
      image: "images/feral.jpg",
      isNsfw: false
    },
    {
      title: "Anthro Art (1)",
      tag: "Simple Colored • Anthro",
      image: "images/anthro.jpg",
      isNsfw: false
    },
    {
      title: "Anthro Art (2)",
      tag: "Full Colored • Anthro",
      image: "images/anthro2.jpg",
      isNsfw: false
    },
    {
      title: "Anthro Art (3)",
      tag: "Full Colored • Anthro",
      image: "images/anthro3.jpg",
      isNsfw: false
    },
    {
      title: "NSFW Example",
      tag: "NSFW • 18+",
      image: "images/nsfw1.jpg",
      isNsfw: true
    },
    {
      title: "NSFW Example",
      tag: "NSFW / Gore • 18+",
      image: "images/nsfw2.jpg",
      isNsfw: true
    },
    {
      title: "Vibe Scene",
      tag: "Full Colored • Detailed BG",
      image: "images/vibe.jpg",
      isNsfw: false
    },
     {
      title: "Avatar Example (1)",
      tag: "Simple Colored • Not detailed BG",
      image: "images/avatar2.jpg",
      isNsfw: false
    },
     {
      title: "Avatar Example (2)",
      tag: "Simple Colored • Not detailed BG",
      image: "images/avatar3.jpg",
      isNsfw: false
    },
    {
      title: "Avatar Example (2)",
      tag: "Simple Colored • Not detailed BG",
      image: "images/avatar.jpg",
      isNsfw: false
    }
  ]
};
