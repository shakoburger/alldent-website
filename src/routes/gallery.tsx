import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { SectionHeader } from "@/components/site/SectionHeader";
import smile1 from "@/assets/gallery-smile-1.jpg";
import reception from "@/assets/gallery-reception.jpg";
import room from "@/assets/gallery-room.jpg";
import tools from "@/assets/gallery-tools.jpg";
import child from "@/assets/gallery-child.jpg";
import invisalign from "@/assets/gallery-invisalign.jpg";
import smile2 from "@/assets/gallery-smile-2.jpg";
import hero from "@/assets/hero-clinic.jpg";
import family from "@/assets/family-smiles.jpg";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — ALLDENT Family Dental Mississauga" },
      {
        name: "description",
        content:
          "Browse photos of our Mississauga dental clinic, treatment rooms, and beautiful smiles from real ALLDENT patients.",
      },
      { property: "og:title", content: "ALLDENT Gallery" },
      { property: "og:url", content: "/gallery" },
    ],
    links: [{ rel: "canonical", href: "/gallery" }],
  }),
  component: GalleryPage,
});

const IMAGES = [
  { src: smile1, alt: "Bright smile after whitening" },
  { src: reception, alt: "Modern clinic reception" },
  { src: room, alt: "Treatment room" },
  { src: family, alt: "Happy family" },
  { src: tools, alt: "Sterilized dental tools" },
  { src: child, alt: "Child smiling at the dentist" },
  { src: hero, alt: "ALLDENT clinic interior" },
  { src: invisalign, alt: "Invisalign clear aligners" },
  { src: smile2, alt: "Confident smile" },
];

function GalleryPage() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div>
      <section className="section-y">
        <div className="container-prose">
          <SectionHeader
            eyebrow="Gallery"
            title="A glimpse inside ALLDENT"
            description="Our clinic, our team, and the smiles we're proud to be part of."
          />

          <div className="mt-14 columns-1 sm:columns-2 lg:columns-3 gap-5 [column-fill:_balance]">
            {IMAGES.map((img, i) => (
              <motion.button
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: (i % 3) * 0.06 }}
                onClick={() => setOpen(i)}
                className="mb-5 block w-full overflow-hidden rounded-2xl group break-inside-avoid shadow-soft"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full h-auto group-hover:scale-105 transition-transform duration-700"
                />
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-navy/90 backdrop-blur-sm grid place-items-center p-4"
            onClick={() => setOpen(null)}
          >
            <button
              className="absolute top-5 right-5 text-white/80 hover:text-white"
              onClick={() => setOpen(null)}
              aria-label="Close"
            >
              <X className="size-7" />
            </button>
            <motion.img
              key={open}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.3 }}
              src={IMAGES[open].src}
              alt={IMAGES[open].alt}
              className="max-h-[88vh] max-w-[92vw] rounded-2xl shadow-elegant object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
