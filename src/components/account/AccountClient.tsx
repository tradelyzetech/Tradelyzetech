"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { formatMoney, type SupportedCurrency } from "@/config/currency";
import type { InvoiceData } from "@/lib/invoice";
import { DownloadInvoiceButton } from "@/components/orders/DownloadInvoiceButton";

export interface AccountOrderItem {
  id: string;
  productName: string;
  sku: string | null;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
  selectedSize: string | null;
  selectedColour: string | null;
  selectedShape: string | null;
  selectedKarat: string | null;
  engravingText: string | null;
  engravingFont: string | null;
}

export interface AccountOrder {
  id: string;
  orderNumber: string;
  status: string;
  paymentStatus: string;
  paymentProvider: string;
  currency: SupportedCurrency;
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
  createdAt: string;
  estimatedDeliveryDate: string | null;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: InvoiceData["shippingAddress"];
  items: AccountOrderItem[];
}

interface AccountClientProps {
  fullName: string;
  email: string;
  orders: AccountOrder[];
}

function getStatusBadgeClass(status: string): string {
  switch (String(status).toLowerCase()) {
    case "placed":
    case "pending":
      return "bg-pearl text-plum-noir border border-plum-noir/25";
    case "confirmed":
    case "crafting":
    case "shipped":
    case "delivered":
      return "bg-plum-noir text-pure-white border border-plum-noir";
    case "cancelled":
      return "bg-red-50 text-red-800 border border-red-200";
    default:
      return "bg-pearl text-ink border border-border-pearl";
  }
}

