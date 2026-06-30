// Stub: real implementation lands once the email domain & templates are scaffolded.
// For now, no-op gracefully so the booking flow always succeeds.
export interface BookingEmailInput {
  bookingId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  preferredDate: string;
  preferredTime: string;
  service: string;
  patientType: "new" | "existing";
  notes?: string | null;
  pdfUrl: string | null;
}

export async function sendBookingEmails(_input: BookingEmailInput): Promise<void> {
  // Will POST to /lovable/email/transactional/send once email infra is scaffolded.
  return;
}
