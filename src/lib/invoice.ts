import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { BRAND_CONFIG } from "@/config/brand";
import { formatMoney, type SupportedCurrency } from "@/config/currency";

export interface InvoiceData {
  orderNumber: string;
  createdAt: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  currency: SupportedCurrency;
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
  paymentProvider: string;
  paymentStatus: string;
  shippingAddress: {
    line1: string;
    line2?: string;
    city: string;
    stateOrProvince: string;
    postalCode: string;
    country: string;
  };
  items: Array<{
    productName: string;
    sku?: string | null;
    quantity: number;
    unitPrice: number;
    lineTotal: number;
  }>;
}

export function generateInvoicePdf(data: InvoiceData): jsPDF {
  const doc = new jsPDF();

  // Imperial Plum Noir header band
  doc.setFillColor(35, 15, 29);
  doc.rect(0, 0, 210, 36, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFont("times", "normal");
  doc.setFontSize(22);
  doc.text(BRAND_CONFIG.name, 14, 18);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.text(`INVOICE · ${data.orderNumber}`, 14, 27);
  doc.text(new Date(data.createdAt).toLocaleDateString("en-US"), 196, 27, {
    align: "right",
  });

  doc.setTextColor(17, 13, 16);
  doc.setFontSize(10);
  doc.text("BILLED & SHIPPED TO", 14, 50);
  doc.setFontSize(11);
  doc.text(data.customerName, 14, 57);
  doc.setFontSize(9);
  doc.setTextColor(92, 83, 90);
  doc.text(data.customerEmail, 14, 63);
  doc.text(data.customerPhone, 14, 68);
  const addrLine = `${data.shippingAddress.line1}${data.shippingAddress.line2 ? `, ${data.shippingAddress.line2}` : ""}`;
  doc.text(addrLine, 14, 74);
  doc.text(
    `${data.shippingAddress.city}, ${data.shippingAddress.stateOrProvince} ${data.shippingAddress.postalCode}, ${data.shippingAddress.country}`,
    14,
    79
  );

  doc.setTextColor(17, 13, 16);
  doc.text(
    `Payment: ${data.paymentProvider.toUpperCase()} (${data.paymentStatus.toUpperCase()})`,
    196,
    57,
    { align: "right" }
  );

  const fmt = (n: number) =>
    formatMoney(n, data.currency, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  autoTable(doc, {
    startY: 92,
    head: [["Item", "SKU", "Qty", "Unit Price", "Total"]],
    body: data.items.map((item) => [
      item.productName,
      item.sku || "—",
      String(item.quantity),
      fmt(item.unitPrice),
      fmt(item.lineTotal),
    ]),
    headStyles: {
      fillColor: [35, 15, 29],
      textColor: [255, 255, 255],
    },
    styles: {
      fontSize: 9,
      textColor: [17, 13, 16],
    },
  });

  const finalY =
    (doc as unknown as { lastAutoTable?: { finalY: number } }).lastAutoTable
      ?.finalY ?? 130;
  let y = finalY + 12;

  doc.setFontSize(9);
  doc.text(`Subtotal: ${fmt(data.subtotal)}`, 196, y, { align: "right" });
  if (data.discount > 0) {
    y += 6;
    doc.text(`Discount: -${fmt(data.discount)}`, 196, y, { align: "right" });
  }
  y += 6;
  doc.text(`Insured Shipping: ${fmt(data.shipping)}`, 196, y, { align: "right" });
  if (data.tax > 0) {
    y += 6;
    doc.text(`Tax: ${fmt(data.tax)}`, 196, y, { align: "right" });
  }
  y += 9;
  doc.setFontSize(12);
  doc.setTextColor(35, 15, 29);
  doc.text(`Total (${data.currency}): ${fmt(data.total)}`, 196, y, {
    align: "right",
  });

  return doc;
}
