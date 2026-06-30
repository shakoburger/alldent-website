import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { CalendarCheck, CheckCircle2, Sparkles, MessageCircle, FileDown } from "lucide-react";
import { SERVICES } from "@/lib/services-data";
import { SITE } from "@/lib/site";
import { submitAppointment } from "@/lib/forms.functions";

export const Route = createFileRoute("/book")({
  head: () => ({
    meta: [
      { title: "Book Appointment — ALLDENT Family Dental Mississauga" },
      {
        name: "description",
        content:
          "Request an appointment at ALLDENT Family Dental in Mississauga. New and existing patients welcome.",
      },
      { property: "og:title", content: "Book an Appointment at ALLDENT" },
      { property: "og:url", content: "/book" },
    ],
    links: [{ rel: "canonical", href: "/book" }],
  }),
  component: BookPage,
});

const schema = z.object({
  firstName: z.string().trim().min(1, "First name is required").max(80),
  lastName: z.string().trim().min(1, "Last name is required").max(80),
  email: z.string().trim().email("Enter a valid email"),
  phone: z.string().trim().min(7, "Enter a valid phone number").max(40),
  preferredDate: z.string().min(1, "Pick a preferred date"),
  preferredTime: z.string().min(1, "Pick a preferred time"),
  service: z.string().min(1, "Select a service"),
  patientType: z.enum(["new", "existing"], { message: "Select patient type" }),
  notes: z.string().max(2000).optional(),
});
type FormVals = z.infer<typeof schema>;

const TIMES = [
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "1:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
  "5:00 PM",
  "6:00 PM",
];

