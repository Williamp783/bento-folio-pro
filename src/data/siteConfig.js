export const siteConfig = {
  profile: {
    name: "Alex Rivera",
    role: "Product Designer & Indie Builder",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80",
    status: "Open to freelance & collabs",
    location: "Austin, TX",
    bio: "Building clean digital products, snappy interfaces, and side projects that ship.",
    email: "hello@yourdomain.com",
  },
  socials: [
    { name: "GitHub", url: "https://github.com", handle: "@alexdev" },
    { name: "X / Twitter", url: "https://x.com", handle: "@alex_ui" },
    { name: "LinkedIn", url: "https://linkedin.com", handle: "/in/alexrivera" },
  ],
  projects: [
    {
      id: "pulse-ai",
      title: "Pulse AI",
      category: "Micro-SaaS",
      summary: "Lightweight analytics dashboard powered by AI.",
      details:
        "Helps solo founders spot traffic spikes, user drop-offs, and conversion trends in under two minutes without heavy setup.",
      stack: ["React", "Tailwind", "Supabase"],
      demoUrl: "https://example.com",
      repoUrl: "https://github.com",
    },
    {
      id: "chronos-ui",
      title: "Chronos UI",
      category: "UI Kit",
      summary: "120+ practical components for Figma and React.",
      details:
        "Accessible, keyboard-friendly building blocks designed for dashboards, landing pages, and fast MVPs.",
      stack: ["React", "Framer Motion", "Figma"],
      demoUrl: "https://example.com",
      repoUrl: "https://github.com",
    },
    {
      id: "shipfast-notes",
      title: "ShipNotes",
      category: "Micro-SaaS",
      summary: "Fast changelog and release notes page for indie apps.",
      details:
        "Turns GitHub commits and product updates into a clean public changelog that users actually read.",
      stack: ["Vite", "Tailwind", "Stripe"],
      demoUrl: "https://example.com",
      repoUrl: "https://github.com",
    },
  ],
  stack: ["React", "Tailwind", "Node.js", "Figma", "Supabase", "Stripe"],
};