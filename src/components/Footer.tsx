import { Github, Mail, Phone } from "lucide-react";

const links = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const Footer = () => {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border bg-muted/30 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <p className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent mb-2">
              Brian Kibet
            </p>
            <p className="text-sm text-muted-foreground">
              Software Developer based in Kenya, building apps, automations, and cloud-native systems.
            </p>
          </div>

          <div>
            <p className="font-semibold mb-3 text-sm uppercase tracking-wider text-muted-foreground">Navigation</p>
            <ul className="space-y-2">
              {links.map((l) => (
                <li key={l.href}>
                  <button
                    onClick={() => scrollTo(l.href)}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-semibold mb-3 text-sm uppercase tracking-wider text-muted-foreground">Contact</p>
            <ul className="space-y-2">
              <li>
                <a
                  href="mailto:brianvocaldo@gmail.com"
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Mail className="h-4 w-4" /> brianvocaldo@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+254740125950"
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Phone className="h-4 w-4" /> +254 740 125 950
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/maritimkibet"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Github className="h-4 w-4" /> github.com/maritimkibet
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-6 text-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Brian Kibet. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
