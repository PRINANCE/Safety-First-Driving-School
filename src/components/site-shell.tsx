import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { Menu, X, MessageCircle, MapPin, Phone, Facebook } from "lucide-react";
import logo from "@/assets/logo.png";
import { WHATSAPP_DISPLAY, WHATSAPP_NUMBER_INTL, DEFAULT_WA_MESSAGE, waLink } from "@/lib/site";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/lessons", label: "Lessons" },
  { to: "/learners", label: "Learner's Assist" },
  { to: "/about", label: "About & Why us" },
  { to: "/reviews", label: "Reviews" },
  { to: "/book", label: "Book a Lesson" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteShell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <header className="sticky top-0 z-40 backdrop-blur bg-background/85 border-b border-border">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <img src={logo} alt="Safety First Driving School" width={36} height={36} className="h-9 w-9" />
            <div className="leading-tight">
              <div className="text-brand-navy font-extrabold text-base sm:text-lg tracking-tight">
                Safety <span className="text-brand-green">first</span>
              </div>
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground -mt-0.5">
                driving school
              </div>
            </div>
          </Link>

          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex items-center justify-center h-10 w-10 rounded-full bg-brand-navy text-white hover:bg-brand-navy-deep transition"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Slide-in menu */}
      <div
        className={`fixed inset-0 z-50 transition ${open ? "pointer-events-auto" : "pointer-events-none"}`}
        aria-hidden={!open}
      >
        <div
          className={`absolute inset-0 bg-brand-navy-deep/70 backdrop-blur-sm transition-opacity ${open ? "opacity-100" : "opacity-0"}`}
          onClick={() => setOpen(false)}
        />
        <aside
          className={`absolute top-0 right-0 h-full w-[85%] max-w-sm bg-brand-navy text-white shadow-2xl transform transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}
        >
          <div className="flex items-center justify-between p-5 border-b border-white/10">
            <div className="flex items-center gap-2">
              <img src={logo} alt="" width={32} height={32} className="h-8 w-8" />
              <div className="font-extrabold">Menu</div>
            </div>
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="h-10 w-10 grid place-items-center rounded-full bg-white/10 hover:bg-white/15"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav className="p-4 flex flex-col">
            {navItems.map((n) => {
              const active = pathname === n.to;
              return (
                <Link
                  key={n.to}
                  to={n.to}
                  className={`px-4 py-3 rounded-xl text-base font-semibold flex items-center justify-between transition ${
                    active ? "bg-brand-green text-white" : "hover:bg-white/10"
                  }`}
                >
                  <span>{n.label}</span>
                  <span className="text-white/40 text-sm">→</span>
                </Link>
              );
            })}
          </nav>
          <div className="p-5 mt-2 border-t border-white/10 space-y-3 text-sm">
            <a
              href={waLink(DEFAULT_WA_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl bg-brand-green hover:bg-brand-green-dark px-4 py-3 font-semibold"
            >
              <MessageCircle className="h-5 w-5" /> WhatsApp {WHATSAPP_DISPLAY}
            </a>
            <a
              href={`tel:+${WHATSAPP_NUMBER_INTL}`}
              className="flex items-center gap-3 rounded-xl bg-white/10 hover:bg-white/15 px-4 py-3 font-semibold"
            >
              <Phone className="h-5 w-5 text-brand-green" /> Call {WHATSAPP_DISPLAY}
            </a>
            <div className="flex items-center gap-2 text-white/60 pt-2">
              <MapPin className="h-4 w-4 text-brand-green" /> Plein Residence, Cape Town
            </div>
          </div>
        </aside>
      </div>

      <main className="flex-1">{children}</main>

      <footer className="bg-brand-navy text-white/70 py-8 border-t border-white/5">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm">
          <div className="flex items-center gap-2">
            <img src={logo} alt="" width={24} height={24} className="h-6 w-6" />
            <span className="font-semibold text-white">Safety First Driving School</span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-white transition"
            >
              <Facebook className="h-4 w-4 text-brand-green" /> Facebook
            </a>
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-brand-green" /> Plein Residence, Cape Town
            </span>
          </div>
          <div>© {new Date().getFullYear()}</div>
        </div>
      </footer>
    </div>
  );
}
