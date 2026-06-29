import { Link } from "@tanstack/react-router";
import { Phone, Mail, MapPin, Clock, Facebook, Instagram } from "lucide-react";
import { NAV, SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="gradient-navy text-primary-foreground">
      <div className="container-prose py-20 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2 space-y-5">
          <div className="flex items-center gap-3">
            <div className="size-10 rounded-full bg-white/10 grid place-items-center font-display text-lg">
              A
            </div>
            <div>
              <div className="font-display text-xl tracking-tight">ALLDENT</div>
              <div className="text-[10px] uppercase tracking-[0.24em] opacity-70">
                Family Dental
              </div>
            </div>
          </div>
          <p className="text-sm leading-relaxed opacity-80 max-w-md">
            Complete dental care for healthy, beautiful smiles. Modern family dentistry
            with a personalized approach in Mississauga, Ontario.
          </p>
          <Link
            to="/book"
            className="inline-flex items-center rounded-full bg-gold text-gold-foreground px-6 py-3 text-sm font-medium hover:opacity-90 transition"
          >
            Book Appointment
          </Link>
          <div className="flex items-center gap-3 pt-2">
            <a href={SITE.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="size-9 grid place-items-center rounded-full border border-white/20 hover:bg-white/10 transition">
              <Facebook className="size-4" />
            </a>
            <a href={SITE.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="size-9 grid place-items-center rounded-full border border-white/20 hover:bg-white/10 transition">
              <Instagram className="size-4" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-display text-lg mb-4">Explore</h4>
          <ul className="space-y-2 text-sm opacity-80">
            {NAV.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="hover:opacity-100 hover:text-gold transition">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-lg mb-4">Visit us</h4>
          <ul className="space-y-3 text-sm opacity-90">
            <li className="flex items-start gap-3">
              <MapPin className="size-4 mt-0.5 opacity-80" />
              <span>{SITE.fullAddress}</span>
            </li>
            <li className="flex items-start gap-3">
              <Phone className="size-4 mt-0.5 opacity-80" />
              <a href={SITE.phoneHref}>{SITE.phone}</a>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="size-4 mt-0.5 opacity-80" />
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="size-4 mt-0.5 opacity-80" />
              <span>Mon–Fri, Sat by appt.</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-prose py-6 flex flex-wrap gap-3 justify-between text-xs opacity-70">
          <span>© {new Date().getFullYear()} ALLDENT Family Dental. All rights reserved.</span>
          <span>Crafted with care in Mississauga, ON.</span>
        </div>
      </div>
    </footer>
  );
}
