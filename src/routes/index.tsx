import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
import {
  ArrowRight, Mail, Github, Linkedin, Globe, GraduationCap, MapPin, BookOpen, Puzzle, Compass, Hammer,
  Code2, Palette, Cpu, Monitor, ShieldCheck, Bug, KeyRound, Globe2, Lock, Terminal, Award, Wrench, Flag, Trophy, ExternalLink,
} from "lucide-react";
import { Navbar } from "@/components/portfolio/Navbar";
import { HeroVisual } from "@/components/portfolio/HeroVisual";
import { ContactForm } from "@/components/portfolio/ContactForm";
import { profile, projects } from "@/lib/portfolio-data";

const TITLE = "Rehab Fatima — Aspiring Cyber Security Professional";
const DESC = "Portfolio of Rehab Fatima, a first-semester BS Cyber Security student at Air University, Islamabad: skills, projects and contact.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { name: "keywords", content: "Rehab Fatima, cyber security student, Air University, ethical hacking, portfolio" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function SectionHead({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <div className="mb-12 max-w-2xl">
      <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
      <h2 className="text-3xl font-bold text-navy sm:text-4xl">{title}</h2>
      {intro && <p className="mt-4 text-lg text-muted-foreground">{intro}</p>}
    </div>
  );
}

function Section({ id, children, muted }: { id: string; children: ReactNode; muted?: boolean }) {
  return (
    <section id={id} className={muted ? "bg-muted" : "bg-background"}>
      <div className="mx-auto max-w-6xl px-5 py-24 sm:py-28">{children}</div>
    </section>
  );
}

const drives = [
  { icon: BookOpen, title: "Continuous Learning", text: "Steadily building knowledge through coursework and self-study." },
  { icon: Puzzle, title: "Problem Solving", text: "Breaking problems down and reasoning through them step by step." },
  { icon: Compass, title: "Technical Exploration", text: "Curious about how systems work — and how they can fail." },
  { icon: Hammer, title: "Building Practical Projects", text: "Turning theory into small, working tools and experiments." },
];

const skills = [
  { group: "Programming & Web Development", icon: Code2, name: "HTML", text: "Basic web page structure and markup." },
  { group: "Programming & Web Development", icon: Palette, name: "CSS", text: "Styling and designing web interfaces." },
  { group: "Programming & Web Development", icon: Cpu, name: "C++", text: "Programming fundamentals and problem-solving." },
  { group: "Computer Fundamentals", icon: Monitor, name: "Basic Computer Skills", text: "General computer operations and technical familiarity." },
];

const interests = [
  { icon: ShieldCheck, name: "Cyber Security" },
  { icon: Bug, name: "Ethical Hacking" },
  { icon: KeyRound, name: "Cryptography" },
  { icon: Globe2, name: "Web Exploitation" },
  { icon: Code2, name: "Web Development" },
  { icon: Lock, name: "Digital Security" },
];

const achievements = [
  { icon: Award, title: "Cybersecurity Certifications" },
  { icon: Wrench, title: "Technical Workshops" },
  { icon: Flag, title: "Competitions & CTF Participation" },
  { icon: Trophy, title: "Academic Achievements" },
];

function LinkButton({ href, children, primary }: { href: string; children: ReactNode; primary?: boolean }) {
  const base = "inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium transition";
  if (!href)
    return (
      <span className={`${base} cursor-not-allowed border border-dashed border-border text-muted-foreground`} title="Link coming soon">
        {children}
        <span className="text-xs">(soon)</span>
      </span>
    );
  return (
    <a href={href} target="_blank" rel="noreferrer" className={`${base} ${primary ? "bg-navy text-navy-foreground hover:bg-navy-soft" : "border border-border hover:border-primary hover:text-primary"}`}>
      {children}
    </a>
  );
}

