import { InvoiceData } from "@/types/invoice";
import { jsPDF } from "jspdf";

export const generatePDF = (
  invoice: InvoiceData,
) => {
  const doc = new jsPDF();
  let y = 20;

  // ===== HEADER =====
  doc.setFillColor(30, 30, 30);
  doc.rect(0, 0, 210, 30, "F");

  doc.setFontSize(22);
  doc.setTextColor(255, 255, 255);
  doc.text("INVOICE", 15, 20);

  doc.setFontSize(12);
  doc.text(`#${invoice.invoiceNumber}`, 195, 20, { align: "right" });
  doc.setTextColor(0, 0, 0);

  y = 40;

  // ==== DATE ====
  doc.setFontSize(11);
  doc.text(`Date: ${new Date(invoice.date).toLocaleDateString()}`, 195, y, {
    align: "right",
  });

  y += 15;

  // ===== FROM / TO =====
  doc.setFontSize(14);
  doc.text("From", 15, y);
  doc.text("Bill To", 110, y);

  y += 8;
  doc.setFontSize(10);
  doc.setTextColor(80, 80, 80);

  doc.text(invoice.fromName, 15, y);
  doc.text(invoice.toName, 110, y);

  y += 5;
  doc.text(invoice.fromEmail, 15, y);
  doc.text(invoice.toEmail, 110, y);

  doc.setTextColor(0, 0, 0);
  y += 20;

  // ======================================================
  //                    TABLE HEADER (WHITE)
  // ======================================================

  doc.setFontSize(11);
  doc.setFillColor(255, 255, 255); // White background
  doc.rect(15, y, 180, 12, "F");   // White header container

  doc.setFont('', "bold");
  doc.text("Description", 20, y + 8);
  doc.text("Qty", 130, y + 8);
  doc.text("Rate", 150, y + 8);
  doc.text("Amount", 185, y + 8, { align: "right" });

  y += 15; // SPACE between header & body

  doc.setDrawColor(220, 220, 220);
  doc.line(15, y, 195, y); // separator line
  y += 5;

  // ======================================================
  //                         TABLE BODY
  // ======================================================

  doc.setFont('', "normal");
  doc.setFontSize(10);

  invoice.items.forEach((item) => {
    doc.text(item.description, 20, y);
    doc.text(item.quantity.toString(), 130, y);
    doc.text(`${invoice.currency}${Number(item.rate).toFixed(2)}`, 150, y);
    doc.text(`${invoice.currency}${item.amount.toFixed(2)}`, 185, y, {
      align: "right",
    });

    doc.setDrawColor(230, 230, 230);
    doc.line(15, y + 3, 195, y + 3);

    y += 10;
  });

  y += 15;

  // ======================================================
  //                  FULL-WIDTH TOTALS SECTION
  // ======================================================

  const boxHeight = 45;
  doc.setFillColor(245, 245, 245);
  doc.rect(0, y - 5, 210, boxHeight, "F"); // full width

  let tx = y;

  doc.setFontSize(11);
  doc.setFont('', "normal");

  // Left aligned (your request)
  doc.text(`Subtotal: ${invoice.currency}${invoice.subtotal.toFixed(2)}`, 15, tx);

  tx += 8;
  doc.text(
    `Tax (${invoice.taxRate}%): ${invoice.currency}${invoice.taxAmount.toFixed(2)}`,
    15,
    tx
  );

  tx += 10;

  doc.setFontSize(13);
  doc.setFont('', "bold");
  doc.text(`TOTAL: ${invoice.currency}${invoice.total.toFixed(2)}`, 15, tx);

  // ===== FOOTER =====
  doc.setFontSize(9);
  doc.setFont('', "normal");
  doc.setTextColor(120, 120, 120);
  doc.text("Thank you for your business!", 105, 285, { align: "center" });

  doc.save(`invoice-${invoice.invoiceNumber}.pdf`);
};
