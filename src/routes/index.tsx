import { createFileRoute, Link } from "@tanstack/react-router";
import {
  MessageCircle,
  ShieldCheck,
  Check,
  ArrowRight,
  MapPin,
  Award,
  HeartHandshake,
  Users,
  Car,
  BookOpen,
} from "lucide-react";
import heroCar from "@/assets/hero-car.jpg";
import { DEFAULT_WA_MESSAGE, WHATSAPP_DISPLAY, waLink } from "@/lib/site";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      { title: "Safety First Driving School | Code 8 Lessons in Cape Town" },
      {
        name: "description",
        content:
          "Safe today, confident tomorrow. Code 8 driving lessons, learner's assistance and test-day car hire in Cape Town.",
      },
    ],
  }),
});

const highlights = [
  { icon: Award, title: "Professional Instruction" },
  { icon: HeartHandshake, title: "Patient Trainers" },
  { icon: ShieldCheck, title: "Defensive Driving" },
  { icon: Users, title: "Road Safety Focus" },
];

const quickLinks = [
  {
    to: "/lessons" as const,
    icon: Car,
    title: "Code 8 Lessons",
    text: "From R250 per hour. Packages of 1, 5, 10 or 15 lessons + test-day car hire.",
  },
  {
    to: "/learners" as const,
    icon: BookOpen,
    title: "Learner's Assistance",
    text: "Study material with guaranteed pass, or full-care service from R600.",
  },
  {
    to: "/book" as const,
    icon: MessageCircle,
    title: "Book Instantly",
    text: "Fill in your details and we'll get your first lesson on the calendar via WhatsApp.",
  },
];

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-brand-navy text-white">
        <div
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle at 20% 20%, white 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
        />
        <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-14 pb-20 sm:pt-20 sm:pb-28 grid lg:grid-cols-2 gap-10 items-center relative">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-xs font-medium tracking-wide">
              <ShieldCheck className="h-3.5 w-3.5 text-brand-green" />
              Code 8 Driving School · Cape Town
            </span>
            <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.05] tracking-tight">
              Safe today,
              <br />
              <span className="text-brand-green">confident tomorrow.</span>
            </h1>
            <p className="mt-5 max-w-lg text-white/75 text-lg">
              Get your driver's licence without the stress. Professional
              instructors, patient training and test-day car hire — all in one
              place.
            </p>

            <ul className="mt-6 grid sm:grid-cols-2 gap-y-2 gap-x-6 text-sm text-white/90">
              {highlights.map((h) => (
                <li key={h.title} className="flex items-center gap-2">
                  <span className="grid place-items-center h-5 w-5 rounded-full bg-brand-green">
                    <Check className="h-3 w-3 text-white" strokeWidth={3} />
                  </span>
                  {h.title}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/book"
                className="inline-flex items-center gap-2 rounded-full bg-brand-green hover:bg-brand-green-dark px-6 py-3 font-semibold text-white shadow-lg shadow-brand-green/20 transition"
              >
                <MessageCircle className="h-5 w-5" /> Book a Lesson
              </Link>
              <a
                href={waLink(DEFAULT_WA_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 px-6 py-3 font-semibold text-white transition"
              >
                WhatsApp us <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-8 flex items-center gap-2 text-sm text-white/70">
              <MapPin className="h-4 w-4 text-brand-green" />
              Plein Residence, Cape Town · {WHATSAPP_DISPLAY}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-6 bg-brand-green/20 blur-3xl rounded-full" aria-hidden />
            <div className="relative rounded-3xl overflow-hidden ring-1 ring-white/10 shadow-2xl">
              <img
                src={heroCar}
                alt="Safety First Driving School car in Cape Town"
                width={1600}
                height={1200}
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="absolute -bottom-5 -left-5 sm:-left-8 bg-white text-brand-navy rounded-2xl shadow-xl px-4 py-3 flex items-center gap-3">
              <div className="grid place-items-center h-10 w-10 rounded-full bg-brand-green text-white">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div className="text-sm">
                <div className="font-bold leading-tight">Code 8</div>
                <div className="text-xs text-muted-foreground">Drivers Licence</div>
              </div>
            </div>
          </div>
        </div>
        <svg
          className="block w-full text-background"
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          aria-hidden
        >
          <path fill="currentColor" d="M0 40 Q 360 100 720 40 T 1440 40 V80 H0 Z" />
        </svg>
      </section>

      {/* QUICK LINKS */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-green">
              What we do
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-brand-navy">
              Everything you need to get on the road
            </h2>
            <p className="mt-3 text-muted-foreground">
              Explore what we offer — or jump straight to booking your first lesson.
            </p>
          </div>

          <div className="mt-10 grid md:grid-cols-3 gap-5">
            {quickLinks.map((q) => (
              <Link
                key={q.to}
                to={q.to}
                className="group rounded-2xl border border-border bg-white p-6 hover:border-brand-green hover:-translate-y-1 hover:shadow-xl transition"
              >
                <div className="grid place-items-center h-12 w-12 rounded-full bg-brand-green-soft text-brand-green">
                  <q.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-xl font-extrabold text-brand-navy">
                  {q.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">{q.text}</p>
                <div className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-green">
                  Learn more{" "}
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BAND */}
      <section className="pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="rounded-3xl bg-brand-navy-deep text-white p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
            <div
              className="absolute inset-0 opacity-10 pointer-events-none"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 80% 30%, var(--brand-green) 0px, transparent 40%)",
              }}
            />
            <div className="relative">
              <div className="text-xs font-bold uppercase tracking-widest text-brand-green">
                Ready when you are
              </div>
              <h3 className="mt-2 text-2xl sm:text-3xl font-extrabold">
                Book your first lesson today.
              </h3>
              <p className="mt-2 text-white/70 max-w-md">
                Tell us your preferred package and date — we'll confirm on WhatsApp
                within the hour.
              </p>
            </div>
            <Link
              to="/book"
              className="relative inline-flex items-center gap-2 rounded-full bg-brand-green hover:bg-brand-green-dark px-6 py-3 font-semibold text-white shadow-lg shadow-brand-green/30 transition"
            >
              <MessageCircle className="h-5 w-5" /> Start Booking
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
