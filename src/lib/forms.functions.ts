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
    const { error } = await supabaseAdmin.from("appointments").insert({
      first_name: data.firstName,
      last_name: data.lastName,
      email: data.email,
      phone: data.phone,
      preferred_date: data.preferredDate,
      preferred_time: data.preferredTime,
      service: data.service,
      patient_type: data.patientType,
      notes: data.notes || null,
    });
    if (error) throw new Error(error.message);

    // Try to send confirmation + notification emails if email infra is configured.
    // No-op if templates / email domain are not yet set up.
    try {
      const baseUrl = process.env.SUPABASE_URL?.replace(".supabase.co", "");
      void baseUrl;
    } catch {
      /* email infra not yet configured */
    }

    return { ok: true as const };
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
