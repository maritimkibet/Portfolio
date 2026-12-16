import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, Phone, Github, Linkedin, Lightbulb, Gamepad, BookOpen, CheckCircle, AlertCircle } from "lucide-react";
import { SITE } from "@/lib/config";

type FormState = "idle" | "submitting" | "success" | "error";

export const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "", "bot-field": "" });
  const [errors, setErrors] = useState<Partial<typeof form>>({});
  const [status, setStatus] = useState<FormState>("idle");

  const validate = () => {
    const e: Partial<typeof form> = {};
    if (!form.name.trim()) e.name = "Name is required.";
    if (!form.email.trim()) e.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email.";
    if (!form.message.trim()) e.message = "Message is required.";
    return e;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name as keyof typeof errors]) {
      setErrors((er) => ({ ...er, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    // Honeypot
    if (form["bot-field"]) return;

    setStatus("submitting");
    try {
      const body = new URLSearchParams({
        "form-name": "contact",
        name: form.name,
        email: form.email,
        message: form.message,
      });
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });
      if (!res.ok) throw new Error();
      setStatus("success");
      setForm({ name: "", email: "", message: "", "bot-field": "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-20 px-4 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
          Get in Touch
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact form */}
          <Card className="border-2">
            <CardHeader>
              <CardTitle className="text-2xl">Send a Message</CardTitle>
            </CardHeader>
            <CardContent>
              {status === "success" ? (
                <div className="flex flex-col items-center gap-3 py-8 text-center">
                  <CheckCircle className="h-10 w-10 text-green-500" />
                  <p className="font-semibold text-lg">Message sent!</p>
                  <p className="text-sm text-muted-foreground">I'll get back to you as soon as possible.</p>
                  <Button variant="outline" size="sm" onClick={() => setStatus("idle")} className="mt-2">
                    Send another
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  {/* Honeypot */}
                  <input type="text" name="bot-field" value={form["bot-field"]} onChange={handleChange} className="hidden" aria-hidden tabIndex={-1} />

                  <div className="space-y-1.5">
                    <Label htmlFor="name">Name</Label>
                    <Input
                      id="name"
                      name="name"
                      placeholder="Your name"
                      value={form.name}
                      onChange={handleChange}
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? "name-error" : undefined}
                    />
                    {errors.name && <p id="name-error" className="text-xs text-destructive">{errors.name}</p>}
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="your@email.com"
                      value={form.email}
                      onChange={handleChange}
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? "email-error" : undefined}
                    />
                    {errors.email && <p id="email-error" className="text-xs text-destructive">{errors.email}</p>}
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="What would you like to discuss?"
                      rows={4}
                      value={form.message}
                      onChange={handleChange}
                      aria-invalid={!!errors.message}
                      aria-describedby={errors.message ? "message-error" : undefined}
                    />
                    {errors.message && <p id="message-error" className="text-xs text-destructive">{errors.message}</p>}
                  </div>

                  {status === "error" && (
                    <div className="flex items-center gap-2 text-sm text-destructive">
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      Something went wrong. Try emailing directly at{" "}
                      <a href={`mailto:${SITE.email}`} className="underline">{SITE.email}</a>.
                    </div>
                  )}

                  <Button type="submit" className="w-full" disabled={status === "submitting"}>
                    {status === "submitting" ? "Sending…" : "Send Message"}
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>

          {/* Contact info + interests */}
          <div className="flex flex-col gap-6">
            <Card className="border-2">
              <CardHeader>
                <CardTitle className="text-xl">Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <a href={`tel:${SITE.phone}`} className="flex items-center gap-3 p-3 rounded-lg hover:bg-primary/5 transition-colors group">
                  <div className="p-2.5 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                    <Phone className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Phone</p>
                    <p className="font-medium text-sm">{SITE.phoneDisplay}</p>
                  </div>
                </a>

                <a href={`mailto:${SITE.email}`} className="flex items-center gap-3 p-3 rounded-lg hover:bg-secondary/5 transition-colors group">
                  <div className="p-2.5 bg-secondary/10 rounded-lg group-hover:bg-secondary/20 transition-colors">
                    <Mail className="h-4 w-4 text-secondary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Email</p>
                    <p className="font-medium text-sm">{SITE.email}</p>
                  </div>
                </a>

                <a href={SITE.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent/5 transition-colors group">
                  <div className="p-2.5 bg-accent/10 rounded-lg group-hover:bg-accent/20 transition-colors">
                    <Github className="h-4 w-4 text-accent" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">GitHub</p>
                    <p className="font-medium text-sm">github.com/maritimkibet</p>
                  </div>
                </a>

                <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-3 rounded-lg hover:bg-primary/5 transition-colors group">
                  <div className="p-2.5 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                    <Linkedin className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">LinkedIn</p>
                    <p className="font-medium text-sm">linkedin.com/in/brian-vocaldo</p>
                  </div>
                </a>
              </CardContent>
            </Card>

            <Card className="border-2">
              <CardHeader>
                <CardTitle className="text-xl">Interests</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start gap-3 p-3 rounded-lg bg-primary/5">
                  <Lightbulb className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <div>
                    <p className="font-semibold text-sm">Innovation</p>
                    <p className="text-xs text-muted-foreground">Kenya Red Cross Hackathon (2024) and Google GKE 10-Year Hackathon (2025)</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 rounded-lg bg-secondary/5">
                  <BookOpen className="h-4 w-4 text-secondary mt-0.5 shrink-0" />
                  <div>
                    <p className="font-semibold text-sm">Continuous Learning</p>
                    <p className="text-xs text-muted-foreground">Languages, literature, indigenous knowledge systems, and current tech trends</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 rounded-lg bg-accent/5">
                  <Gamepad className="h-4 w-4 text-accent mt-0.5 shrink-0" />
                  <div>
                    <p className="font-semibold text-sm">Gaming</p>
                    <p className="text-xs text-muted-foreground">Gran Turismo 7 — deep knowledge of gameplay mechanics and racing simulation</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};
