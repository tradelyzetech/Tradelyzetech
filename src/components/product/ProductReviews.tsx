import { Star, CheckCircle2 } from "lucide-react";
import type { ReviewView } from "@/lib/catalog";

interface ProductReviewsProps {
  reviews: ReviewView[];
  count: number;
  average: number;
}

export function ProductReviews({
  reviews,
  count,
  average,
}: ProductReviewsProps) {
  return (
    <section
      id="reviews"
      className="border-t border-border-pearl pt-16 mt-20"
    >
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end mb-10">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-muted">
            Collector Feedback
          </p>
          <h2 className="mt-2 font-serif text-3xl font-normal text-ink">
            Customer Reviews
          </h2>
        </div>

        {count > 0 ? (
          <div className="flex items-center gap-2 text-sm text-ink">
            <Star className="h-4 w-4 fill-plum-noir text-plum-noir" />
            <span className="font-semibold">{average.toFixed(1)}</span>
            <span className="text-muted">based on {count} reviews</span>
          </div>
        ) : null}
      </div>

      {reviews.length === 0 ? (
        <div className="border border-border-pearl bg-pearl px-6 py-12 text-center">
          <p className="font-serif text-2xl text-ink">No reviews yet</p>
          <p className="mt-2 text-xs text-muted">
            Verified collectors can share their experience once their piece
            arrives.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {reviews.map((rev) => (
            <article
              key={rev.id}
              className="border border-border-pearl bg-pure-white p-6"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className={`h-3.5 w-3.5 ${
                        idx < rev.rating
                          ? "fill-plum-noir text-plum-noir"
                          : "text-border-pearl"
                      }`}
                    />
                  ))}
                </div>
                {rev.isVerifiedPurchase ? (
                  <span className="inline-flex items-center gap-1 text-[10px] font-medium uppercase tracking-[0.14em] text-plum-noir">
                    <CheckCircle2 className="h-3 w-3" />
                    Verified
                  </span>
                ) : null}
              </div>
              {rev.reviewText ? (
                <p className="mt-4 text-sm leading-relaxed text-ink">
                  {rev.reviewText}
                </p>
              ) : null}
              <p className="mt-4 text-xs font-medium uppercase tracking-[0.14em] text-muted">
                {rev.userName}
              </p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
