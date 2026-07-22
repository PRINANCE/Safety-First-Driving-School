import { createFileRoute } from "@tanstack/react-router";
import { Car, Check, ArrowRight, Settings2 } from "lucide-react";

import carExterior from "@/assets/car-exterior.jpg";
import interior1 from "@/assets/car-interior-1.jpg";
import interior2 from "@/assets/car-interior-2.jpg";



export const Route = createFileRoute("/lessons")({
  component: LessonsPage,
  head: () => ({
    meta: [
      { title: "Code 8 Driving Lessons | Safety First Cape Town" },
      {
        name: "description",
        content:
          "Honest, transparent pricing for Code 8 driving lessons in Cape Town. 1 lesson = 1 hour with a qualified instructor.",
      },
    ],
  }),
});

const lessonPackages = [
  { count: "1", label: "Lesson", price: "R250", note: "1 hour", popular: false },
  { count: "5", label: "Lessons", price: "R1 200", note: "Save R50", popular: false },
  { count: "10", label: "Lessons", price: "R2 400", note: "Most booked", popular: true },
  { count: "15", label: "Lessons", price: "R3 650", note: "Best value", popular: false },
];

function LessonsPage() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-green">
            Code 8 Lessons
          </span>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-brand-navy">
            Learn to drive with confidence
          </h1>
          <p className="mt-3 text-muted-foreground">
            Straight, honest pricing. Pick the package that fits your goal — every
            lesson is a full hour with a qualified instructor.
          </p>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {lessonPackages.map((p) => (
            <div
              key={p.count}
              className={`relative rounded-2xl border p-6 flex flex-col items-center text-center transition hover:-translate-y-1 hover:shadow-xl ${
                p.popular
                  ? "bg-brand-navy text-white border-brand-navy shadow-xl"
                  : "bg-white text-brand-navy border-border"
              }`}
            >
              {p.popular && (
                <span className="absolute -top-3 rounded-full bg-brand-green text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1">
                  Most popular
                </span>
              )}
              <div
                className={`grid place-items-center h-12 w-12 rounded-full mb-4 ${
                  p.popular ? "bg-white/10" : "bg-brand-green-soft"
                }`}
              >
                <Car className="h-6 w-6 text-brand-green" />
              </div>
              <div className="text-4xl font-black leading-none">{p.count}</div>
              <div
                className={`text-xs uppercase tracking-widest mt-1 ${
                  p.popular ? "text-white/70" : "text-muted-foreground"
                }`}
              >
                {p.label}
              </div>
              <div className="mt-4 h-px w-10 bg-brand-green" />
              <div className="mt-4 text-3xl font-extrabold text-brand-green">
                {p.price}
              </div>
              <div
                className={`text-xs mt-1 ${
                  p.popular ? "text-white/70" : "text-muted-foreground"
                }`}
              >
                {p.note}
              </div>
              <a
                href={`/book?package=${encodeURIComponent(`${p.count} ${p.label} - ${p.price}`)}`}
                className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition ${
                  p.popular
                    ? "bg-brand-green hover:bg-brand-green-dark text-white"
                    : "bg-brand-navy hover:bg-brand-navy-deep text-white"
                }`}
              >
                Book this <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          ))}
        </div>

        {/* Car hire */}
        <div className="mt-8 rounded-2xl bg-brand-green-soft border border-brand-green/20 p-6 sm:p-7 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="grid place-items-center h-12 w-12 rounded-full bg-brand-green text-white">
              <Car className="h-6 w-6" />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-brand-green-dark">
                Test day
              </div>
              <div className="text-lg font-extrabold text-brand-navy">
                Car Hire for your Driver's Test
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-2xl font-black text-brand-green">R800</div>
            <a
              href="/book?package=Car+Hire+for+Driver%27s+Test+-+R800"
              className="inline-flex items-center gap-2 rounded-full bg-brand-navy hover:bg-brand-navy-deep text-white px-5 py-2.5 text-sm font-semibold"
            >
              Reserve car <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-10 rounded-2xl border border-border p-6 bg-white">
          <div className="flex items-start gap-3">
            <Check className="h-5 w-5 mt-0.5 text-brand-green" strokeWidth={3} />
            <p className="text-sm text-muted-foreground">
              1 lesson = 1 hour · No refunds after purchase, but you have 2 months
              to complete your lessons · We never accept bribes.
            </p>
          </div>
        </div>

        {/* Our Car */}
        <div className="mt-16">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-green">
              Fresh off the lot
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-brand-navy">
              Learn in our brand-new 2026 fleet
            </h2>
            <p className="mt-3 text-muted-foreground">
              A 2026 model Toyota — modern, smooth, and exactly what you'll be trained and tested in.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand-navy text-white px-4 py-1.5 text-xs font-bold uppercase tracking-widest">
              <Settings2 className="h-3.5 w-3.5 text-brand-green" />
              Manual transmission only
            </div>
          </div>

          <div className="mt-8 grid md:grid-cols-2 gap-5">
            <div className="rounded-2xl overflow-hidden border border-border bg-white shadow-sm md:row-span-2">
              <img
                src={carExterior}
                alt="Safety First Driving School branded Toyota parked in Plein Residence, Cape Town"
                className="w-full h-full object-cover aspect-[4/3] md:aspect-auto"
              />
              <div className="p-5">
                <div className="text-xs font-bold uppercase tracking-widest text-brand-green">Exterior</div>
                <div className="text-lg font-extrabold text-brand-navy">2026 model, ready to roll</div>
                <p className="mt-1 text-sm text-muted-foreground">
                  Brand new for 2026 — sharp, reliable, and built for confident learners.
                </p>
              </div>
            </div>

            {[
              { src: interior1, title: "Modern tech, zero stress", note: "Clean, intuitive dashboard so you focus on the road, not the buttons.", label: "Interior" },
              { src: interior2, title: "Smooth from the start", note: "A brand-new manual cabin that gives you the real feel, lesson after lesson.", label: "Exterior" },
            ].map((slot) => (
              <div key={slot.title} className="rounded-2xl overflow-hidden border border-border bg-white shadow-sm">
                <img src={slot.src} alt={slot.title} className="w-full aspect-[4/3] object-cover" />
                <div className="p-5">
                  <div className="text-xs font-bold uppercase tracking-widest text-brand-green">{slot.label}</div>
                  <div className="text-lg font-extrabold text-brand-navy">{slot.title}</div>
                  <p className="mt-1 text-sm text-muted-foreground">{slot.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

