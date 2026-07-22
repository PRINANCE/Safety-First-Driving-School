import { createFileRoute } from "@tanstack/react-router";
import { Award, HeartHandshake, ShieldCheck, Users, Clock } from "lucide-react";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => ({
    meta: [
      { title: "Why Safety First | Cape Town Driving School" },
      {
        name: "description",
        content:
          "Patient, punctual and professional. A Cape Town driving school that actually cares if you pass.",
      },
    ],
  }),
});

const features = [
  {
    icon: Award,
    title: "Professional Instruction",
    text: "Registered Code 8 instructors who know the Cape Town test routes.",
  },
  {
    icon: HeartHandshake,
    title: "Patient & Friendly Trainers",
    text: "Zero judgement. We meet you at your level and build real confidence.",
  },
  {
    icon: ShieldCheck,
    title: "Defensive Driving Skills",
    text: "Learn to anticipate hazards — not just pass the test.",
  },
  {
    icon: Users,
    title: "Road Safety Focus",
    text: "Skills that keep you and your loved ones safe every day.",
  },
];

function AboutPage() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-brand-green">
              About & Why us
            </span>
            <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-brand-navy">
              A driving school that actually cares if you pass.
            </h1>

            <div className="mt-5 rounded-2xl bg-brand-green-soft border border-brand-green/20 p-5">
              <div className="text-xs font-bold uppercase tracking-widest text-brand-green-dark">
                A little about us
              </div>
              <p className="mt-2 text-sm text-brand-navy">
                Safety First Driving School is a small, family-run Code 8 school
                based in Plein Residence, Cape Town. We teach learners of all levels —
                from first-time drivers to nervous returners — with patience,
                honesty and a strong focus on real road safety, not just passing
                the test.
              </p>
            </div>

            <p className="mt-5 text-muted-foreground">
              We built Safety First because too many learners in Cape Town waste
              money on lessons that don't stick. Our instructors are patient,
              punctual and focused on getting you road-ready — not just
              test-ready.
            </p>
            <div className="mt-8 grid sm:grid-cols-2 gap-5">
              {features.map((f) => (
                <div
                  key={f.title}
                  className="rounded-2xl border border-border p-5 bg-white hover:border-brand-green transition"
                >
                  <div className="grid place-items-center h-10 w-10 rounded-full bg-brand-green-soft text-brand-green">
                    <f.icon className="h-5 w-5" />
                  </div>
                  <div className="mt-3 font-bold text-brand-navy">{f.title}</div>
                  <p className="mt-1 text-sm text-muted-foreground">{f.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { k: "Code 8", v: "Fully qualified" },
              { k: "5★", v: "Rated by students" },
            ].map((s) => (
              <div
                key={s.v}
                className="rounded-2xl bg-brand-navy text-white p-6 text-center"
              >
                <div className="text-3xl font-black text-brand-green">{s.k}</div>
                <div className="text-xs uppercase tracking-widest mt-2 text-white/70">
                  {s.v}
                </div>
              </div>
            ))}
            <div className="col-span-2 rounded-2xl bg-brand-green-soft border border-brand-green/20 p-6">
              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-brand-green mt-1" />
                <div>
                  <div className="font-bold text-brand-navy">
                    Flexible hours, honest promises
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    1 lesson = 1 hour. No refunds after purchase — but you have
                    2 months to complete your lessons. And we never accept
                    bribes: we promote honesty, integrity and road safety.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
