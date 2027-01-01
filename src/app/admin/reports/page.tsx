"use client";

import { useEffect, useState } from "react";
import { Download } from "lucide-react";

interface ReportOrder {
  orderNumber: string;
  createdAt: string;
  customerName: string;
  customerEmail: string;
  currency: string;
  totalAmount: string;
  paymentProvider: string;
  paymentStatus: string;
  status: string;
}

export default function AdminReportsPage() {
  const [orders, setOrders] = useState<ReportOrder[]>([]);

  useEffect(() => {
    fetch("/api/admin/orders")
      .then((r) => (r.ok ? r.json() : { orders: [] }))
      .then((d) => setOrders(d.orders || []));
  }, []);

  const exportCsv = () => {
    const headers = [
      "OrderNumber",
      "Date",
      "Customer",
      "Email",
      "Currency",
      "Total",
      "Provider",
      "PaymentStatus",
      "Status",
    ];
    const lines = orders.map((o) =>
      [
        o.orderNumber,
        o.createdAt,
        `"${o.customerName.replace(/"/g, '""')}"`,
        o.customerEmail,
        o.currency,
        o.totalAmount,
        o.paymentProvider,
        o.paymentStatus,
        o.status,
      ].join(",")
    );
    const csv = [headers.join(","), ...lines].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `tradelyze-orders-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-pearl pb-5">
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-muted">
            Analytics &amp; Accounting
          </p>
          <h1 className="mt-1 font-serif text-4xl font-light text-ink">
            Sales Reports
          </h1>
        </div>
        <button
          type="button"
          onClick={exportCsv}
          className="inline-flex items-center gap-2 bg-plum-noir px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-pure-white hover:bg-velvet-noir"
        >
          <Download className="h-4 w-4" />
          Export CSV
        </button>
      </div>

      <div className="border border-border-pearl bg-pearl p-6 text-sm text-muted">
        Total orders recorded: <strong className="text-ink">{orders.length}</strong>. Click{" "}
        <strong>Export CSV</strong> to download a full accounting spreadsheet
        compatible with Excel and Google Sheets.
      </div>
    </div>
  );
}
