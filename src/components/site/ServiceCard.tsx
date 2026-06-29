import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/lib/services-data";

export function ServiceCard({ service, index = 0 }: { service: Service; index?: number }) {
  const Icon = service.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: (index % 4) * 0.07, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className="group relative flex flex-col h-full rounded-2xl border border-border bg-card p-7 shadow-soft hover:shadow-elegant transition-all duration-500"
    >
      <div className="absolute inset-0 rounded-2xl gradient-navy opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-2xl scale-95" />
      <div className="size-12 rounded-xl bg-accent grid place-items-center text-navy group-hover:gradient-navy group-hover:text-primary-foreground transition-all duration-500">
        <Icon className="size-6" strokeWidth={1.6} />
      </div>
      <h3 className="mt-6 font-display text-2xl text-navy">{service.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{service.short}</p>
      <Link
        to="/services"
        hash={service.slug}
        className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-navy hover:text-gold transition"
      >
        Learn more
        <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </Link>
    </motion.div>
  );
}
