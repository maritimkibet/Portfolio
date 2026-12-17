import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, Briefcase, Code2 } from "lucide-react";

const experience = [
  {
    role: "Software Developer",
    company: "Freelance / Independent",
    period: "2023 – Present",
    details: "Built and shipped Flutter apps, WhatsApp automation bots, and backend APIs for clients. Projects include a multi-tenant AI agent platform (AutoAgent Kenya), a domestic worker marketplace with M-Pesa payments (Mdadda), and a poetry community app (InkCircle) that went live.",
  },
  {
    role: "ICT Support & Fintech Operations",
    company: "Various",
    period: "2022 – 2023",
    details: "Handled hardware diagnostics, software troubleshooting, and day-to-day CRM data work. Working directly with customers in fintech taught me to build things that hold up under real-world use, not just in dev.",
  },
];

export const About = () => {
  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
          A bit about me
        </h2>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Education */}
          <Card className="border-2 hover:border-primary/50 transition-all duration-300">
            <CardContent className="pt-6 space-y-4">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <GraduationCap className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold">Education</h3>
              </div>
              <div>
                <p className="font-semibold text-lg">IT Studies</p>
                <p className="text-muted-foreground">Masinde Muliro University of Science and Technology</p>
              </div>
            </CardContent>
          </Card>

          {/* Summary */}
          <Card className="border-2 hover:border-secondary/50 transition-all duration-300">
            <CardContent className="pt-6 space-y-4">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-4 bg-primary/10 rounded-full">
                  <Code2 className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold">Who I Am</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                I'm a self-driven developer from Kenya. I picked up Flutter, then FastAPI, then Supabase
                — mostly by building things and breaking them. I'm drawn to problems that have real
                friction: payments that fail, bots that need to understand context, apps that have to
                work for people who aren't particularly tech-savvy. Most of what I build sits at that
                intersection.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Experience timeline */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="p-3 bg-secondary/10 rounded-lg">
              <Briefcase className="h-6 w-6 text-secondary" />
            </div>
            <h3 className="text-2xl font-semibold">Experience</h3>
          </div>

          <div className="relative pl-6 border-l-2 border-border space-y-8">
            {experience.map((item, i) => (
              <div key={i} className="relative">
                <span className="absolute -left-[29px] top-1 w-3 h-3 rounded-full bg-primary border-2 border-background" />
                <div className="space-y-1">
                  <p className="font-semibold text-lg">{item.role}</p>
                  <div className="flex flex-wrap gap-3 items-center">
                    <span className="text-muted-foreground text-sm">{item.company}</span>
                    <span className="text-xs bg-muted rounded-full px-2 py-0.5 text-muted-foreground">{item.period}</span>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed pt-1">{item.details}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
