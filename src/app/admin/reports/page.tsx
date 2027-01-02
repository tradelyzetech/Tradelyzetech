"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronDown, ChevronUp, Download, Filter, RotateCcw } from "lucide-react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { BRAND_CONFIG } from "@/config/brand";
import { formatMoney, type SupportedCurrency } from "@/config/currency";

interface ReportOrderItem {
  id: string;
  productName: string;
  sku: string | null;
  quantity: number;
  unitPrice: string;
  lineTotal: string;
}

interface ReportOrder {
  orderNumber: string;
  createdAt: string;
  customerName: string;
  customerEmail: string;
  currency: SupportedCurrency;
  totalAmount: string;
  paymentProvider: string;
  paymentStatus: string;
  status: string;
  items: ReportOrderItem[];
}

export default function AdminReportsPage() {
  const [activeTab, setActiveTab] = useState<"product" | "order">("product");
  const [orders, setOrders] = useState<ReportOrder[]>([]);
  const [loading, setLoading] = useState(true);

  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [providerFilter, setProviderFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const [sortKey, setSortKey] = useState<string>("revenue");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");

  useEffect(() => {
    fetch("/api/admin/orders")
      .then((r) => (r.ok ? r.json() : { orders: [] }))
      .then((d) => setOrders(d.orders || []))
      .finally(() => setLoading(false));
  }, []);

  const filteredOrders = useMemo(() => {
    return orders.filter((o) => {
      if (dateFrom) {
        if (new Date(o.createdAt) < new Date(dateFrom)) return false;
      }
      if (dateTo) {
        const end = new Date(dateTo);
        end.setHours(23, 59, 59, 999);
        if (new Date(o.createdAt) > end) return false;
      }
      if (providerFilter !== "all" && o.paymentProvider !== providerFilter) {
        return false;
      }
      if (statusFilter !== "all" && o.status !== statusFilter) {
        return false;
      }
      return true;
    });
  }, [orders, dateFrom, dateTo, providerFilter, statusFilter]);

  const productRows = useMemo(() => {
    const map = new Map<
      string,
      { name: string; sku: string; units: number; revenue: number }
    >();
    for (const o of filteredOrders) {
      for (const item of o.items || []) {
        const key = item.sku || item.productName;
        const prev = map.get(key) || {
          name: item.productName,
          sku: item.sku || "—",
          units: 0,
          revenue: 0,
        };
        prev.units += item.quantity;
        prev.revenue += Number(item.lineTotal || 0);
        map.set(key, prev);
      }
    }
    const list = Array.from(map.values()).map((row) => ({
      ...row,
      avgPrice: row.units > 0 ? row.revenue / row.units : 0,
    }));
    list.sort((a, b) => {
      const av =
        sortKey === "name"
          ? a.name.toLowerCase()
          : sortKey === "units"
          ? a.units
          : a.revenue;
      const bv =
        sortKey === "name"
          ? b.name.toLowerCase()
          : sortKey === "units"
          ? b.units
          : b.revenue;
      if (av < bv) return sortDir === "asc" ? -1 : 1;
      if (av > bv) return sortDir === "asc" ? 1 : -1;
      return 0;
    });
    return list;
  }, [filteredOrders, sortKey, sortDir]);

  const toggleSort = (key: string) => {
    if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortKey(key);
      setSortDir("desc");
    }
  };

  const resetFilters = () => {
    setDateFrom("");
    setDateTo("");
    setProviderFilter("all");
    setStatusFilter("all");
  };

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
    const lines = filteredOrders.map((o) =>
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

  const exportPdf = () => {
    const doc = new jsPDF();
    const title = activeTab === "product" ? "Product Report" : "Order Report";
    doc.setFontSize(17);
    doc.setFont("helvetica", "bold");
    doc.text(`${BRAND_CONFIG.name} — ${title}`, 14, 20);
    doc.setFontSize(9);
    doc.setFont("helvetica", "normal");
    doc.text(
      `Generated ${new Date().toLocaleDateString("en-US")} · Range: ${dateFrom || "All"} to ${dateTo || "Today"} · Provider: ${providerFilter} · Status: ${statusFilter}`,
      14,
      27
    );

    if (activeTab === "product") {
      autoTable(doc, {
        startY: 33,
        head: [["Product", "SKU", "Units Sold", "Gross Line Total", "Avg Unit"]],
        body: productRows.map((r) => [
          r.name,
          r.sku,
          String(r.units),
          r.revenue.toFixed(2),
          r.avgPrice.toFixed(2),
        ]),
        theme: "grid",
        headStyles: { fillColor: [35, 15, 29] },
        styles: { fontSize: 8 },
      });
    } else {
      autoTable(doc, {
        startY: 33,
        head: [["Order #", "Date", "Customer", "Provider", "Status", "Total"]],
        body: filteredOrders.map((o) => [
          o.orderNumber,
          new Date(o.createdAt).toLocaleDateString("en-US"),
          o.customerName,
          o.paymentProvider,
          o.status,
          `${o.currency} ${Number(o.totalAmount).toFixed(2)}`,
        ]),
        theme: "grid",
        headStyles: { fillColor: [35, 15, 29] },
        styles: { fontSize: 8 },
      });
    }

    doc.save(
      `tradelyze-${activeTab}-report-${new Date().toISOString().slice(0, 10)}.pdf`
    );
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 border-b border-border-pearl pb-5 md:flex-row md:items-end">
        <div>
          <h1 className="font-serif text-[32px] font-normal uppercase tracking-wide text-ink sm:text-[36px]">
            Reports
          </h1>
          <p className="mt-1 text-[13px] font-light text-muted">
            Analyze product performance and North American order trends.
          </p>
        </div>
        <div className="inline-flex rounded-md border border-border-pearl bg-pure-white p-1">
          <button
            type="button"
            onClick={() => setActiveTab("product")}
            className={`rounded px-4 py-2 text-[11px] font-semibold uppercase tracking-wider transition-colors ${
              activeTab === "product"
                ? "bg-plum-noir text-pure-white"
                : "text-muted hover:text-ink"
            }`}
          >
            Product Report
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("order")}
            className={`rounded px-4 py-2 text-[11px] font-semibold uppercase tracking-wider transition-colors ${
              activeTab === "order"
                ? "bg-plum-noir text-pure-white"
                : "text-muted hover:text-ink"
            }`}
          >
            Order Report
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="space-y-4 rounded-lg border border-border-pearl bg-pure-white p-5 shadow-sm sm:p-6">
        <div className="flex items-center gap-2 border-b border-border-pearl pb-3">
          <Filter className="h-4 w-4 text-plum-noir" />
          <h2 className="text-[11px] font-semibold uppercase tracking-wider text-ink">
            Filter Options
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label className="mb-1.5 block text-[11px] font-medium uppercase tracking-wider text-muted">
              From Date
            </label>
            <input
              type="date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="w-full rounded border border-border-pearl bg-pearl/40 px-3 py-2 text-[13px] focus:border-plum-noir focus:bg-pure-white focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-[11px] font-medium uppercase tracking-wider text-muted">
              To Date
            </label>
            <input
              type="date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="w-full rounded border border-border-pearl bg-pearl/40 px-3 py-2 text-[13px] focus:border-plum-noir focus:bg-pure-white focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-[11px] font-medium uppercase tracking-wider text-muted">
              Payment Provider
            </label>
            <select
              value={providerFilter}
              onChange={(e) => setProviderFilter(e.target.value)}
              className="w-full rounded border border-border-pearl bg-pearl/40 px-3 py-2 text-[13px] focus:border-plum-noir focus:bg-pure-white focus:outline-none"
            >
              <option value="all">All Providers</option>
              <option value="cashfree">Cashfree International</option>
              <option value="paypal">PayPal Business</option>
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-[11px] font-medium uppercase tracking-wider text-muted">
              Order Status
            </label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full rounded border border-border-pearl bg-pearl/40 px-3 py-2 text-[13px] focus:border-plum-noir focus:bg-pure-white focus:outline-none"
            >
              <option value="all">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="crafting">Crafting</option>
              <option value="shipped">Shipped</option>
              <option value="delivered">Delivered</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={exportPdf}
              className="inline-flex items-center gap-1.5 rounded bg-plum-noir px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-pure-white transition-colors hover:bg-velvet-noir"
            >
              <Download className="h-3.5 w-3.5" />
              Download PDF
            </button>
            <button
              type="button"
              onClick={exportCsv}
              className="inline-flex items-center gap-1.5 rounded border border-plum-noir px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-plum-noir transition-colors hover:bg-pearl"
            >
              <Download className="h-3.5 w-3.5" />
              Export CSV
            </button>
          </div>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 rounded border border-border-pearl px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-muted transition-colors hover:border-plum-noir hover:text-plum-noir"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Results Table */}
      <div className="overflow-hidden rounded-lg border border-border-pearl bg-pure-white shadow-sm">
        {loading ? (
          <div className="space-y-4 p-8">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-10 animate-pulse rounded bg-pearl" />
            ))}
          </div>
        ) : activeTab === "product" ? (
          productRows.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse text-left text-[13px]">
                <thead>
                  <tr className="border-b border-border-pearl bg-pearl/50 text-[11px] font-semibold uppercase tracking-wider text-muted">
                    <th
                      onClick={() => toggleSort("name")}
                      className="cursor-pointer p-5 hover:text-ink"
                    >
                      Product Name{" "}
                      {sortKey === "name" ? (
                        sortDir === "asc" ? (
                          <ChevronUp className="inline h-3 w-3" />
                        ) : (
                          <ChevronDown className="inline h-3 w-3" />
                        )
                      ) : null}
                    </th>
                    <th className="p-5">SKU</th>
                    <th
                      onClick={() => toggleSort("units")}
                      className="cursor-pointer p-5 text-center hover:text-ink"
                    >
                      Units Sold{" "}
                      {sortKey === "units" ? (
                        sortDir === "asc" ? (
                          <ChevronUp className="inline h-3 w-3" />
                        ) : (
                          <ChevronDown className="inline h-3 w-3" />
                        )
                      ) : null}
                    </th>
                    <th
                      onClick={() => toggleSort("revenue")}
                      className="cursor-pointer p-5 text-right hover:text-ink"
                    >
                      Gross Total{" "}
                      {sortKey === "revenue" ? (
                        sortDir === "asc" ? (
                          <ChevronUp className="inline h-3 w-3" />
                        ) : (
                          <ChevronDown className="inline h-3 w-3" />
                        )
                      ) : null}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-pearl">
                  {productRows.map((r) => (
                    <tr key={`${r.sku}-${r.name}`} className="hover:bg-pearl/35">
                      <td className="p-5 font-medium text-ink">{r.name}</td>
                      <td className="p-5 font-mono text-[12px] text-muted">
                        {r.sku}
                      </td>
                      <td className="p-5 text-center font-medium">{r.units}</td>
                      <td className="p-5 text-right font-semibold text-plum-noir">
                        {formatMoney(r.revenue, "USD", {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="px-6 py-20 text-center text-[14px] font-light text-muted">
              No product sales match the selected filters ({orders.length} total
              orders recorded).
            </div>
          )
        ) : filteredOrders.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] border-collapse text-left text-[13px]">
              <thead>
                <tr className="border-b border-border-pearl bg-pearl/50 text-[11px] font-semibold uppercase tracking-wider text-muted">
                  <th className="p-5">Order #</th>
                  <th className="p-5">Date</th>
                  <th className="p-5">Customer</th>
                  <th className="p-5 text-center">Provider</th>
                  <th className="p-5 text-center">Status</th>
                  <th className="p-5 text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-pearl">
                {filteredOrders.map((o) => (
                  <tr key={o.orderNumber} className="hover:bg-pearl/35">
                    <td className="p-5 font-mono text-[12px] font-semibold text-ink">
                      {o.orderNumber}
                    </td>
                    <td className="whitespace-nowrap p-5 text-[12px] text-muted">
                      {new Date(o.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </td>
                    <td className="p-5 font-medium text-ink">{o.customerName}</td>
                    <td className="p-5 text-center text-[12px] uppercase text-muted">
                      {o.paymentProvider}
                    </td>
                    <td className="p-5 text-center">
                      <span className="rounded-full border border-border-pearl bg-pearl px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-plum-noir">
                        {o.status}
                      </span>
                    </td>
                    <td className="whitespace-nowrap p-5 text-right font-semibold text-plum-noir">
                      {formatMoney(Number(o.totalAmount), o.currency, {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="px-6 py-20 text-center text-[14px] font-light text-muted">
            No order data available for the selected filters.
          </div>
        )}
      </div>
    </div>
  );
}
