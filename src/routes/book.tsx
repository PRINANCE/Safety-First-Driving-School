import { createFileRoute, useSearch } from "@tanstack/react-router";
import { useMemo, useState, type FormEvent } from "react";
import { MessageCircle, ArrowRight, Check } from "lucide-react";
import { waLink } from "@/lib/site";

type BookSearch = { package?: string };

export const Route = createFileRoute("/book")({
  component: BookPage,
  validateSearch: (search: Record<string, unknown>): BookSearch => ({
    package: typeof search.package === "string" ? search.package : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Book a Lesson | Safety First Driving School" },
      {
        name: "description",
        content:
          "Choose your package, pick a date and we'll confirm your booking on WhatsApp within the hour.",
      },
    ],
  }),
});

type Option = { id: string; label: string; price: string };

const options: Option[] = [
  { id: "l1", label: "1 Driving Lesson", price: "R250" },
  { id: "l5", label: "5 Driving Lessons", price: "R1 200" },
  { id: "l10", label: "10 Driving Lessons", price: "R2 400" },
  { id: "l15", label: "15 Driving Lessons", price: "R3 650" },
  { id: "car", label: "Car Hire for Driver's Test", price: "R800" },
  { id: "le1", label: "Learner's Option 1 — Study Material", price: "R600" },
  { id: "le2", label: "Learner's Option 2 — Full Care", price: "R1 000" },
];

function matchIdFromPrefill(prefill: string | undefined): string[] {
  if (!prefill) return ["l10"];
  const found = options.find((o) => prefill.includes(o.label));
  return found ? [found.id] : ["l10"];
}

function BookPage() {
  const search = useSearch({ from: "/book" });

  const [name, setName] = useState("");
  const [surname, setSurname] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [selected, setSelected] = useState<string[]>(() =>
    matchIdFromPrefill(search.package),
  );
  const [date, setDate] = useState("");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const canSubmit = useMemo(
    () => name && surname && phone && address && selected.length > 0 && date,
    [name, surname, phone, address, selected, date],
  );

  function toggle(id: string) {
    setSelected((cur) =>
      cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id],
    );
  }

  function validate() {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = "Please enter your name";
    if (!surname.trim()) e.surname = "Please enter your surname";
    if (!/^[+0-9\s()-]{7,20}$/.test(phone.trim())) e.phone = "Enter a valid phone number";
    if (!address.trim()) e.address = "Please enter your address / suburb";
    if (selected.length === 0) e.pkg = "Please choose at least one service";
    if (!date) e.date = "Please choose a preferred date";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    if (!validate()) return;

    const chosen = options.filter((o) => selected.includes(o.id));
    const bullets = chosen.map((o) => `• ${o.label} — ${o.price}`).join("\n");

    const lines = [
      "*New Booking Request — Safety First Driving School*",
      "",
      `*Name:* ${name.trim()} ${surname.trim()}`,
      `*Phone:* ${phone.trim()}`,
      `*Address / Suburb:* ${address.trim()}`,
      `*Services / Packages:*`,
      bullets,
      `*Preferred date:* ${date}`,
      notes.trim() ? `*Notes:* ${notes.trim()}` : "",
      "",
      "Please confirm my booking. Thank you!",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(waLink(lines), "_blank", "noopener,noreferrer");
  }

  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-green">
            Book a Lesson
          </span>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-brand-navy">
            Reserve your spot in under a minute
          </h1>
          <p className="mt-3 text-muted-foreground">
            Fill in the form and tap <span className="font-semibold">Send via WhatsApp</span>.
            Your booking is sent straight to the owner for confirmation.
          </p>
        </div>

        <form
          onSubmit={onSubmit}
          className="mt-10 rounded-3xl border border-border bg-white p-6 sm:p-8 shadow-sm space-y-5"
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <Field label="Name" error={errors.name}>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                type="text"
                autoComplete="given-name"
                maxLength={60}
                className={inputCls}
                placeholder="Thandi"
              />
            </Field>
            <Field label="Surname" error={errors.surname}>
              <input
                value={surname}
                onChange={(e) => setSurname(e.target.value)}
                type="text"
                autoComplete="family-name"
                maxLength={60}
                className={inputCls}
                placeholder="Ndlovu"
              />
            </Field>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            <Field label="Phone number" error={errors.phone}>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                maxLength={20}
                className={inputCls}
                placeholder="068 123 4567"
              />
            </Field>
            <Field label="Preferred date" error={errors.date}>
              <input
                value={date}
                onChange={(e) => setDate(e.target.value)}
                type="date"
                min={new Date().toISOString().split("T")[0]}
                className={inputCls}
              />
            </Field>
          </div>

          <Field label="Address / Suburb" error={errors.address}>
            <input
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              type="text"
              autoComplete="street-address"
              maxLength={140}
              className={inputCls}
              placeholder="e.g. 12 Main Rd, Mowbray, Cape Town"
            />
          </Field>

          <div>
            <div className="flex items-baseline justify-between">
              <span className="text-sm font-semibold text-brand-navy">
                Choose your services / packages
              </span>
              <span className="text-xs text-muted-foreground">
                Tick one or more — e.g. 5 Lessons + Car Hire
              </span>
            </div>
            <div className="mt-2 grid sm:grid-cols-2 gap-2">
              {options.map((o) => {
                const checked = selected.includes(o.id);
                return (
                  <label
                    key={o.id}
                    className={`cursor-pointer rounded-xl border p-3 flex items-start gap-3 transition ${
                      checked
                        ? "border-brand-green bg-brand-green-soft"
                        : "border-input bg-background hover:border-brand-green/50"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggle(o.id)}
                      className="mt-1 h-4 w-4 accent-brand-green"
                    />
                    <span className="text-sm">
                      <span className="block font-semibold text-brand-navy">
                        {o.label}
                      </span>
                      <span className="text-brand-green font-bold">{o.price}</span>
                    </span>
                  </label>
                );
              })}
            </div>
            {errors.pkg && (
              <span className="mt-1 block text-xs text-destructive">{errors.pkg}</span>
            )}
          </div>

          <Field label="Anything else? (optional)">
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              maxLength={500}
              className={`${inputCls} resize-none`}
              placeholder="Tell us anything useful — beginner level, previous lessons, etc."
            />
          </Field>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={!canSubmit}
              className="inline-flex items-center gap-2 rounded-full bg-brand-green hover:bg-brand-green-dark disabled:opacity-60 disabled:cursor-not-allowed text-white px-6 py-3 font-semibold shadow-lg shadow-brand-green/20 transition"
            >
              <MessageCircle className="h-5 w-5" /> Send via WhatsApp
              <ArrowRight className="h-4 w-4" />
            </button>
            <p className="text-xs text-muted-foreground flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-brand-green" strokeWidth={3} />
              Your details go straight to the owner on WhatsApp.
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}

const inputCls =
  "w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-brand-navy placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand-green focus:border-brand-green transition";

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-brand-navy">{label}</span>
      <div className="mt-1.5">{children}</div>
      {error && <span className="mt-1 block text-xs text-destructive">{error}</span>}
    </label>
  );
}
