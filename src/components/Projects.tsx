import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Github, ExternalLink, Mail, Lock } from "lucide-react";
import { projects, type ProjectLink } from "@/data/projects";
import { SITE } from "@/lib/config";
import { useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

const statusColor: Record<string, string> = {
  "Live":               "bg-green-500/15 text-green-600 dark:text-green-400",
  "Live pilot":         "bg-green-500/15 text-green-600 dark:text-green-400",
  "Deployed":           "bg-blue-500/15 text-blue-600 dark:text-blue-400",
  "Nearing production": "bg-yellow-500/15 text-yellow-600 dark:text-yellow-400",
  "In development":     "bg-orange-500/15 text-orange-600 dark:text-orange-400",
  "Prototype":          "bg-muted text-muted-foreground",
};

function TiltCard({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState("none");
  const [glow, setGlow] = useState({ x: "50%", y: "50%", opacity: 0 });

  const isTouchDevice =
    typeof window !== "undefined" &&
    window.matchMedia("(hover: none)").matches;

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced || isTouchDevice || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rotX = ((y - cy) / cy) * -6;
    const rotY = ((x - cx) / cx) * 6;
    setTilt(`perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.02)`);
    setGlow({ x: `${(x / rect.width) * 100}%`, y: `${(y / rect.height) * 100}%`, opacity: 0.12 });
  };

  const onLeave = () => {
    setTilt("none");
    setGlow((g) => ({ ...g, opacity: 0 }));
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ transform: tilt, transition: "transform 0.15s ease", position: "relative" }}
      className="h-full"
    >
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "inherit",
          background: `radial-gradient(circle at ${glow.x} ${glow.y}, hsl(var(--primary)), transparent 70%)`,
          opacity: glow.opacity,
          transition: "opacity 0.2s ease",
          pointerEvents: "none",
          zIndex: 1,
        }}
      />
      {children}
    </div>
  );
}

function LinkButton({ link }: { link: ProjectLink }) {
  const icon =
    link.variant === "github" ? <Github className="h-3.5 w-3.5 mr-1.5" /> :
    link.variant === "live"   ? <ExternalLink className="h-3.5 w-3.5 mr-1.5" /> :
                                <Mail className="h-3.5 w-3.5 mr-1.5" />;

  return (
    <Button size="sm" variant="outline" asChild>
      <a
        href={link.href}
        target={link.variant !== "email" ? "_blank" : undefined}
        rel={link.variant !== "email" ? "noopener noreferrer" : undefined}
      >
        {icon}{link.label}
      </a>
    </Button>
  );
}

export const Projects = () => {
  return (
    <section id="projects" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary via-secondary to-accent">
          Projects
        </h2>
        <p className="text-center text-muted-foreground mb-3 text-lg">
          Things I've built
        </p>
        <p className="text-center text-sm text-muted-foreground mb-10">
          Some projects are in private repositories.{" "}
          <a
            href={`mailto:${SITE.email}?subject=Code walkthrough request`}
            className="underline underline-offset-2 hover:text-foreground transition-colors"
          >
            Code walkthroughs available on request.
          </a>
        </p>

        <Carousel opts={{ align: "start", loop: true }} className="w-full">
          <CarouselContent className="-ml-4">
            {projects.map((project) => (
              <CarouselItem
                key={project.title}
                className="pl-4 md:basis-1/2 lg:basis-1/3"
              >
                <TiltCard>
                  <Card className="border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-xl h-full flex flex-col">
                    {project.image ? (
                      <div className="rounded-t-lg overflow-hidden border-b border-border">
                        <img
                          src={project.image}
                          alt={`${project.title} screenshot`}
                          className="w-full h-40 object-cover"
                        />
                      </div>
                    ) : (
                      <div className="rounded-t-lg bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10 h-28 flex items-center justify-center border-b border-border">
                        <span className="text-2xl font-bold text-primary/30 select-none">
                          {project.title.charAt(0)}
                        </span>
                      </div>
                    )}

                    <CardHeader className="pb-2">
                      <div className="flex items-start justify-between gap-2 flex-wrap">
                        <CardTitle className="text-lg leading-tight">{project.title}</CardTitle>
                        <div className="flex items-center gap-1.5 flex-wrap">
                          {project.isPrivate && (
                            <span className="flex items-center gap-1 text-xs text-muted-foreground border border-border rounded-full px-2 py-0.5">
                              <Lock className="h-3 w-3" /> Private
                            </span>
                          )}
                          <span
                            className={`text-xs rounded-full px-2 py-0.5 font-medium ${
                              statusColor[project.status] ?? "bg-muted text-muted-foreground"
                            }`}
                          >
                            {project.status}
                          </span>
                        </div>
                      </div>
                      {project.description && (
                        <CardDescription className="text-sm mt-1 line-clamp-3">
                          {project.description}
                        </CardDescription>
                      )}
                    </CardHeader>

                    <CardContent className="flex flex-col gap-3 flex-1 justify-between pt-0">
                      {project.tech.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {project.tech.map((t) => (
                            <Badge key={t} variant="outline" className="text-xs">
                              {t}
                            </Badge>
                          ))}
                        </div>
                      )}
                      <div className="flex flex-wrap gap-2 pt-1">
                        {project.links.map((link) => (
                          <LinkButton key={link.label + link.href} link={link} />
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TiltCard>
              </CarouselItem>
            ))}
          </CarouselContent>

          <div className="flex items-center justify-center gap-4 mt-8">
            <CarouselPrevious className="static translate-y-0" aria-label="Previous project" />
            <CarouselNext className="static translate-y-0" aria-label="Next project" />
          </div>
        </Carousel>

        <div className="text-center mt-8">
          <Button variant="outline" size="lg" asChild>
            <a href={SITE.github} target="_blank" rel="noopener noreferrer">
              <Github className="mr-2 h-4 w-4" /> See more on GitHub
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};
