import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const appointmentSchema = z.object({
  firstName: z.string().trim().min(1).max(80),
  lastName: z.string().trim().min(1).max(80),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().min(7).max(40),
  preferredDate: z.string().trim().min(1).max(20),
  preferredTime: z.string().trim().min(1).max(40),
  service: z.string().trim().min(1).max(120),
  patientType: z.enum(["new", "existing"]),
  notes: z.string().trim().max(2000).optional().default(""),
});

export const submitAppointment = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => appointmentSchema.parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    // 1. Insert appointment
    const { data: inserted, error } = await supabaseAdmin
      .from("appointments")
      .insert({
        first_name: data.firstName,
        last_name: data.lastName,
        email: data.email,
        phone: data.phone,
        preferred_date: data.preferredDate,
        preferred_time: data.preferredTime,
        service: data.service,
        patient_type: data.patientType,
        notes: data.notes || null,
      })
      .select("id, created_at")
      .single();
    if (error || !inserted) throw new Error(error?.message || "Could not save appointment");

    // 2. Generate branded PDF + upload to storage, get signed URL
    let pdfUrl: string | null = null;
    try {
      const { buildBookingPdf } = await import("./booking-pdf.server");
      const bytes = buildBookingPdf({
        id: inserted.id,
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        phone: data.phone,
        preferredDate: data.preferredDate,
        preferredTime: data.preferredTime,
        service: data.service,
        patientType: data.patientType,
        notes: data.notes,
        createdAt: inserted.created_at,
      });
      const path = `${inserted.id}/ALLDENT-Appointment-${data.lastName}-${inserted.id.slice(0, 8)}.pdf`;
      const { error: upErr } = await supabaseAdmin.storage
        .from("booking-pdfs")
        .upload(path, bytes, {
          contentType: "application/pdf",
          upsert: true,
        });
      if (upErr) throw upErr;
      // Signed URL valid for 90 days
      const { data: signed, error: signErr } = await supabaseAdmin.storage
        .from("booking-pdfs")
        .createSignedUrl(path, 60 * 60 * 24 * 90);
      if (signErr) throw signErr;
      pdfUrl = signed?.signedUrl ?? null;
    } catch (e) {
      console.error("[booking pdf] failed", e);
    }

    // 3. Try sending emails via Lovable Emails (if configured).
    //    Silently no-op when the email infra isn't set up yet.
    try {
      const { sendBookingEmails } = await import("./booking-emails.server");
      await sendBookingEmails({
        bookingId: inserted.id,
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        phone: data.phone,
        preferredDate: data.preferredDate,
        preferredTime: data.preferredTime,
        service: data.service,
        patientType: data.patientType,
        notes: data.notes,
        pdfUrl,
      });
    } catch (e) {
      console.warn("[booking emails] skipped or failed", e);
    }

    return { ok: true as const, id: inserted.id, pdfUrl };
  });

const contactSchema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().max(40).optional().default(""),
  subject: z.string().trim().max(200).optional().default(""),
  message: z.string().trim().min(1).max(4000),
});

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => contactSchema.parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("contact_messages").insert({
      name: data.name,
      email: data.email,
      phone: data.phone || null,
      subject: data.subject || null,
      message: data.message,
    });
    if (error) throw new Error(error.message);
    return { ok: true as const };
  });