function BookPage() {
  const send = useServerFn(submitAppointment);
  const [done, setDone] = useState(false);
  const [lastSubmission, setLastSubmission] = useState<FormVals | null>(null);
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormVals>({
    resolver: zodResolver(schema),
    defaultValues: { patientType: "new", service: "" },
  });

  const onSubmit = async (vals: FormVals) => {
    try {
      const res = await send({ data: vals });
      toast.success("Appointment request received!");
      setLastSubmission(vals);
      setPdfUrl(res?.pdfUrl ?? null);
      setDone(true);
      reset();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Something went wrong";
      toast.error(msg);
    }
  };

  const buildWhatsappText = () => {
    if (!lastSubmission) return "";
    const v = lastSubmission;
    return [
      `Hello ALLDENT, I just booked an appointment.`,
      ``,
      `Name: ${v.firstName} ${v.lastName}`,
      `Phone: ${v.phone}`,
      `Email: ${v.email}`,
      `Date: ${v.preferredDate}`,
      `Time: ${v.preferredTime}`,
      `Service: ${v.service}`,
      `Patient type: ${v.patientType}`,
      v.notes ? `Notes: ${v.notes}` : "",
      ``,
      `Please confirm. Thank you!`,
    ].filter(Boolean).join("\n");
  };

  const whatsappHref = (() => {
    if (!lastSubmission) return "#";
    const text = buildWhatsappText() + (pdfUrl ? `\n\nBooking PDF: ${pdfUrl}` : "");
    return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(text)}`;
  })();

  const handleWhatsappShare = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!lastSubmission || !pdfUrl) return; // fall through to href
    try {
      const res = await fetch(pdfUrl);
      if (!res.ok) throw new Error("fetch failed");
      const blob = await res.blob();
      const file = new File(
        [blob],
        `ALLDENT-Appointment-${lastSubmission.firstName}-${lastSubmission.lastName}.pdf`,
        { type: "application/pdf" }
      );
      const nav = navigator as Navigator & {
        canShare?: (data: { files: File[] }) => boolean;
        share?: (data: { files?: File[]; text?: string; title?: string }) => Promise<void>;
      };
      if (nav.canShare && nav.canShare({ files: [file] }) && nav.share) {
        e.preventDefault();
        await nav.share({
          title: "ALLDENT Appointment Request",
          text: buildWhatsappText(),
          files: [file],
        });
      }
      // else fall through to wa.me link (href)
    } catch {
      // fall through to wa.me link
    }
  };

  return (
    <div>
      <section className="section-y">
        <div className="container-prose">
          <div className="max-w-3xl mx-auto text-center">
            <span className="eyebrow">Book Appointment</span>
            <h1 className="mt-4 font-display text-5xl md:text-6xl text-navy text-balance">
              Reserve your visit with ALLDENT
            </h1>
            <p className="mt-5 text-lg text-muted-foreground">
              Fill in your details and our team will confirm your appointment shortly.
              New and existing patients are warmly welcomed.
            </p>
          </div>

          {done ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="mt-14 max-w-2xl mx-auto rounded-3xl border border-border bg-card p-10 md:p-14 text-center shadow-elegant relative overflow-hidden"
            >
              <div className="absolute -top-24 -right-24 size-72 rounded-full bg-gold/30 blur-3xl" />
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 220, damping: 14 }}
                className="relative mx-auto size-20 rounded-full gradient-gold grid place-items-center shadow-elegant"
              >
                <CheckCircle2 className="size-10 text-navy" strokeWidth={1.6} />
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="relative mt-7 font-display text-3xl md:text-4xl text-navy"
              >
                Thank you!
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="relative mt-4 text-muted-foreground leading-relaxed"
              >
                Your appointment request has been received successfully. A confirmation
                email has been sent to your email address. Our team will contact you
                shortly.
              </motion.p>
              <motion.a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleWhatsappShare}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.55, type: "spring", stiffness: 200, damping: 16 }}
                className="relative mt-8 inline-flex items-center justify-center gap-3 rounded-full bg-[#25D366] text-white px-8 py-4 text-base font-medium hover:opacity-95 transition shadow-elegant"
              >
                <MessageCircle className="size-5" />
                Send PDF on WhatsApp
              </motion.a>
              {pdfUrl && (
                <motion.a
                  href={pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="relative mt-3 inline-flex items-center justify-center gap-2 rounded-full border border-navy text-navy px-6 py-3 text-sm font-medium hover:bg-navy hover:text-primary-foreground transition mx-2"
                >
                  <FileDown className="size-4" />
                  Download appointment PDF
                </motion.a>
              )}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="relative mt-3 text-xs text-muted-foreground"
              >
                We've pre-filled the WhatsApp message and attached your booking PDF — just press Send.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.75 }}
                className="relative mt-6 flex flex-wrap justify-center gap-3"
              >
                <button
                  onClick={() => { setDone(false); setLastSubmission(null); }}
                  className="rounded-full bg-navy text-primary-foreground px-6 py-3 text-sm font-medium hover:bg-navy-soft transition"
                >
                  Book another visit
                </button>
                <Link
                  to="/"
                  className="rounded-full border border-navy text-navy px-6 py-3 text-sm font-medium hover:bg-navy hover:text-primary-foreground transition"
                >
                  Back home
                </Link>
              </motion.div>
            </motion.div>
          ) : (
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="mt-14 max-w-3xl mx-auto rounded-3xl border border-border bg-card p-7 md:p-10 shadow-soft space-y-6"
              noValidate
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <Field label="First Name" error={errors.firstName?.message}>
                  <input className="field-input" {...register("firstName")} />
                </Field>
                <Field label="Last Name" error={errors.lastName?.message}>
                  <input className="field-input" {...register("lastName")} />
                </Field>
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <Field label="Email" error={errors.email?.message}>
                  <input type="email" className="field-input" {...register("email")} />
                </Field>
                <Field label="Phone" error={errors.phone?.message}>
                  <input type="tel" className="field-input" {...register("phone")} />
                </Field>
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <Field label="Preferred Date" error={errors.preferredDate?.message}>
                  <input
                    type="date"
                    className="field-input"
                    min={new Date().toISOString().slice(0, 10)}
                    {...register("preferredDate")}
                  />
                </Field>
                <Field label="Preferred Time" error={errors.preferredTime?.message}>
                  <select className="field-input" {...register("preferredTime")}>
                    <option value="">Choose a time</option>
                    {TIMES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>
              <Field label="Service Needed" error={errors.service?.message}>
                <select className="field-input" {...register("service")}>
                  <option value="">Select a service</option>
                  {SERVICES.map((s) => (
                    <option key={s.slug} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                  <option value="Other / Not sure">Other / Not sure</option>
                </select>
              </Field>
              <Field label="Are you a new or existing patient?" error={errors.patientType?.message}>
                <div className="grid grid-cols-2 gap-3">
                  {(["new", "existing"] as const).map((v) => (
                    <label
                      key={v}
                      className="flex items-center gap-3 rounded-xl border border-border bg-background px-4 py-3 cursor-pointer hover:border-navy transition"
                    >
                      <input
                        type="radio"
                        value={v}
                        {...register("patientType")}
                        className="accent-[color:var(--color-navy)]"
                      />
                      <span className="capitalize text-sm">{v} patient</span>
                    </label>
                  ))}
                </div>
              </Field>
              <Field label="Notes (optional)" error={errors.notes?.message}>
                <textarea
                  rows={4}
                  className="field-input resize-none"
                  placeholder="Anything you'd like us to know..."
                  {...register("notes")}
                />
              </Field>

              <div className="flex items-center justify-between gap-4 pt-2">
                <p className="text-xs text-muted-foreground flex items-center gap-1.5">
                  <Sparkles className="size-3.5 text-gold" />
                  We'll confirm by phone or email within one business day.
                </p>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 rounded-full bg-navy text-primary-foreground px-7 py-3.5 text-sm font-medium hover:bg-navy-soft transition disabled:opacity-60"
                >
                  {isSubmitting ? "Submitting..." : "Request Appointment"}
                  <CalendarCheck className="size-4" />
                </button>
              </div>
            </form>
          )}
        </div>
      </section>

      <style>{`
        .field-input {
          width: 100%;
          background: var(--color-background);
          border: 1px solid var(--color-border);
          color: var(--color-foreground);
          border-radius: 0.75rem;
          padding: 0.85rem 1rem;
          font-size: 0.95rem;
          transition: border-color .2s ease, box-shadow .2s ease;
        }
        .field-input:focus {
          outline: none;
          border-color: var(--color-navy);
          box-shadow: 0 0 0 4px color-mix(in oklab, var(--color-navy) 12%, transparent);
        }
      `}</style>
    </div>
  );
}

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
      <span className="block text-xs uppercase tracking-[0.18em] text-muted-foreground mb-2">
        {label}
      </span>
      {children}
      {error && <span className="mt-1.5 block text-xs text-destructive">{error}</span>}
    </label>
  );
}
