import Link from "next/link";
import { desc, eq, or, sql } from "drizzle-orm";
import { getDb } from "@/db";
import { orders } from "@/db/schema";
import { getAuthenticatedUser } from "@/lib/supabase/admin";
import { formatMoney } from "@/config/currency";

export const dynamic = "force-dynamic";

export default async function AccountPage() {
  const user = await getAuthenticatedUser();

  if (!user) {
    return (
      <div className="mx-auto max-w-xl px-6 py-24 text-center">
        <p className="text-[11px] uppercase tracking-[0.24em] text-muted">
          Client Portal
        </p>
        <h1 className="mt-2 font-serif text-4xl font-light text-ink">
          Your Account
        </h1>
        <p className="mt-3 text-sm text-muted">
          Sign in to view your order history, track insured shipments, and
          manage saved favorites.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Link
            href="/account/login"
            className="bg-plum-noir px-8 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-pure-white hover:bg-velvet-noir"
          >
            Sign In
          </Link>
          <Link
            href="/account/register"
            className="border border-plum-noir px-8 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-plum-noir hover:bg-pearl"
          >
            Create Account
          </Link>
        </div>
      </div>
    );
  }

  const db = getDb();
  const userEmail = (user.email || "").toLowerCase();
  const myOrders = await db
    .select()
    .from(orders)
    .where(
      or(
        eq(orders.customerId, user.id),
        sql`lower(${orders.customerEmail}) = ${userEmail}`
      )
    )
    .orderBy(desc(orders.createdAt));

  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 py-10 sm:py-14">
      <div className="border-b border-border-pearl pb-6">
        <p className="text-[11px] uppercase tracking-[0.22em] text-muted">
          Signed in as {user.email}
        </p>
        <h1 className="mt-2 font-serif text-4xl font-light text-ink">
          Order History
        </h1>
      </div>

      {myOrders.length === 0 ? (
        <div className="mt-10 border border-border-pearl bg-pearl p-14 text-center">
          <p className="font-serif text-2xl text-ink">No orders yet</p>
          <Link
            href="/shop"
            className="mt-6 inline-block bg-plum-noir px-7 py-3 text-xs font-medium uppercase tracking-[0.2em] text-pure-white hover:bg-velvet-noir"
          >
            Explore Collection
          </Link>
        </div>
      ) : (
        <ul className="mt-8 space-y-4">
          {myOrders.map((order) => (
            <li
              key={order.id}
              className="flex flex-wrap items-center justify-between gap-4 border border-border-pearl p-6"
            >
              <div>
                <p className="font-serif text-2xl text-ink">
                  {order.orderNumber}
                </p>
                <p className="text-xs text-muted uppercase tracking-[0.14em]">
                  {order.status} · Payment {order.paymentStatus}
                </p>
              </div>
              <span className="font-semibold text-plum-noir">
                {formatMoney(Number(order.totalAmount), order.currency, {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