export default function AccountClient({
  fullName,
  email,
  orders,
}: AccountClientProps) {
  const router = useRouter();

  const handleSignOut = async () => {
    try {
      const supabase = createSupabaseBrowserClient();
      await supabase.auth.signOut();
      router.push("/shop");
      router.refresh();
    } catch (err) {
      console.error("Error signing out:", err);
    }
  };

  return (
    <div className="w-full min-h-[70svh] bg-pearl text-ink">
      <div className="py-12 md:py-16 px-4 sm:px-6 lg:px-8 max-w-[1600px] mx-auto w-full">
        {/* Welcome Header */}
        <div className="mb-10 text-center md:text-left">
          <h1 className="font-cormorant text-[36px] sm:text-[42px] font-normal text-ink mb-1">
            Welcome, {fullName}
          </h1>
          <p className="font-inter text-sm text-muted">
            Manage your details and view your order history below.
          </p>
        </div>

        {/* Account Dashboard Layout (verbatim 2/1 split) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* My Orders Card */}
          <div className="md:col-span-2 bg-pure-white p-8 border border-border-pearl rounded-none flex flex-col justify-between min-h-[300px]">
            <div>
              <h2 className="font-cormorant text-2xl text-ink border-b border-border-pearl pb-4 mb-6">
                My Orders
              </h2>
              {orders.length > 0 ? (
                <div className="space-y-4 max-h-[540px] overflow-y-auto pr-2 custom-scrollbar">
                  {orders.map((order) => {
                    const itemCount = order.items.reduce(
                      (sum, item) => sum + (item.quantity || 1),
                      0
                    );

                    const invoiceData: InvoiceData = {
                      orderNumber: order.orderNumber,
                      createdAt: order.createdAt,
                      customerName: order.customerName,
                      customerEmail: order.customerEmail,
                      customerPhone: order.customerPhone,
                      currency: order.currency,
                      subtotal: order.subtotal,
                      discount: order.discount,
                      shipping: order.shipping,
                      tax: order.tax,
                      total: order.total,
                      paymentProvider: order.paymentProvider,
                      paymentStatus: order.paymentStatus,
                      shippingAddress: order.shippingAddress,
                      items: order.items.map((i) => ({
                        productName: i.productName,
                        sku: i.sku,
                        quantity: i.quantity,
                        unitPrice: i.unitPrice,
                        lineTotal: i.lineTotal,
                      })),
                    };

                    return (
                      <div
                        key={order.id}
                        className="border border-border-pearl p-5 bg-pearl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 transition-all duration-300 hover:border-plum-noir/50 cursor-pointer"
                        onClick={() =>
                          router.push(`/order-confirmed/${order.id}`)
                        }
                      >
                        <div className="space-y-1.5 font-inter">
                          <div className="flex flex-wrap items-center gap-3">
                            <span className="font-mono font-medium text-[14px] text-ink">
                              {order.orderNumber}
                            </span>
                            <span
                              className={`inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-semibold tracking-wider uppercase ${getStatusBadgeClass(
                                order.status
                              )}`}
                            >
                              {order.status || "pending"}
                            </span>
                          </div>
                          <div className="text-[12px] text-muted font-light">
                            Date:{" "}
                            {new Date(order.createdAt).toLocaleDateString(
                              "en-US",
                              {
                                month: "short",
                                day: "numeric",
                                year: "numeric",
                              }
                            )}
                          </div>
                          {order.estimatedDeliveryDate && (
                            <div className="text-[12px] text-plum-noir font-medium mt-0.5">
                              Estimated Delivery:{" "}
                              {new Date(
                                order.estimatedDeliveryDate
                              ).toLocaleDateString("en-US", {
                                month: "short",
                                day: "numeric",
                                year: "numeric",
                              })}
                            </div>
                          )}
                          <div className="text-[12px] text-ink/80 mb-2">
                            {itemCount} {itemCount === 1 ? "item" : "items"}
                          </div>

                          {/* Item Details List */}
                          {order.items.length > 0 && (
                            <div className="mt-3 space-y-3 border-t border-border-pearl pt-3">
                              {order.items.map((item) => {
                                const variationDetails = [
                                  item.selectedSize
                                    ? `Size: ${item.selectedSize}`
                                    : null,
                                  item.selectedColour
                                    ? `Metal: ${item.selectedColour}`
                                    : null,
                                  item.selectedShape
                                    ? `Shape: ${
                                        item.selectedShape
                                          .charAt(0)
                                          .toUpperCase() +
                                        item.selectedShape.slice(1)
                                      }`
                                    : null,
                                  item.selectedKarat
                                    ? `Karat: ${item.selectedKarat}`
                                    : null,
                                ]
                                  .filter(Boolean)
                                  .join(" • ");

                                return (
                                  <div
                                    key={item.id}
                                    className="flex flex-col"
                                  >
                                    <span className="text-[13px] text-ink font-medium">
                                      {item.productName}{" "}
                                      {item.quantity > 1
                                        ? `x${item.quantity}`
                                        : ""}
                                    </span>
                                    {variationDetails && (
                                      <span className="text-[11px] text-muted mt-0.5">
                                        {variationDetails}
                                      </span>
                                    )}
                                    {item.engravingText && (
                                      <div className="mt-1.5 inline-block bg-pure-white border border-plum-noir/25 text-ink px-2.5 py-1.5 rounded self-start">
                                        <span className="text-[9px] font-semibold tracking-wider block mb-0.5 uppercase text-plum-noir">
                                          Personalization
                                        </span>
                                        <span className="text-[11px]">
                                          Font:{" "}
                                          <strong>
                                            {item.engravingFont || "Standard"}
                                          </strong>{" "}
                                          — Text:{" "}
                                          <strong>
                                            &quot;{item.engravingText}&quot;
                                          </strong>
                                        </span>
                                      </div>
                                    )}
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </div>

                        <div className="flex sm:flex-col items-baseline sm:items-end justify-between sm:justify-center gap-1 font-inter shrink-0">
                          <span className="text-[11px] uppercase tracking-wider text-muted font-light sm:block hidden">
                            Total Amount
                          </span>
                          <span className="text-[16px] font-medium text-ink">
                            {formatMoney(order.total, order.currency, {
                              minimumFractionDigits: 2,
                              maximumFractionDigits: 2,
                            })}
                          </span>
                          <DownloadInvoiceButton
                            invoiceData={invoiceData}
                            className="mt-2 text-[10px] uppercase tracking-wider text-plum-noir hover:underline font-medium"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-10 text-center">
                  <p className="font-inter text-sm text-muted mb-6">
                    No orders yet. Start shopping!
                  </p>
                  <Link
                    href="/shop"
                    className="bg-plum-noir text-pure-white font-inter font-medium text-[11px] tracking-[1.5px] uppercase py-3 px-8 hover:bg-velvet-noir transition-colors duration-300"
                  >
                    SHOP NOW
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Details & Sign Out Column */}
          <div className="space-y-8">
            <div className="bg-pure-white p-8 border border-border-pearl rounded-none">
              <h2 className="font-cormorant text-2xl text-ink border-b border-border-pearl pb-4 mb-6">
                My Details
              </h2>
              <div className="space-y-4 font-inter text-sm">
                <div>
                  <span className="block text-[11px] uppercase tracking-wider text-muted mb-1">
                    Full Name
                  </span>
                  <span className="text-ink font-medium">
                    {fullName || "—"}
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] uppercase tracking-wider text-muted mb-1">
                    Email Address
                  </span>
                  <span className="text-ink font-medium break-all">
                    {email || "—"}
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-pure-white p-8 border border-border-pearl rounded-none space-y-3">
              <h2 className="font-cormorant text-2xl text-ink border-b border-border-pearl pb-4 mb-4">
                Account Actions
              </h2>
              <Link
                href="/wishlist"
                className="block w-full text-center border border-plum-noir text-plum-noir font-inter font-medium text-[11px] tracking-[1.5px] uppercase py-3 hover:bg-pearl transition-colors duration-300"
              >
                VIEW SAVED WISHLIST
              </Link>
              <button
                type="button"
                onClick={handleSignOut}
                className="w-full bg-plum-noir text-pure-white font-inter font-medium text-[11px] tracking-[1.5px] uppercase py-3 hover:bg-velvet-noir transition-colors duration-300"
              >
                SIGN OUT
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
