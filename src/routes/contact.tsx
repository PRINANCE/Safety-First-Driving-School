import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle, Phone, MapPin, Facebook, ArrowRight } from "lucide-react";
import { DEFAULT_WA_MESSAGE, WHATSAPP_DISPLAY, WHATSAPP_NUMBER_INTL, waLink } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({
    meta: [
      { title: "Contact Safety First Driving School | Cape Town" },
      {
        name: "description",
        content:
          "Get in touch on WhatsApp or by phone. Safety First Driving School — Cape Town.",
      },
    ],
  }),
});

function ContactPage() {
  return (
    <section className="py-16 sm:py-20 bg-brand-navy-deep text-white">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-green">
            Get on the road
          </span>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold">
            Message us — we reply fast.
          </h1>
          <p className="mt-3 text-white/70">
            WhatsApp is the quickest way to reach us. We usually respond within
            the hour during working days.
          </p>
        </div>

        <div className="mt-10 grid md:grid-cols-2 gap-5">
          <a
            href={waLink(DEFAULT_WA_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl bg-brand-green hover:bg-brand-green-dark transition p-6 flex items-center gap-5"
          >
            <div className="grid place-items-center h-14 w-14 rounded-full bg-white/15">
              <MessageCircle className="h-7 w-7" />
            </div>
            <div className="flex-1">
              <div className="text-xs uppercase tracking-widest text-white/80">
                WhatsApp
              </div>
              <div className="text-2xl font-extrabold">{WHATSAPP_DISPLAY}</div>
            </div>
            <ArrowRight className="h-5 w-5 opacity-0 group-hover:opacity-100 transition" />
          </a>

          <a
            href={`tel:+${WHATSAPP_NUMBER_INTL}`}
            className="group rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition p-6 flex items-center gap-5"
          >
            <div className="grid place-items-center h-14 w-14 rounded-full bg-brand-green/20 text-brand-green">
              <Phone className="h-7 w-7" />
            </div>
            <div className="flex-1">
              <div className="text-xs uppercase tracking-widest text-white/60">
                Call us
              </div>
              <div className="text-2xl font-extrabold">{WHATSAPP_DISPLAY}</div>
            </div>
            <ArrowRight className="h-5 w-5 opacity-0 group-hover:opacity-100 transition" />
          </a>
        </div>

        <div className="mt-5 grid sm:grid-cols-2 gap-5 text-sm">
          <a
            href="https://www.facebook.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 p-5 flex items-center gap-3"
          >
            <Facebook className="h-5 w-5 text-brand-green" />
            <div>
              <div className="text-xs uppercase tracking-widest text-white/60">
                Facebook
              </div>
              <div className="font-semibold">Safety first Driving school</div>
            </div>
          </a>
          <div className="rounded-2xl bg-white/5 border border-white/10 p-5 flex items-center gap-3">
            <MapPin className="h-5 w-5 text-brand-green" />
            <div>
              <div className="text-xs uppercase tracking-widest text-white/60">
                Location
              </div>
              <div className="font-semibold">Plein Residence, Cape Town</div>
            </div>
          </div>
        </div>

        <p className="mt-10 text-center text-xs text-white/50">
          1 lesson = 1 hour · No refunds — 2 months to complete lessons · No
          bribes accepted. Honesty, integrity & road safety first.
        </p>
      </div>
    </section>
  );
}
 