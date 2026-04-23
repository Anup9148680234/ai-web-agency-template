import {
  ArrowUpRight,
  BarChart3,
  Palette,
  Play,
  Shield,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { BlurText } from "@/components/blur-text";
import { VideoCrossfadeBackground } from "@/components/video-crossfade-background";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import featureOne from "@/assets/thesilkshake.gif";
import featureTwo from "@/assets/antigravity.gif";
import logoIcon from "@/assets/logo-icon.png";

const heroVideo =
  "https://assets.mixkit.co/videos/26770/26770-720.mp4";
const startVideo =
  "https://stream.mux.com/9JXDljEVWYwWu01PUkAemafDugK89o01BR6zqJ3aS9u00A.m3u8";
const statsVideo =
  "https://stream.mux.com/NcU3HlHeF7CUL86azTTzpy3Tlb00d6iF3BmCdFslMJYM.m3u8";
const ctaVideo =
  "https://assets.mixkit.co/videos/8468/8468-720.mp4";

const partners = ["Stripe", "Vercel", "Linear", "Notion", "Figma"];

const navItems = ["Home", "Services", "Work", "Process", "Pricing"];

const featureRows = [
  {
    title: "Designed to convert. Built to perform.",
    body: "Every pixel is intentional. Our AI studies what works across thousands of top sites, then builds yours to outperform them all.",
    cta: "Learn more",
    image: featureOne,
  },
  {
    title: "It gets smarter. Automatically.",
    body: "Your site evolves on its own. AI monitors every click, scroll, and conversion, then optimizes in real time. No manual updates. Ever.",
    cta: "See how it works",
    image: featureTwo,
  },
];

const reasons = [
  {
    icon: Zap,
    title: "Days, Not Months",
    body: "Concept to launch at a pace that redefines fast. Because waiting isn't a strategy.",
  },
  {
    icon: Palette,
    title: "Obsessively Crafted",
    body: "Every detail considered. Every element refined. Design so precise, it feels inevitable.",
  },
  {
    icon: BarChart3,
    title: "Built to Convert",
    body: "Layouts informed by data. Decisions backed by performance. Results you can measure.",
  },
  {
    icon: Shield,
    title: "Secure by Default",
    body: "Enterprise-grade protection comes standard. SSL, DDoS mitigation, compliance. All included.",
  },
];

const stats = [
  { value: "200+", label: "Sites launched" },
  { value: "98%", label: "Client satisfaction" },
  { value: "3.2x", label: "More conversions" },
  { value: "5 days", label: "Average delivery" },
];

const testimonials = [
  {
    quote:
      "A complete rebuild in five days. The result outperformed everything we'd spent months building before.",
    name: "Sarah Chen",
    role: "CEO, Luminary",
  },
  {
    quote:
      "Conversions up 4x. That's not a typo. The design just works differently when it's built on real data.",
    name: "Marcus Webb",
    role: "Head of Growth, Arcline",
  },
  {
    quote:
      "They didn't just design our site. They defined our brand. World-class doesn't begin to cover it.",
    name: "Elena Voss",
    role: "Brand Director, Helix",
  },
];

function SectionBadge({ children }: { children: React.ReactNode }) {
  return (
    <div className="liquid-glass inline-flex rounded-full px-3.5 py-1 text-xs font-medium text-white font-body">
      {children}
    </div>
  );
}

function SectionHeading({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={cn(
        "font-heading text-4xl italic tracking-tight text-white md:text-5xl lg:text-6xl leading-[0.9]",
        className,
      )}
    >
      {children}
    </h2>
  );
}

function FadeOverlay({ top = 200, bottom = 200 }: { top?: number; bottom?: number }) {
  return (
    <>
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-[1]"
        style={{ height: top, background: "linear-gradient(to bottom, black, transparent)" }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1]"
        style={{ height: bottom, background: "linear-gradient(to top, black, transparent)" }}
      />
    </>
  );
}

export default function App() {
  return (
    <div className="bg-black text-foreground">
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <div className="relative bg-black">
          <StartSection />
          <FeaturesChess />
          <FeaturesGrid />
          <StatsSection />
          <TestimonialsSection />
          <CtaFooter />
        </div>
      </main>
    </div>
  );
}

function Navbar() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -16, filter: "blur(8px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="fixed left-0 right-0 top-4 z-50 px-8 py-3 lg:px-16"
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between">
        <a href="#home" className="liquid-glass flex h-14 w-14 items-center justify-center rounded-full">
          <img src={logoIcon} alt="Studio logo" className="h-12 w-12 rounded-full object-cover" />
        </a>
        <div className="hidden md:flex items-center gap-2 liquid-glass rounded-full px-1.5 py-1">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="px-3 py-2 text-sm font-medium text-foreground/90 font-body transition-colors hover:text-white"
            >
              {item}
            </a>
          ))}
          <a
            href="#contact"
            className="inline-flex items-center gap-1 rounded-full bg-white px-3.5 py-1.5 text-sm text-black"
          >
            Get Started
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </motion.header>
  );
}

