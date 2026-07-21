import { createFileRoute } from "@tanstack/react-router";
import { BookOpen, Camera, Car, Check, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/learners")({
  component: LearnersPage,
  head: () => ({
    meta: [
      { title: "Learner's Licence Assistance | Safety First Cape Town" },
      {
        name: "description",
        content:
          "K53 study material with guaranteed pass, or a full-care service that handles booking, pictures and transport.",
      },
    ],
  }),
});

function LearnersPage() {
  return (
    <section className="py-16 sm:py-20 bg-brand-navy text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-green">
            Learner's Assistance
          </span>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold">
            We make your learner's journey easier
          </h1>
          <p className="mt-3 text-white/70">
            Skip the queues, the guesswork and the wasted trips. Choose the level
            of help you need — we handle the rest.
          </p>
        </div>

        <div className="mt-12 grid md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-white text-brand-navy p-8 shadow-xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-brand-navy text-white px-3 py-1 text-[10px] font-bold uppercase tracking-widest">
              Option 1
            </div>
            <div className="mt-5 flex items-center gap-3">
              <div className="grid place-items-center h-12 w-12 rounded-full bg-brand-green-soft text-brand-green">
                <BookOpen className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-extrabold">
                Study Material
                <span className="block text-sm font-semibold text-brand-green">
                  With guaranteed pass
                </span>
              </h3>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              Focused, up-to-date study material for the K53 learner's test. Complete
              the requirements and your pass is guaranteed.
            </p>
            <div className="mt-6 flex items-end justify-between">
              <div className="text-4xl font-black text-brand-green">R600</div>
              <div className="text-xs uppercase tracking-widest font-bold text-brand-navy">
                Pass with confidence
              </div>
            </div>
            <a
              href="/book?package=Learner%27s+Option+1+-+Study+Material+R600"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-navy hover:bg-brand-navy-deep text-white px-4 py-3 text-sm font-semibold"
            >
              Choose Option 1 <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="rounded-2xl bg-white text-brand-navy p-8 shadow-xl ring-2 ring-brand-green">
            <div className="inline-flex items-center gap-2 rounded-full bg-brand-green text-white px-3 py-1 text-[10px] font-bold uppercase tracking-widest">
              Option 2 · Full Care
            </div>
            <div className="mt-5 flex items-center gap-3">
              <div className="flex -space-x-2">
                <div className="grid place-items-center h-10 w-10 rounded-full bg-brand-green-soft text-brand-green ring-2 ring-white">
                  <BookOpen className="h-5 w-5" />
                </div>
                <div className="grid place-items-center h-10 w-10 rounded-full bg-brand-green-soft text-brand-green ring-2 ring-white">
                  <Camera className="h-5 w-5" />
                </div>
                <div className="grid place-items-center h-10 w-10 rounded-full bg-brand-green-soft text-brand-green ring-2 ring-white">
                  <Car className="h-5 w-5" />
                </div>
              </div>
              <h3 className="text-xl font-extrabold">We take care of it</h3>
            </div>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              {[
                "Study material with guaranteed pass",
                "Booking fee & test-day pictures sorted",
                "We drive you to & from the traffic department",
              ].map((t) => (
                <li key={t} className="flex items-start gap-2">
                  <Check className="h-4 w-4 mt-0.5 text-brand-green" strokeWidth={3} />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex items-end justify-between">
              <div className="text-4xl font-black text-brand-green">R1 000</div>
              <div className="text-xs uppercase tracking-widest font-bold text-brand-navy">
                Zero stress
              </div>
            </div>
            <a
              href="/book?package=Learner%27s+Option+2+-+Full+Care+R1000"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-green hover:bg-brand-green-dark text-white px-4 py-3 text-sm font-semibold"
            >
              Choose Option 2 <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
