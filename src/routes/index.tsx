import { createFileRoute } from "@tanstack/react-router";
import type { IconType } from "react-icons";
import { SiWordpress, SiElementor, SiHtml5, SiCss, SiJavascript, SiReact, SiAngular, SiPhp, SiMysql, SiNodedotjs, SiMongodb, SiWhatsapp, SiGmail, SiGoogleads, SiGoogleanalytics, SiGooglesearchconsole, SiGoogle, SiMeta, SiInstagram, SiYoutube, SiPinterest, SiPython } from "react-icons/si";
import cutout from "../assets/sabith-cutout.png";
import medafioD from "../assets/projects/medafio-desktop.png.asset.json";
import medafioM from "../assets/projects/medafio-mobile.png.asset.json";
import medafiaD from "../assets/projects/medafia-desktop.png.asset.json";
import medafiaM from "../assets/projects/medafia-mobile.png.asset.json";
import iracaeD from "../assets/projects/iracae-desktop.png.asset.json";
import iracaeM from "../assets/projects/iracae-mobile.png.asset.json";
import abagD from "../assets/projects/abag-desktop.png.asset.json";
import abagM from "../assets/projects/abag-mobile.png.asset.json";
import aaarmD from "../assets/projects/aaarm-desktop.png.asset.json";
import aaarmM from "../assets/projects/aaarm-mobile.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sabith Pc — Web Designer & Digital Marketer" },
      { name: "description", content: "Landing pages and digital marketing by Sabith Pc." },
    ],
  }),
  component: Index,
});

const projects = [
  { name: "Medafio", url: "medafio.com", d: medafioD.url, m: medafioM.url },
  { name: "Medafia", url: "medafia.com", d: medafiaD.url, m: medafiaM.url },
  { name: "Iracae", url: "iracae.com", d: iracaeD.url, m: iracaeM.url },
  { name: "Abag", url: "abag.online", d: abagD.url, m: abagM.url },
  { name: "AAARM", url: "aaarm.online", d: aaarmD.url, m: aaarmM.url },
];

const experience = [
  { role: "Web Developer & Digital Marketing", company: "Medafia Conferences", period: "04/2025 – Present", place: "Dubai, UAE",
    points: ["Website updates, maintenance and hosting server management", "SEO and content for event websites", "Social media: Instagram, Facebook, LinkedIn, X, Pinterest, YouTube, Google Business", "WhatsApp and email marketing campaigns", "Facebook Ads, Meta account management and reporting", "Lead tracking, reports and competitor analysis"] },
  { role: "MERN Stack Developer", company: "Luminar Technolab", period: "06/2023 – 12/2023", place: "India",
    points: ["Built and maintained web applications with the team", "Front-end and back-end development with React, Node.js and MongoDB"] },
];

const skills = [
  ["Web Development", ["WordPress", "Elementor", "HTML5", "CSS3", "JavaScript", "React", "Angular", "PHP"]],
  ["Digital Marketing", ["Social Media Marketing", "WhatsApp Marketing", "Email Marketing", "Google Ads", "Meta Ads", "SEO", "Google My Business", "Google Search Console", "Google Analytics", "Canva", "Content Creation"]],
  ["Website Management", ["Responsive Design", "Page Layout", "Content Management", "Hosting & Servers", "Troubleshooting"]],
  ["Technical", ["MySQL", "Python", "Java", "C / C++", "Node.js", "MongoDB"]],
] as const;

