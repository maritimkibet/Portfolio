import { SITE } from "@/lib/config";

export type ProjectLink = {
  label: string;
  href: string;
  variant: "github" | "live" | "email";
};

export type Project = {
  title: string;
  description: string;
  status: string;
  tech: string[];
  links: ProjectLink[];
  isPrivate?: boolean;
  image?: string;
};

export const projects: Project[] = [
  {
    title: "AutoAgent Kenya",
    description:
      "Multi-tenant WhatsApp automation platform that lets businesses run an AI assistant for their customers and staff. The agent reasons over tools, handles customer chats, escalates to a human manager when needed, and is designed to work across business types and channels.",
    status: "Live pilot",
    tech: ["Node.js", "Baileys", "FastAPI", "Supabase", "Render"],
    isPrivate: true,
    links: [
      {
        label: "Request walkthrough",
        href: `mailto:${SITE.email}?subject=Code walkthrough: AutoAgent Kenya`,
        variant: "email",
      },
    ],
  },
  {
    title: "Mdadda",
    description:
      "Domestic worker marketplace connecting households with workers, with a mobile app, a web app and a separate agent app. Covered authentication, M-Pesa payments, Figma implementation across 59 screens and Play Store preparation.",
    status: "Nearing production",
    tech: ["Flutter", "Django", "FastAPI", "Logto", "M-Pesa Daraja API", "Railway"],
    isPrivate: true,
    links: [
      {
        label: "Request walkthrough",
        href: `mailto:${SITE.email}?subject=Code walkthrough: Mdadda`,
        variant: "email",
      },
    ],
  },
  {
    title: "InkCircle",
    description:
      "Poetry community app where poets post their work, follow each other, comment and react, with a Classics section for public-domain poems. Available as a Flutter app and a web app that share one account through Logto login.",
    status: "Live",
    tech: ["Flutter", "Supabase", "Logto", "Netlify"],
    isPrivate: true,
    links: [
      {
        label: "Live site",
        href: "https://inkcirclepoet.netlify.app",
        variant: "live",
      },
      {
        label: "Request walkthrough",
        href: `mailto:${SITE.email}?subject=Code walkthrough: InkCircle`,
        variant: "email",
      },
    ],
  },
  {
    title: "SafePull",
    description:
      "Flutter-based crash multiplier game with wallet integration and win/loss animations.",
    status: "Prototype",
    tech: ["Flutter", "Wallet Integration", "Theme Toggle", "Animations"],
    links: [
      {
        label: "Code",
        href: "https://github.com/maritimkibet/safepull",
        variant: "github",
      },
    ],
  },
  {
    title: "AgroFlow",
    description:
      "A farmer-first app with marketplace, task scheduling, reminders, and chatbot integration.",
    status: "In development",
    tech: ["Flutter", "Firebase Firestore", "Firebase Storage", "WhatsApp API", "Weather API"],
    links: [
      {
        label: "Code",
        href: "https://github.com/maritimkibet/agroflow",
        variant: "github",
      },
    ],
  },
  {
    title: "J.O.A.T",
    description:
      "Android AI companion app for Kenyan sports bettors. Uses a multi-provider AI inference chain (Groq, Cerebras, Gemini, OpenRouter) so responses keep working if one provider fails.",
    status: "Deployed",
    tech: ["Flutter", "FastAPI", "Supabase", "Groq", "Cerebras", "Gemini", "OpenRouter", "Render"],
    isPrivate: true,
    links: [
      {
        label: "Request walkthrough",
        href: `mailto:${SITE.email}?subject=Code walkthrough: J.O.A.T`,
        variant: "email",
      },
    ],
  },
  {
    title: "Cloqr",
    description:
      "Privacy-first campus social platform. Students verify with a campus QR code, then match by swiping, chat in real time, or create anonymous group rooms joined by scanning a QR code. Rooms expire after a set time, and an admin dashboard handles moderation and live statistics.",
    status: "Prototype",
    tech: ["Flutter", "Node.js", "PostgreSQL", "Socket.IO", "JWT"],
    links: [
      {
        label: "App",
        href: "https://github.com/maritimkibet/cloqr",
        variant: "github",
      },
      {
        label: "Backend",
        href: "https://github.com/maritimkibet/cloqr-backend",
        variant: "github",
      },
    ],
  },
  {
    title: "JamiiHub",
    description:
      "Community-based trading platform with escrow and offline Bluetooth exchange.",
    status: "In development",
    tech: ["Escrow System", "Bluetooth", "M-Pesa Integration", "Trading Platform"],
    isPrivate: true,
    links: [
      {
        label: "Request walkthrough",
        href: `mailto:${SITE.email}?subject=Code walkthrough: JamiiHub`,
        variant: "email",
      },
    ],
  },
  {
    title: "DeadDrop",
    description:
      "Secure messaging app with end-to-end encryption and self-deleting messages.",
    status: "In development",
    tech: ["Flutter", "E2E Encryption", "SMS", "Firebase", "PIN Protection"],
    isPrivate: true,
    links: [
      {
        label: "Request walkthrough",
        href: `mailto:${SITE.email}?subject=Code walkthrough: DeadDrop`,
        variant: "email",
      },
    ],
  },
];
