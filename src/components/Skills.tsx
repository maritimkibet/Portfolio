import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Smartphone, Cloud, Cog, Network, Wrench, Server } from "lucide-react";

const skills = [
  {
    title: "Mobile",
    icon: Smartphone,
    color: "primary",
    items: ["Flutter", "Firebase", "Logto", "M-Pesa Daraja API", "Play Store"],
  },
  {
    title: "Backend",
    icon: Server,
    color: "secondary",
    items: ["Node.js", "FastAPI", "Supabase", "PostgreSQL", "Socket.IO", "Railway", "Render"],
  },
  {
    title: "Cloud & DevOps",
    icon: Cloud,
    color: "accent",
    items: ["Kubernetes", "Skaffold", "Docker", "Netlify", "GitHub Actions"],
  },
  {
    title: "Automation & AI",
    icon: Cog,
    color: "primary",
    items: ["Baileys (WhatsApp)", "n8n", "Zapier", "Groq", "Gemini", "OpenRouter"],
  },
  {
    title: "Networking",
    icon: Network,
    color: "secondary",
    items: ["MikroTik", "PPPoE", "3CX VoIP", "ISP Configuration"],
  },
  {
    title: "Tools",
    icon: Wrench,
    color: "accent",
    items: ["Git", "GitHub", "Figma", "Postman", "VS Code"],
  },
];

export const Skills = () => {
  return (
    <section id="skills" className="py-20 px-4 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
          What I work with
        </h2>
        <p className="text-center text-muted-foreground mb-12 text-lg">
          Tools I've used in real projects, not just tutorials
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill) => {
            const Icon = skill.icon;
            return (
              <Card
                key={skill.title}
                className="border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-lg"
              >
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className={`p-3 bg-${skill.color}/10 rounded-lg`}>
                      <Icon className={`h-6 w-6 text-${skill.color}`} />
                    </div>
                    <CardTitle className="text-xl">{skill.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {skill.items.map((item) => (
                      <Badge key={item} variant="secondary">
                        {item}
                      </Badge>
                    ))}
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
