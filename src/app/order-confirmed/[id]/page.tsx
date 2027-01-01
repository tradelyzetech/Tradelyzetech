import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";

interface OrderConfirmedPageProps {
  params: Promise<{ id: string }>;
}

export default async function OrderConfirmedPage({
  params,
}: OrderConfirmedPageProps) {
  const { id } = await params;

  return (
    <div className="mx-auto flex min-h-[60svh] max-w-2xl flex-col items-center justify-center px-6 py-24 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-plum-noir text-pure-white mb-6">
        <CheckCircle2 className="h-8 w-8" />
      </div>
      <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-plum-noir">
        Thank You For Your Order
      </p>
      <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-light text-ink">
        Order {id}
      </h1>
      <p className="mt-4 max-w-md text-sm text-muted leading-relaxed">
        We have registered your order reference. Once payment confirmation is
        received, your official receipt and insured shipping details will be
        sent to your email.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          href="/track-order"
          className="inline-flex items-center gap-2 bg-plum-noir px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-pure-white hover:bg-velvet-noir"
        >
          <span>Track Order</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          href="/shop"
          className="border border-plum-noir px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-plum-noir hover:bg-pearl"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
