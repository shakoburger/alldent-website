import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, Phone, CalendarCheck } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { NAV, SITE } from "@/lib/site";
import { cn } from "@/lib/utils";
import logo from "@/assets/logo.png";


export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-300 bg-background/95 backdrop-blur-xl",
        scrolled ? "border-b border-border shadow-soft" : "border-b border-transparent",
      )}
    >
      <div className="container-prose flex items-center justify-between h-18 py-3">
        <Link to="/" className="flex items-center gap-3 group" aria-label="ALLDENT Family Dental — Home">
          <motion.img
            src={logo}
            alt="ALLDENT Family Dental"
            className="h-12 w-12 object-cover rounded-md shadow-soft"
            initial={{ opacity: 0, scale: 0.6, rotate: -12 }}
            animate={{
              opacity: 1,
              scale: 1,
              rotate: 0,
              y: [0, -3, 0],
            }}
            transition={{
              opacity: { duration: 0.5 },
              scale: { type: "spring", stiffness: 200, damping: 14 },
              rotate: { type: "spring", stiffness: 200, damping: 14 },
              y: { duration: 3.2, repeat: Infinity, ease: "easeInOut", delay: 0.6 },
            }}
            whileHover={{ scale: 1.08, rotate: 4 }}
            whileTap={{ scale: 0.95 }}
          />
          <motion.div
            className="leading-tight"
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <div className="font-display text-xl tracking-tight text-navy transition-colors group-hover:text-navy-soft">
              ALLDENT
            </div>
            <div className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground -mt-0.5">
              Family Dental
            </div>
          </motion.div>
        </Link>




        <nav className="hidden lg:flex items-center gap-7 text-sm">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="link-underline text-foreground/80 hover:text-navy transition-colors"
              activeProps={{ className: "text-navy font-medium" }}
              activeOptions={{ exact: item.to === "/" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href={SITE.phoneHref}
            className="flex items-center gap-2 text-sm text-foreground/80 hover:text-navy transition-colors"
          >
            <Phone className="size-4" /> {SITE.phone}
          </a>
          <Link
            to="/book"
            className="inline-flex items-center gap-2 rounded-full bg-navy text-primary-foreground px-5 py-2.5 text-sm font-medium hover:bg-navy-soft transition-colors shadow-soft"
          >
            <CalendarCheck className="size-4" /> Book Appointment
          </Link>
        </div>

        <button
          aria-label="Toggle menu"
          className="lg:hidden p-2 rounded-md text-navy"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden bg-background border-t border-border"
          >
            <div className="container-prose py-6 flex flex-col gap-1">
              {NAV.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="py-3 text-base text-foreground/85"
                  activeProps={{ className: "text-navy font-medium" }}
                  activeOptions={{ exact: item.to === "/" }}
                >
                  {item.label}
                </Link>
              ))}
              <div className="mt-4 grid gap-3">
                <a
                  href={SITE.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-5 py-3 text-sm"
                >
                  <Phone className="size-4" /> {SITE.phone}
                </a>
                <Link
                  to="/book"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-navy text-primary-foreground px-5 py-3 text-sm font-medium"
                >
                  <CalendarCheck className="size-4" /> Book Appointment
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
