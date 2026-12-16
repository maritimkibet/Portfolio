import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Bot, Users, BookOpen, TrendingUp, Leaf, Wrench,
  Github, ExternalLink, Lock, Mail
} from "lucide-react";
import { SITE } from "@/lib/config";

type Project = {
  title: string;
  icon: React.ElementType;
  description: string;
  tech: string[];
  color: string;
  githubUrl?: string;
  githubAppUrl?: string;
  githubBackendUrl?: string;
  liveUrl?: string;
  isPrivate?: boolean;
  walkthroughEmail?: string;
  status?: string;
};

const projects: Project[] = [
  {
    title: "AutoAgent Kenya",
    icon: Bot,
    description:
      "Multi-tenant WhatsApp automation platform that lets businesses run an AI assistant for their customers and staff. The agent reasons over tools, handles customer chats, escalates to a human manager when needed, and is designed to work across business types and channels.",
    tech: ["Node.js", "Baileys", "FastAPI", "Supabase", "Render"],
    color: "primary",
    isPrivate: true,
    walkthroughEmail: "AutoAgent Kenya",
    status: "Live pilot",
  },
  {
    title: "Mdadda",
    icon: Users,
    description:
      "Domestic worker marketplace connecting households with workers, with a mobile app, a web app and a separate agent app. Covered authentication, M-Pesa payments, Figma implementation across 59 screens and Play Store preparation.",
    tech: ["Flutter", "Django", "FastAPI", "Logto", "M-Pesa Daraja API", "Railway"],
    color: "secondary",
    isPrivate: true,
    walkthroughEmail: "Mdadda",
    status: "Nearing production",
  },
  {
    title: "InkCircle",
    icon: BookOpen,
    description:
      "Poetry community app where poets post their work, follow each other, comment and react, with a Classics section for public-domain poems. Available as a Flutter app and a web app that share one account through Logto login.",
    tech: ["Flutter", "Supabase", "Logto", "Netlify"],
    color: "accent",
    isPrivate: true,
    walkthroughEmail: "InkCircle",
    liveUrl: "https://inkcirclepoet.netlify.app",
    status: "Live (web)",
  },
  {
    title: "SafePull",
    icon: TrendingUp,
    description:
      "Flutter-based crash multiplier game with wallet integration and win/loss animations.",
    tech: ["Flutter", "Wallet Integration", "Theme Toggle", "Animations"],
    color: "primary",
    githubUrl: "https://github.com/maritimkibet/safepull",
  },
  {
    title: "AgroFlow",
    icon: Leaf,
    description:
      "A farmer-first app with marketplace, task scheduling, reminders, and chatbot integration.",
    tech: ["Flutter", "Firebase Firestore", "Firebase Storage", "WhatsApp API", "Weather API"],
    color: "secondary",
    githubUrl: "https://github.com/maritimkibet/agroflow",
  },
  {
    title: "J.O.A.T",
    icon: Bot,
    description:
      "Android AI companion app for Kenyan sports bettors. Uses a multi-provider AI inference chain so responses keep working if one provider fails.",
    tech: ["Flutter", "FastAPI", "Supabase", "Groq", "Cerebras", "Gemini", "OpenRouter", "Render"],
    color: "accent",
    isPrivate: true,
    walkthroughEmail: "J.O.A.T",
    status: "Deployed",
  },
  {
    title: "Cloqr",
    icon: Wrench,
    description: "",
    tech: [],
    color: "primary",
    githubAppUrl: "https://github.com/maritimkibet/cloqr",
    githubBackendUrl: "https://github.com/maritimkibet/cloqr-backend",
  },
  {
    title: "JamiiHub",
    icon: Users,
    description:
      "Community-based trading platform with escrow and offline Bluetooth exchange.",
    tech: ["Escrow System", "Bluetooth", "M-Pesa Integration", "Trading Platform"],
    color: "secondary",
    isPrivate: true,
  },
  {
    title: "DeadDrop",
    icon: Lock,
    description:
      "Secure messaging app with end-to-end encryption and self-deleting messages.",
    tech: ["Flutter", "E2E Encryption", "SMS", "Firebase", "PIN Protection"],
    color: "accent",
    isPrivate: true,
  },
];

export const Projects = () => {
  return (
    <section id="projects" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary via-secondary to-accent">
          Projects
        </h2>
        <p className="text-center text-muted-foreground mb-12 text-lg">
          Things I've built
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project) => {
            const Icon = project.icon;
            return (
              <Card
                key={project.title}
                className="border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-xl group flex flex-col"
              >
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className={`p-3 bg-${project.color}/10 rounded-lg group-hover:scale-110 transition-transform shrink-0`}>
                      <Icon className={`h-6 w-6 text-${project.color}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <CardTitle className="text-xl">{project.title}</CardTitle>
                        {project.isPrivate && (
                          <span className="flex items-center gap-1 text-xs text-muted-foreground border border-border rounded-full px-2 py-0.5">
                            <Lock className="h-3 w-3" /> Private
                          </span>
                        )}
                        {project.status && (
                          <span className="text-xs bg-primary/10 text-primary rounded-full px-2 py-0.5">
                            {project.status}
                          </span>
                        )}
                      </div>
                      {project.description && (
                        <CardDescription className="text-sm mt-2">
                          {project.description}
                        </CardDescription>
                      )}
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="flex flex-col gap-4 flex-1 justify-between">
                  {project.tech.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <Badge key={t} variant="outline">{t}</Badge>
                      ))}
                    </div>
                  )}

                  <div className="flex flex-wrap gap-2 pt-1">
                    {project.githubUrl && (
                      <Button size="sm" variant="outline" asChild>
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                          <Github className="h-4 w-4 mr-1" /> Code
                        </a>
                      </Button>
                    )}
                    {project.githubAppUrl && (
                      <Button size="sm" variant="outline" asChild>
                        <a href={project.githubAppUrl} target="_blank" rel="noopener noreferrer">
                          <Github className="h-4 w-4 mr-1" /> App
                        </a>
                      </Button>
                    )}
                    {project.githubBackendUrl && (
                      <Button size="sm" variant="outline" asChild>
                        <a href={project.githubBackendUrl} target="_blank" rel="noopener noreferrer">
                          <Github className="h-4 w-4 mr-1" /> Backend
                        </a>
                      </Button>
                    )}
                    {project.liveUrl && (
                      <Button size="sm" variant="outline" asChild>
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-4 w-4 mr-1" /> Live site
                        </a>
                      </Button>
                    )}
                    {project.walkthroughEmail && (
                      <Button size="sm" variant="outline" asChild>
                        <a
                          href={`mailto:${SITE.email}?subject=Code walkthrough: ${project.walkthroughEmail}`}
                        >
                          <Mail className="h-4 w-4 mr-1" /> Request walkthrough
                        </a>
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