function Index() {
  return (
    <>
      <Navbar />
      <main>
        {/* Home */}
        <section id="home" className="relative overflow-hidden bg-hero text-navy-foreground">
          <div className="grid-lines absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
          <div className="relative mx-auto grid min-h-[100svh] max-w-6xl items-center gap-12 px-5 pb-16 pt-28 lg:grid-cols-[1.15fr_1fr]">
            <div>
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-navy-foreground/15 bg-navy-foreground/5 px-3.5 py-1.5 font-mono text-xs text-sky">
                <span className="h-1.5 w-1.5 rounded-full bg-sky animate-pulse-dot" /> BS Cyber Security · Air University
              </p>
              <p className="text-lg text-navy-foreground/70">Hello, I'm</p>
              <h1 className="mt-2 text-5xl font-bold sm:text-6xl lg:text-7xl">{profile.name}</h1>
              <p className="mt-4 font-display text-xl font-medium text-sky sm:text-2xl">{profile.title}</p>
              <p className="mt-6 max-w-xl leading-relaxed text-navy-foreground/75">
                I'm a Cyber Security student at Air University with a growing interest in digital security, web technologies, and programming. I'm passionate about exploring how systems work, understanding security vulnerabilities, and developing solutions that make the digital world safer.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#projects" className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 font-medium text-primary-foreground shadow-lift transition hover:-translate-y-0.5 hover:bg-primary/90">
                  Explore My Projects <ArrowRight className="h-4 w-4" />
                </a>
                <a href="#contact" className="inline-flex items-center gap-2 rounded-xl border border-navy-foreground/25 px-6 py-3.5 font-medium transition hover:bg-navy-foreground/10">
                  <Mail className="h-4 w-4" /> Contact Me
                </a>
              </div>
            </div>
            <HeroVisual />
          </div>
        </section>

        {/* About */}
        <Section id="about">
          <SectionHead eyebrow="01 · About Me" title="Curious about how systems work — and how to protect them." />
          <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
            <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
              <p>I'm <strong className="text-foreground">Rehab Fatima</strong>, a first-semester BS Cyber Security student at Air University, Islamabad. I'm passionate about technology, cybersecurity, and understanding the security challenges of the digital world.</p>
              <p>My interests include ethical hacking, cryptography, web development, and web exploitation. I enjoy exploring technical concepts, learning programming, and turning theoretical knowledge into practical projects.</p>
              <p>I'm continuously working to strengthen my technical foundation, improve my problem-solving abilities, and develop projects that demonstrate my growing cybersecurity knowledge.</p>
              <p className="flex items-center gap-2 text-base"><MapPin className="h-4 w-4 text-primary" /> Pakistan</p>
            </div>
            <div>
              <h3 className="mb-5 text-xl font-semibold text-navy">What Drives Me</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {drives.map(({ icon: Icon, title, text }) => (
                  <div key={title} className="rounded-2xl border border-border bg-card p-5 shadow-soft transition hover:-translate-y-1 hover:shadow-lift">
                    <Icon className="mb-3 h-6 w-6 text-primary" />
                    <p className="font-semibold">{title}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-14 rounded-2xl bg-accent p-6 sm:p-8">
            <p className="font-mono text-xs uppercase tracking-widest text-primary">Career Objective</p>
            <p className="mt-2 text-lg text-accent-foreground">To develop strong technical expertise, explore cybersecurity challenges, build practical security solutions, and gain professional experience in the technology industry.</p>
          </div>
        </Section>

        {/* Education */}
        <Section id="education" muted>
          <SectionHead eyebrow="02 · Education" title="Academic Journey" />
          <div className="relative border-l-2 border-primary/30 pl-8 sm:pl-10">
            <span className="absolute -left-[11px] top-2 h-5 w-5 rounded-full border-4 border-muted bg-primary" />
            <article className="rounded-2xl border border-border bg-card p-6 shadow-soft sm:p-8">
              <div className="grid gap-4 sm:flex sm:items-start sm:justify-between">
                <div className="flex min-w-0 gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-navy text-navy-foreground"><GraduationCap className="h-6 w-6" /></span>
                  <div className="min-w-0">
                    <h3 className="text-xl font-semibold text-navy">Bachelor of Science in Cyber Security</h3>
                    <p className="mt-1 text-muted-foreground">Air University · Main Campus, Islamabad</p>
                  </div>
                </div>
                <span className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-accent px-3 py-1 text-sm font-medium text-accent-foreground">
                  <span className="h-2 w-2 rounded-full bg-primary animate-pulse-dot" /> Currently Enrolled
                </span>
              </div>
              <dl className="mt-6 grid gap-4 border-t border-border pt-6 sm:grid-cols-3">
                {[["Degree", "BS Cyber Security"], ["Semester", "First Semester"], ["Campus", "Main Campus, Islamabad"]].map(([k, v]) => (
                  <div key={k}><dt className="text-xs uppercase tracking-wider text-muted-foreground">{k}</dt><dd className="mt-1 font-medium">{v}</dd></div>
                ))}
              </dl>
            </article>
          </div>
        </Section>

        {/* Skills */}
        <Section id="skills">
          <SectionHead eyebrow="03 · Technical Skills" title="Foundations I'm Building" intro="I'm at the beginning of my journey — these are skills I'm actively developing as a learner." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map(({ icon: Icon, name, text, group }) => (
              <div key={name} className="group rounded-2xl border border-border bg-card p-6 shadow-soft transition duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-lift">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-accent text-primary transition group-hover:bg-primary group-hover:text-primary-foreground"><Icon className="h-6 w-6" /></span>
                <p className="mt-5 text-xs text-muted-foreground">{group}</p>
                <h3 className="mt-1 text-lg font-semibold">{name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{text}</p>
                <div className="mt-5">
                  <div className="flex justify-between text-xs"><span className="font-medium text-primary">Beginner · Developing</span></div>
                  <div className="mt-2 h-1.5 rounded-full bg-muted"><div className="h-full w-1/4 rounded-full bg-primary" /></div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-16">
            <h3 className="mb-6 text-xl font-semibold text-navy">Areas of Interest</h3>
            <div className="flex flex-wrap gap-3">
              {interests.map(({ icon: Icon, name }) => (
                <span key={name} className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-2.5 text-sm font-medium text-secondary-foreground transition hover:border-primary hover:text-primary">
                  <Icon className="h-4 w-4" /> {name}
                </span>
              ))}
            </div>
          </div>
        </Section>

        {/* Projects */}
        <Section id="projects" muted>
          <SectionHead eyebrow="04 · Projects" title="Things I'm Building" intro="Hands-on projects where I apply what I learn about security, networking and code." />
          <div className="grid gap-6 lg:grid-cols-3">
            {projects.map((p, i) => (
              <article key={p.name} className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition duration-300 hover:-translate-y-1.5 hover:shadow-lift">
                <div className="relative overflow-hidden bg-navy px-6 py-7 text-navy-foreground">
                  <div className="grid-lines absolute inset-0 opacity-60" />
                  <div className="relative flex items-center justify-between">
                    <Terminal className="h-6 w-6 text-sky" />
                    <span className="font-mono text-xs text-navy-foreground/50">0{i + 1}</span>
                  </div>
                  <h3 className="relative mt-6 text-2xl font-bold">{p.name}</h3>
                  <p className="relative mt-1 font-mono text-xs text-sky">{p.category}</p>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  {p.tagline && <p className="font-semibold">{p.tagline}</p>}
                  {p.description.map((d) => <p key={d} className="mt-2 text-sm leading-relaxed text-muted-foreground">{d}</p>)}
                  {p.features && (
                    <ul className="mt-4 grid gap-1.5 text-sm">
                      {p.features.map((f) => <li key={f} className="flex gap-2"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{f}</li>)}
                    </ul>
                  )}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {p.tech.map((t) => <span key={t} className="rounded-md bg-accent px-2.5 py-1 font-mono text-xs text-accent-foreground">{t}</span>)}
                    {p.techNote && <span className="rounded-md border border-dashed border-primary/40 px-2.5 py-1 text-xs text-muted-foreground">{p.techNote}</span>}
                  </div>
                  <div className="mt-auto pt-6">
                    <p className="mb-4 text-sm">
                      <span className="text-muted-foreground">Status: </span>
                      <span className={p.statusIsPlaceholder ? "italic text-muted-foreground" : "font-medium text-primary"}>{p.status}</span>
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <LinkButton href={p.github} primary><Github className="h-4 w-4" /> GitHub</LinkButton>
                      {p.demo !== undefined && <LinkButton href={p.demo}><ExternalLink className="h-4 w-4" /> Live Demo</LinkButton>}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Section>

        {/* Achievements */}
        <Section id="achievements">
          <SectionHead eyebrow="05 · Certifications & Achievements" title="Milestones" intro="I'm currently building my technical foundation through university education, independent learning, and practical project development." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {achievements.map(({ icon: Icon, title }) => (
              <div key={title} className="rounded-2xl border border-dashed border-primary/30 bg-secondary/50 p-6 transition hover:border-primary hover:bg-secondary">
                <Icon className="h-7 w-7 text-primary" />
                <h3 className="mt-4 font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">To be added as earned.</p>
              </div>
            ))}
          </div>
        </Section>

        {/* Contact */}
        <Section id="contact" muted>
          <SectionHead eyebrow="06 · Contact" title="Let's Connect" intro="Open to internship opportunities, learning collaborations and conversations about cyber security." />
          <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
            <ul className="space-y-4">
              {[
                { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
                { icon: Github, label: "GitHub", value: profile.github, href: profile.github },
                { icon: Linkedin, label: "LinkedIn", value: profile.linkedin, href: profile.linkedin },
                { icon: Globe, label: "Netlify", value: profile.netlify, href: profile.netlify },
              ].map(({ icon: Icon, label, value, href }) => (
                <li key={label} className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-soft">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent text-primary"><Icon className="h-5 w-5" /></span>
                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">{label}</p>
                    {value ? (
                      <a href={href} className="block truncate font-medium hover:text-primary" {...(label !== "Email" ? { target: "_blank", rel: "noreferrer" } : {})}>{value}</a>
                    ) : (
                      <p className="italic text-muted-foreground">Coming soon</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
            <ContactForm />
          </div>
        </Section>
      </main>
      <footer className="bg-navy text-navy-foreground/70">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-8 text-sm sm:flex-row">
          <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <p className="font-mono text-xs text-sky">stay curious · stay secure</p>
        </div>
      </footer>
    </>
  );
}
