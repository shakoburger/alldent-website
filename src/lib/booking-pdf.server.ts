import { jsPDF } from "jspdf";
import { LOGO_PNG_DATA_URL, LOGO_WIDTH, LOGO_HEIGHT } from "@/assets/logo-base64";

export interface BookingPdfInput {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  preferredDate: string;
  preferredTime: string;
  service: string;
  patientType: "new" | "existing";
  notes?: string | null;
  createdAt: string;
}

const NAVY: [number, number, number] = [11, 35, 65]; // #0B2341
const GOLD: [number, number, number] = [200, 168, 107]; // #C8A86B
const INK: [number, number, number] = [30, 41, 59];
const MUTED: [number, number, number] = [100, 116, 139];
const LINE: [number, number, number] = [226, 232, 240];

export function buildBookingPdf(b: BookingPdfInput): Uint8Array {
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const W = doc.internal.pageSize.getWidth();
  const H = doc.internal.pageSize.getHeight();

  // Header band
  doc.setFillColor(...NAVY);
  doc.rect(0, 0, W, 140, "F");

  // Gold accent line
  doc.setFillColor(...GOLD);
  doc.rect(0, 140, W, 4, "F");

  // Logo
  const logoH = 56;
  const logoW = (LOGO_WIDTH / LOGO_HEIGHT) * logoH;
  try {
    doc.addImage(LOGO_PNG_DATA_URL, "PNG", 48, 42, logoW, logoH, undefined, "FAST");
  } catch {
    // ignore if logo fails to embed
  }

  // Brand text (right of logo)
  const brandX = 48 + logoW + 16;
  doc.setTextColor(255, 255, 255);
  doc.setFont("times", "bold");
  doc.setFontSize(24);
  doc.text("ALLDENT", brandX, 70);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(...GOLD);
  doc.text("FAMILY DENTAL — MISSISSAUGA", brandX, 88);

  // Appointment label (right side)
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text("APPOINTMENT REQUEST", W - 48, 60, { align: "right" });
  doc.setFont("times", "italic");
  doc.setFontSize(14);
  doc.setTextColor(...GOLD);
  doc.text(`#${b.id.slice(0, 8).toUpperCase()}`, W - 48, 82, { align: "right" });
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(255, 255, 255);
  const created = new Date(b.createdAt).toLocaleString("en-CA", {
    dateStyle: "medium",
    timeStyle: "short",
  });
  doc.text(created, W - 48, 100, { align: "right" });

  // Title
  let y = 200;
  doc.setTextColor(...NAVY);
  doc.setFont("times", "bold");
  doc.setFontSize(26);
  doc.text("Your Appointment Details", 48, y);
  y += 14;
  doc.setDrawColor(...GOLD);
  doc.setLineWidth(1.5);
  doc.line(48, y, 130, y);
  y += 30;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.setTextColor(...MUTED);
  doc.text(
    `Dear ${b.firstName}, thank you for choosing ALLDENT. We've received your request`,
    48,
    y
  );
  y += 16;
  doc.text(
    "and our team will contact you shortly to confirm your visit.",
    48,
    y
  );
  y += 36;

  // Details card
  const cardX = 48;
  const cardW = W - 96;
  const rows: [string, string][] = [
    ["Patient name", `${b.firstName} ${b.lastName}`],
    ["Patient type", b.patientType === "new" ? "New patient" : "Existing patient"],
    ["Email", b.email],
    ["Phone", b.phone],
    ["Preferred date", new Date(b.preferredDate).toLocaleDateString("en-CA", { dateStyle: "full" })],
    ["Preferred time", b.preferredTime],
    ["Service requested", b.service],
  ];

  const rowH = 34;
  const cardH = rows.length * rowH + 24;

  // card bg
  doc.setFillColor(250, 250, 252);
  doc.setDrawColor(...LINE);
  doc.setLineWidth(0.6);
  doc.roundedRect(cardX, y, cardW, cardH, 10, 10, "FD");

  let ry = y + 28;
  rows.forEach(([label, value], i) => {
    if (i > 0) {
      doc.setDrawColor(...LINE);
      doc.line(cardX + 18, ry - 22, cardX + cardW - 18, ry - 22);
    }
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(...MUTED);
    doc.text(label.toUpperCase(), cardX + 22, ry - 8);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.setTextColor(...INK);
    const lines = doc.splitTextToSize(value, cardW - 44);
    doc.text(lines[0] ?? value, cardX + 22, ry + 8);
    ry += rowH;
  });

  y += cardH + 28;

  // Notes
  if (b.notes && b.notes.trim().length > 0) {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor(...NAVY);
    doc.text("PATIENT NOTES", 48, y);
    y += 12;
    doc.setDrawColor(...GOLD);
    doc.line(48, y, 110, y);
    y += 18;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    doc.setTextColor(...INK);
    const notesLines = doc.splitTextToSize(b.notes.trim(), W - 96);
    doc.text(notesLines, 48, y);
    y += notesLines.length * 14 + 20;
  }

  // Footer band
  const footerY = H - 110;
  doc.setFillColor(...NAVY);
  doc.rect(0, footerY, W, 110, "F");
  doc.setFillColor(...GOLD);
  doc.rect(0, footerY, W, 3, "F");

  doc.setTextColor(...GOLD);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.text("CONTACT", 48, footerY + 26);

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text("ALLDENT Family Dental", 48, footerY + 44);
  doc.text("+1 (437) 333-3349  •  info@alldent.ca", 48, footerY + 60);
  doc.text("0165 Canadian PI #130, Mississauga, ON L5B 4H6", 48, footerY + 76);

  doc.setTextColor(...GOLD);
  doc.setFont("times", "italic");
  doc.setFontSize(11);
  doc.text("Your family's smile, our priority.", W - 48, footerY + 60, { align: "right" });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(200, 200, 210);
  doc.text(
    "This document confirms your request. It is not a final confirmation; our team will contact you to verify.",
    W / 2,
    H - 14,
    { align: "center" }
  );

  return doc.output("arraybuffer") as unknown as Uint8Array;
}
