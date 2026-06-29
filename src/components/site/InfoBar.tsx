import { Phone, Mail, MapPin, Facebook, Instagram } from "lucide-react";
import { SITE } from "@/lib/site";

export function InfoBar() {
  return (
    <div className="hidden md:block bg-navy text-primary-foreground text-xs">
      <div className="container-prose flex items-center justify-between h-9">
        <div className="flex items-center gap-6 opacity-90">
          <a href={SITE.phoneHref} className="flex items-center gap-1.5 hover:text-gold transition-colors">
            <Phone className="size-3.5" /> {SITE.phone}
          </a>
          <a href={`mailto:${SITE.email}`} className="flex items-center gap-1.5 hover:text-gold transition-colors">
            <Mail className="size-3.5" /> {SITE.email}
          </a>
          <span className="flex items-center gap-1.5 opacity-80">
            <MapPin className="size-3.5" /> {SITE.address}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <a href={SITE.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="hover:text-gold transition-colors">
            <Facebook className="size-3.5" />
          </a>
          <a href={SITE.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-gold transition-colors">
            <Instagram className="size-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
