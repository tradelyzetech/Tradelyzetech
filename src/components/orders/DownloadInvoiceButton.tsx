"use client";

import { generateInvoicePdf, type InvoiceData } from "@/lib/invoice";

interface DownloadInvoiceButtonProps {
  invoiceData: InvoiceData;
  className?: string;
  label?: string;
}

export function DownloadInvoiceButton({
  invoiceData,
  className,
  label = "DOWNLOAD INVOICE",
}: DownloadInvoiceButtonProps) {
  const handleDownload = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const doc = generateInvoicePdf(invoiceData);
    doc.save(`${invoiceData.orderNumber}-invoice.pdf`);
  };

  return (
    <button
      type="button"
      onClick={handleDownload}
      className={
        className ||
        "bg-pure-white text-plum-noir border border-plum-noir px-10 py-4 text-[12px] font-inter font-medium tracking-[2px] uppercase hover:bg-pearl transition-colors"
      }
    >
      {label}
    </button>
  );
}
