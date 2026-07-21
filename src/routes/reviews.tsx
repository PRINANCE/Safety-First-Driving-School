import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { Star, Quote } from "lucide-react";

export const Route = createFileRoute("/reviews")({
  component: ReviewsPage,
  head: () => ({
    meta: [
      { title: "Reviews | Safety First Driving School Cape Town" },
      {
        name: "description",
        content:
          "Read what learners say about Safety First Driving School and leave your own review and rating.",
      },
    ],
  }),
});

type Review = {
  id: string;
  name: string;
  rating: number;
  text: string;
  date: string;
};

const STORAGE_KEY = "sfds_reviews_v2";

const seedReviews: Review[] = [
  {
    id: "seed-1",
    name: "Zinhle M.",
    rating: 5,
    text: "Passed my Code 8 first time! Instructor was calm and patient — even in Cape Town traffic.",
    date: "2026-03-14",
  },
];

function loadReviews(): Review[] {
  if (typeof window === "undefined") return seedReviews;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return seedReviews;
    const parsed = JSON.parse(raw) as Review[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : seedReviews;
  } catch {
    return seedReviews;
  }
}

function ReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>(seedReviews);
  const [hydrated, setHydrated] = useState(false);
  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [hover, setHover] = useState(0);
  const [text, setText] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setReviews(loadReviews());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
  }, [reviews, hydrated]);

  const avg =
    reviews.length === 0
      ? 0
      : Math.round((reviews.reduce((s, r) => s + r.rating, 0) / reviews.length) * 10) / 10;

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim() || !text.trim() || rating < 1) return;
    const newReview: Review = {
      id: `r-${Date.now()}`,
      name: name.trim().slice(0, 60),
      rating,
      text: text.trim().slice(0, 500),
      date: new Date().toISOString().slice(0, 10),
    };
    setReviews((prev) => [newReview, ...prev]);
    setName("");
    setText("");
    setRating(5);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  }

  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-green">
            Reviews & Ratings
          </span>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-brand-navy">
            What learners say about us
          </h1>
          <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand-green-soft border border-brand-green/20 px-4 py-2">
            <Stars value={Math.round(avg)} />
            <span className="text-sm font-bold text-brand-navy">
              {avg.toFixed(1)} / 5
            </span>
            <span className="text-xs text-muted-foreground">
              · {reviews.length} review{reviews.length === 1 ? "" : "s"}
            </span>
          </div>
        </div>

        <div className="mt-10 grid lg:grid-cols-2 gap-6">
          {/* Leave a review */}
          <form
            onSubmit={onSubmit}
            className="rounded-3xl border border-border bg-white p-6 sm:p-8 shadow-sm space-y-4"
          >
            <h2 className="text-xl font-extrabold text-brand-navy">
              Leave a review
            </h2>
            <p className="text-sm text-muted-foreground">
              Rate your experience and let others know what to expect.
            </p>

            <div>
              <span className="text-sm font-semibold text-brand-navy">
                Your rating
              </span>
              <div className="mt-1.5 flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((n) => {
                  const active = (hover || rating) >= n;
                  return (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setRating(n)}
                      onMouseEnter={() => setHover(n)}
                      onMouseLeave={() => setHover(0)}
                      aria-label={`Rate ${n} star${n === 1 ? "" : "s"}`}
                      className="p-1"
                    >
                      <Star
                        className={`h-7 w-7 transition ${
                          active
                            ? "fill-brand-green text-brand-green"
                            : "text-muted-foreground"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            <label className="block">
              <span className="text-sm font-semibold text-brand-navy">
                Your name
              </span>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={60}
                className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-green"
                placeholder="e.g. Thandi N."
                required
              />
            </label>

            <label className="block">
              <span className="text-sm font-semibold text-brand-navy">
                Your review
              </span>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                rows={4}
                maxLength={500}
                className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-green resize-none"
                placeholder="How was your experience with Safety First?"
                required
              />
            </label>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-brand-green hover:bg-brand-green-dark text-white px-6 py-3 font-semibold shadow-lg shadow-brand-green/20 transition"
            >
              Post my review
            </button>
            {submitted && (
              <p className="text-sm text-brand-green font-semibold">
                Thanks! Your review has been added.
              </p>
            )}
          </form>

          {/* List */}
          <div className="space-y-4">
            {reviews.map((r) => (
              <article
                key={r.id}
                className="rounded-2xl border border-border bg-white p-5 shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="font-bold text-brand-navy">{r.name}</div>
                    <div className="text-xs text-muted-foreground">{r.date}</div>
                  </div>
                  <Stars value={r.rating} />
                </div>
                <div className="mt-3 flex gap-2 text-muted-foreground text-sm">
                  <Quote className="h-4 w-4 shrink-0 text-brand-green mt-0.5" />
                  <p>{r.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Stars({ value }: { value: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          className={`h-4 w-4 ${
            n <= value
              ? "fill-brand-green text-brand-green"
              : "text-muted-foreground/40"
          }`}
        />
      ))}
    </div>
  );
}
