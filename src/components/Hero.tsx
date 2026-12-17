import { Button } from "@/components/ui/button";
import { ArrowRight, Download, Github, Linkedin, Mail, Phone, Zap } from "lucide-react";
import { SITE } from "@/lib/config";
import { useTyping } from "@/hooks/use-typing";
import { motion } from "framer-motion";

const WORDS = ["WhatsApp bots", "Flutter apps", "things that actually ship"];

export const Hero = () => {
  const typed = useTyping(WORDS);

  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20 pt-32 bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <motion.div
          className="space-y-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Currently building badge */}
          <div className="flex justify-center mb-2">
            <a
              href="https://autoagent-80pp.onrender.com/web/onboard.html"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-medium px-3 py-1.5 rounded-full border border-primary/30 bg-primary/5 text-primary hover:bg-primary/10 hover:border-primary/60 transition-colors"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
              </span>
              <Zap className="h-3 w-3" />
              Currently building: AutoAgent Kenya ↗
            </a>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary via-secondary to-accent">
            Brian Kibet
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground font-medium">
            Software Developer — Nairobi, Kenya
          </p>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto min-h-[2rem]">
            I build{" "}
            <span className="text-foreground font-medium">
              {typed}
              <span className="animate-pulse">|</span>
            </span>
          </p>
        </motion.div>

        <motion.div
          className="flex flex-wrap gap-4 justify-center"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Button
            size="lg"
            className="group"
            onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
          >
            View Projects
            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
          >
            Get in Touch
          </Button>
          <Button size="lg" variant="outline" asChild>
            <a href={SITE.cv} download aria-label="Download CV">
              <Download className="mr-2 h-4 w-4" /> Download CV
            </a>
          </Button>
        </motion.div>

        <motion.div
          className="flex gap-6 justify-center pt-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <a
            href={SITE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-muted-foreground hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
          >
            <Github className="h-6 w-6" />
          </a>
          <a
            href={SITE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-muted-foreground hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
          >
            <Linkedin className="h-6 w-6" />
          </a>
          <a
            href={`mailto:${SITE.email}`}
            aria-label="Email"
            className="text-muted-foreground hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
          >
            <Mail className="h-6 w-6" />
          </a>
          <a
            href={`tel:${SITE.phone}`}
            aria-label="Phone"
            className="text-muted-foreground hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
          >
            <Phone className="h-6 w-6" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};