function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-visible px-6 pt-28 md:px-10 lg:px-16"
      style={{ minHeight: 1000 }}
    >
      <div className="relative mx-auto flex min-h-[1000px] max-w-7xl flex-col">
        <div className="absolute  inset-0 overflow-hidden rounded-[3rem]">
          <VideoCrossfadeBackground
            src={heroVideo}
            poster="/images/hero_bg.jpeg"
            className="z-0"
            videoClassName="left-0 -top-[10%] h-auto min-h-full w-full object-contain"
            overlayClassName="bg-black/5"
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 z-[1]"
            style={{ height: 300, background: "linear-gradient(to bottom, transparent, black)" }}
          />
        </div>

        <div className="relative z-10 flex min-h-[1000px] flex-col items-center px-4 pb-8 pt-[10px] text-center">
          <motion.div
            initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="liquid-glass inline-flex items-center gap-3 rounded-full px-1 py-1"
          >
            <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-black">
              New
            </span>
            <span className="pr-3 text-xs font-body text-white/85">
              Introducing AI-powered web design.
            </span>
          </motion.div>

          <BlurText
            text="The Website Your Brand Deserves"
            delay={0.1}
            stagger={0.1}
            direction="bottom"
            className="mt-8 max-w-4xl font-heading text-6xl italic leading-[0.8] tracking-[-4px] text-foreground md:text-7xl lg:text-[5.5rem]"
          />

          <motion.p
            initial={{ filter: "blur(10px)", opacity: 0, y: 20 }}
            animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="mt-8 max-w-xl text-sm font-body font-light leading-tight text-white md:text-base"
          >
            Stunning design. Blazing performance. Built by AI, refined by experts.
            This is web design, wildly reimagined.
          </motion.p>

          <motion.div
            initial={{ filter: "blur(10px)", opacity: 0, y: 20 }}
            animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.6 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <Button className="gap-2">
              Get Started
              <ArrowUpRight className="h-4 w-4" />
            </Button>
            <Button variant="ghost" className="gap-2 px-2 py-2 text-white">
              <Play className="h-4 w-4 fill-white text-white" />
              Watch the Film
            </Button>
          </motion.div>

          <div className="mt-auto w-full pb-8 pt-16">
            <div className="mx-auto flex max-w-6xl flex-col items-center gap-8">
              <div className="liquid-glass rounded-full px-4 py-2 text-xs font-body text-white/80">
                Trusted by the teams behind
              </div>
              <div className="flex flex-wrap items-center justify-center gap-12 md:gap-16">
                {partners.map((partner) => (
                  <span
                    key={partner}
                    className="font-heading text-2xl italic text-white md:text-3xl"
                  >
                    {partner}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StartSection() {
  return (
    <section id="process" className="relative isolate overflow-hidden px-6 py-24 md:px-10 lg:px-16">
      <VideoCrossfadeBackground
        src={startVideo}
        className="z-0"
        videoClassName="object-cover"
        overlayClassName="bg-black/45"
      />
      <FadeOverlay />
      <motion.div
        initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 mx-auto flex min-h-[500px] max-w-4xl flex-col items-center justify-center text-center"
      >
        <SectionBadge>How It Works</SectionBadge>
        <SectionHeading className="mt-6">You dream it. We ship it.</SectionHeading>
        <p className="mt-6 max-w-2xl text-sm font-body font-light text-white/60 md:text-base">
          Share your vision. Our AI handles the rest, wireframes, design, code,
          launch. All in days, not quarters.
        </p>
        <Button size="lg" className="mt-10 gap-2">
          Get Started
          <ArrowUpRight className="h-4 w-4" />
        </Button>
      </motion.div>
    </section>
  );
}

function FeaturesChess() {
  return (
    <section id="services" className="px-6 py-24 md:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <SectionBadge>Capabilities</SectionBadge>
          <SectionHeading className="mt-6">Pro features. Zero complexity.</SectionHeading>
        </div>

        <div className="mt-16 space-y-10">
          {featureRows.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 36, filter: "blur(8px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, delay: index * 0.08 }}
              className={cn(
                "grid items-center gap-8 rounded-[2rem] border border-white/10 bg-white/[0.02] p-4 md:p-8 lg:grid-cols-2",
                index % 2 === 1 && "lg:[&>*:first-child]:order-2",
              )}
            >
              <div className="px-4 py-6 md:px-6">
                <h3 className="max-w-md font-heading text-3xl italic leading-[0.95] text-white md:text-4xl">
                  {feature.title}
                </h3>
                <p className="mt-5 max-w-md text-sm font-body font-light leading-relaxed text-white/65 md:text-base">
                  {feature.body}
                </p>
                <Button className="mt-8 gap-2">
                  {feature.cta}
                  <ArrowUpRight className="h-4 w-4" />
                </Button>
              </div>
              <div className="liquid-glass overflow-hidden rounded-2xl">
                <img
                  src={feature.image}
                  alt={feature.title}
                  className="h-[340px] w-full object-cover md:h-[420px]"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturesGrid() {
  return (
    <section id="work" className="px-6 py-24 md:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <SectionBadge>Why Us</SectionBadge>
          <SectionHeading className="mt-6">The difference is everything.</SectionHeading>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {reasons.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: index * 0.08 }}
                className="liquid-glass rounded-2xl p-6"
              >
                <div className="liquid-glass-strong flex h-10 w-10 items-center justify-center rounded-full">
                  <Icon className="h-4 w-4 text-white" />
                </div>
                <h3 className="mt-8 font-body text-lg font-medium text-white">{item.title}</h3>
                <p className="mt-3 text-sm font-body font-light leading-relaxed text-white/60">
                  {item.body}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function StatsSection() {
  return (
    <section id="pricing" className="relative isolate overflow-hidden px-6 py-24 md:px-10 lg:px-16">
      <VideoCrossfadeBackground
        src={statsVideo}
        className="z-0"
        videoClassName="object-cover [filter:saturate(0)]"
        overlayClassName="bg-black/55"
      />
      <FadeOverlay />
      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
          className="liquid-glass mx-auto rounded-3xl p-12 md:p-16"
        >
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label}>
                <div className="font-heading text-4xl italic text-white md:text-5xl lg:text-6xl">
                  {stat.value}
                </div>
                <div className="mt-3 text-sm font-body font-light text-white/60">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section className="px-6 py-24 md:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <SectionBadge>What They Say</SectionBadge>
          <SectionHeading className="mt-6">Don't take our word for it.</SectionHeading>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.article
              key={item.name}
              initial={{ opacity: 0, y: 26, filter: "blur(8px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: index * 0.08 }}
              className="liquid-glass rounded-2xl p-8"
            >
              <p className="text-sm italic leading-relaxed text-white/80 font-body font-light">
                "{item.quote}"
              </p>
              <div className="mt-8">
                <div className="text-sm font-body font-medium text-white">{item.name}</div>
                <div className="text-xs font-body font-light text-white/50">{item.role}</div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CtaFooter() {
  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden px-6 pb-10 pt-24 md:px-10 lg:px-16"
    >
      <VideoCrossfadeBackground
        src={ctaVideo}
        className="z-0"
        videoClassName="object-cover"
        overlayClassName="bg-black/55"
      />
      <FadeOverlay />
      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 28, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="flex min-h-[700px] flex-col items-center justify-center text-center"
        >
          <SectionHeading className="max-w-4xl text-5xl md:text-6xl lg:text-7xl leading-[0.85]">
            Your next website starts here.
          </SectionHeading>
          <p className="mt-6 max-w-2xl text-sm font-body font-light text-white/65 md:text-base">
            Book a free strategy call. See what AI-powered design can do. No
            commitment, no pressure. Just possibilities.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button size="lg" className="gap-2">
              Book a Call
              <ArrowUpRight className="h-4 w-4" />
            </Button>
            <Button variant="secondary" size="lg">
              View Pricing
            </Button>
          </div>
        </motion.div>

        <footer className="mt-10 border-t border-white/10 pt-8">
          <div className="flex flex-col gap-4 text-center md:flex-row md:items-center md:justify-between md:text-left">
            <p className="text-xs text-white/40 font-body">
              (c) 2026 Studio. All rights reserved.
            </p>
            <div className="flex items-center justify-center gap-6 md:justify-end">
              {["Privacy", "Terms", "Contact"].map((item) => (
                <a key={item} href="#contact" className="text-xs text-white/40 font-body hover:text-white/70">
                  {item}
                </a>
              ))}
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
}