const tools: { name: string; icon: IconType; color: string }[] = [
  { name: "WhatsApp Marketing", icon: SiWhatsapp, color: "#25D366" },
  { name: "Email Marketing", icon: SiGmail, color: "#EA4335" },
  { name: "Google My Business", icon: SiGoogle, color: "#4285F4" },
  { name: "Search Console", icon: SiGooglesearchconsole, color: "#458CF5" },
  { name: "Google Analytics", icon: SiGoogleanalytics, color: "#E37400" },
  { name: "Google Ads", icon: SiGoogleads, color: "#4285F4" },
  { name: "Meta Ads", icon: SiMeta, color: "#0866FF" },
  { name: "Instagram", icon: SiInstagram, color: "#E4405F" },
  { name: "YouTube", icon: SiYoutube, color: "#FF0000" },
  { name: "Pinterest", icon: SiPinterest, color: "#E60023" },
  { name: "WordPress", icon: SiWordpress, color: "#3C9FD0" },
  { name: "Elementor", icon: SiElementor, color: "#E2498A" },
  { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
  { name: "CSS", icon: SiCss, color: "#2965F1" },
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "Angular", icon: SiAngular, color: "#DD0031" },
  { name: "PHP", icon: SiPhp, color: "#8892BF" },
  { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
  { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
  { name: "MySQL", icon: SiMysql, color: "#4479A1" },
  { name: "Python", icon: SiPython, color: "#3776AB" },
];

const services = [
  ["Web Design", "Landing pages and websites designed to look sharp and turn visitors into customers."],
  ["Digital Marketing", "Social media, Google & Meta ads, WhatsApp and email campaigns, SEO and analytics that bring the right people to your brand."],
  ["Conversion Focus", "Clear layouts, strong calls to action and fast pages on every device."],
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-20 border-b border-border bg-background/80 backdrop-blur-md">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <a href="#top" className="font-display text-lg font-semibold uppercase tracking-[0.25em]">Sabith</a>
          <div className="flex items-center gap-5 text-sm text-muted-foreground">
            <a href="#about" className="hidden hover:text-foreground sm:inline">About</a>
            <a href="#experience" className="hidden hover:text-foreground sm:inline">Experience</a>
            <a href="#work" className="hidden hover:text-foreground sm:inline">Work</a>
            <a href="#services" className="hidden hover:text-foreground sm:inline">Services</a>
            <a href="#contact" className="rounded-full bg-primary px-5 py-2 font-medium text-primary-foreground">Let's Talk</a>
          </div>
        </nav>
      </header>

      <section id="top" className="relative overflow-hidden bg-[radial-gradient(ellipse_at_top,var(--secondary),var(--background)_70%)]">
        <div className="relative mx-auto flex min-h-[640px] max-w-7xl flex-col justify-end px-5 pt-16 md:min-h-[820px]">
          <h1 aria-hidden className="pointer-events-none absolute inset-x-0 top-16 select-none text-center font-hero uppercase leading-[0.82] text-foreground md:top-20">
            <span className="block text-[26vw] md:text-[17rem]">Sabith</span>
          </h1>
          <img src={cutout} alt="Sabith Pc" width={1024} height={1280} className="relative z-10 mx-auto w-[85%] max-w-md md:max-w-xl" />
          <div className="absolute inset-x-0 bottom-0 z-20 h-72 bg-linear-to-t from-background via-background/80 to-transparent" />
          <div className="relative z-30 -mt-28 flex flex-col gap-6 pb-10 md:-mt-40 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">Design that converts. Marketing that grows.</p>
              <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight md:text-6xl">Sabith Pc</h2>
              <p className="mt-2 text-muted-foreground">Web Designer & Digital Marketer in Dubai, UAE</p>
            </div>
            <div className="flex gap-3">
              <a href="#work" className="rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground">View projects ↗</a>
              <a href="#contact" className="rounded-full border border-border bg-background/40 px-6 py-3 text-sm font-medium backdrop-blur-sm hover:border-foreground">Let's talk ↗</a>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-12 max-w-6xl px-5">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-4">
          {[["2+", "Years experience"], ["1.6", "Years in the GCC"], ["5+", "Live websites"], ["10+", "Marketing channels"]].map(([n, l]) => (
            <div key={l} className="bg-card p-6 text-center">
              <div className="font-display text-4xl font-semibold">{n}</div>
              <div className="mt-1 text-sm text-muted-foreground">{l}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-[1fr_2fr]">
        <h2 className="font-display text-4xl font-semibold md:text-5xl">About me</h2>
        <div className="space-y-4 text-lg text-muted-foreground">
          <p>I'm a BCA graduate with over two years of professional experience, including 1.6 years in the GCC and 6 months as a MERN stack developer.</p>
          <p>I build websites with WordPress, Elementor and React, and grow them with social media marketing, Google Ads and Meta Ads. I speak English, Malayalam and Tamil.</p>
        </div>
      </section>

      <section id="experience" className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="mb-10 font-display text-4xl font-semibold md:text-5xl">Experience</h2>
        <div className="space-y-6">
          {experience.map((e) => (
            <div key={e.company} className="grid gap-4 rounded-lg border border-border bg-card p-8 md:grid-cols-[1fr_2fr]">
              <div>
                <p className="text-sm text-muted-foreground">{e.period}</p>
                <h3 className="mt-2 font-display text-2xl font-semibold">{e.company}</h3>
                <p className="text-muted-foreground">{e.role} · {e.place}</p>
              </div>
              <ul className="space-y-2 text-muted-foreground">
                {e.points.map((pt) => (
                  <li key={pt} className="flex gap-3"><span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />{pt}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section id="work" className="mx-auto max-w-6xl px-5 py-16">
        <div className="mb-12 flex items-end justify-between gap-4">
          <h2 className="font-display text-4xl font-semibold md:text-5xl">Selected work</h2>
          <span className="font-display text-primary">0{projects.length}</span>
        </div>
        <div className="space-y-20">
          {projects.map((p, i) => (
            <article key={p.url}>
              <div className="mb-5 flex items-baseline justify-between gap-4 border-b border-border pb-4">
                <h3 className="font-display text-2xl font-bold md:text-3xl">
                  <span className="mr-3 text-muted-foreground">0{i + 1}</span>{p.name}
                </h3>
                <a href={`https://${p.url}`} target="_blank" rel="noreferrer" className="shrink-0 text-sm text-muted-foreground hover:text-primary">{p.url} ↗</a>
              </div>
              <div className="grid items-end gap-10 md:grid-cols-[1fr_auto]">
                <figure>
                  <div className="rounded-t-xl border-[10px] border-b-0 border-secondary bg-secondary">
                    <img src={p.d} alt={`${p.name} desktop landing page`} loading="lazy" width={1440} height={900} className="aspect-[16/10] w-full rounded-sm object-cover object-top" />
                  </div>
                  <div className="mx-auto h-3 w-[104%] -translate-x-[2%] rounded-b-xl bg-muted-foreground/30" />
                  <figcaption className="mt-4 text-center text-xs uppercase tracking-widest text-muted-foreground">Desktop view</figcaption>
                </figure>
                <figure className="mx-auto">
                  <div className="relative w-44 rounded-[2.2rem] border-[7px] border-secondary bg-secondary md:w-52">
                    <div className="absolute left-1/2 top-2 z-10 h-4 w-16 -translate-x-1/2 rounded-full bg-background" />
                    <img src={p.m} alt={`${p.name} mobile landing page`} loading="lazy" width={780} height={1688} className="aspect-[390/844] w-full rounded-[1.7rem] object-cover object-top" />
                  </div>
                  <figcaption className="mt-4 text-center text-xs uppercase tracking-widest text-muted-foreground">Mobile view</figcaption>
                </figure>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="services" className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="mb-10 font-display text-4xl font-semibold md:text-5xl">What I do</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {services.map(([t, d]) => (
            <div key={t} className="rounded-lg border border-border bg-card p-8 transition-colors hover:border-primary">
              <h3 className="font-display text-xl font-semibold">{t}</h3>
              <p className="mt-3 text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="mb-3 font-display text-4xl font-semibold md:text-5xl">Tools & skills</h2>
        <p className="mb-10 text-muted-foreground">Platforms I use every day for marketing and web development.</p>
        <div className="mb-8 grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">
          {tools.map(({ name, icon: Icon, color }) => (
            <div key={name} className="flex flex-col items-center gap-3 rounded-lg border border-border bg-card p-5 text-center transition-colors hover:border-foreground/40">
              <Icon className="h-8 w-8" style={{ color }} aria-hidden />
              <span className="text-xs text-muted-foreground">{name}</span>
            </div>
          ))}
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {skills.map(([t, list]) => (
            <div key={t} className="rounded-lg border border-border bg-card p-8">
              <h3 className="font-display text-xl font-semibold">{t}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {list.map((x) => <span key={x} className="rounded-md border border-border px-3 py-1 text-sm text-muted-foreground">{x}</span>)}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 rounded-lg border border-border bg-card p-8">
          <h3 className="font-display text-xl font-semibold">Education & certificates</h3>
          <p className="mt-3 text-muted-foreground"><span className="text-foreground">Bachelor of Computer Application</span> — Kannur University, 2020 – 2023</p>
          <p className="mt-2 text-muted-foreground">NACTET MERN Certificate · "OceanHarvest" Project Certification · Full Stack Developer Intern</p>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-5 py-20">
        <div className="rounded-lg border border-border bg-card px-6 py-14 text-center md:py-20">
          <h2 className="font-display text-4xl font-semibold md:text-5xl">Let's work together.</h2>
          <p className="mx-auto mt-4 max-w-md text-muted-foreground">Have a website or marketing project in mind? Get in touch.</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a href="mailto:sabithpc123@gmail.com" className="rounded-full bg-primary px-7 py-3 font-medium text-primary-foreground">sabithpc123@gmail.com</a>
            <a href="tel:+971547233175" className="rounded-full border border-border px-7 py-3 font-medium hover:border-primary">+971 54 723 3175</a>
            <a href="https://www.linkedin.com/in/sabith-pc-303770255" target="_blank" rel="noreferrer" className="rounded-full border border-border px-7 py-3 font-medium hover:border-primary">LinkedIn</a>
            <a href="https://wa.me/971547233175" target="_blank" rel="noreferrer" className="rounded-full border border-border px-7 py-3 font-medium hover:border-primary">WhatsApp</a>
          </div>
        </div>
      </section>

      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Sabith Pc
      </footer>
    </div>
  );
}
