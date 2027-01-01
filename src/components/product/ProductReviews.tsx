import Link from "next/link";
import { ShieldCheck, Award, MessageSquarePlus } from "lucide-react";
import type { ReviewView } from "@/lib/catalog";
import { BRAND_CONFIG } from "@/config/brand";

interface ProductReviewsProps {
  reviews: ReviewView[];
  count: number;
  average: number;
  productSlug?: string;
}

export function ProductReviews({
  reviews,
  count,
  average,
  productSlug,
}: ProductReviewsProps) {
  const loginHref = productSlug
    ? `/account/login?redirect=${encodeURIComponent(`/shop/${productSlug}`)}`
    : "/account/login";

  return (
    <section
      id="reviews-section"
      className="w-full bg-pearl border-t border-border-pearl py-14 md:py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="w-full">
        {/* Asymmetric Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-7 border-b border-border-pearl mb-10">
          <div>
            <span className="inline-flex items-center gap-2 font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-plum-noir mb-2.5">
              <span className="w-5 h-[1px] bg-plum-noir" aria-hidden="true" />
              Collector Impressions
            </span>
            <h2 className="font-cormorant text-[34px] sm:text-[42px] text-ink font-normal leading-tight">
              Verified Piece Reviews
            </h2>
          </div>

          <div className="flex items-center gap-4 bg-pure-white border border-border-pearl px-5 py-3.5 self-start md:self-auto">
            <div className="w-10 h-10 bg-plum-noir text-pure-white flex items-center justify-center shrink-0">
              <Award className="w-4 h-4 stroke-[1.6]" />
            </div>
            <div>
              <p className="font-cormorant text-[26px] leading-none text-ink">
                {count > 0 ? `${average.toFixed(1)} / 5.0` : "Verified Quality"}
              </p>
              <p className="font-inter text-[11px] text-muted mt-1">
                {count > 0
                  ? `Based on ${count} collector review${count !== 1 ? "s" : ""}`
                  : "Be the first collector to review this piece"}
              </p>
            </div>
          </div>
        </div>

        {/* Split Layout: Review Callout (Left 4 cols) + Approved Reviews Grid (Right 8 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Submission Callout Box */}
          <div className="lg:col-span-4 bg-pure-white border border-border-pearl p-6 sm:p-7">
            <div className="flex items-center gap-2 text-plum-noir mb-2">
              <MessageSquarePlus className="w-4 h-4 stroke-[1.6]" />
              <span className="font-inter text-[10.5px] uppercase tracking-[1.8px] font-medium">
                Share Your Experience
              </span>
            </div>
            <h3 className="font-cormorant text-[26px] text-ink leading-tight mb-4">
              Write a Collector Review
            </h3>

            <div className="bg-pearl border border-border-pearl p-5 space-y-4">
              <p className="font-inter font-light text-[13px] text-ink/85 leading-relaxed">
                Sign in to your {BRAND_CONFIG.name} account to share fit notes,
                craftsmanship feedback, and impressions of your piece.
              </p>
              <Link
                href={loginHref}
                className="inline-flex items-center justify-center w-full bg-plum-noir hover:bg-velvet-noir text-pure-white py-3.5 px-5 font-inter text-[11px] font-medium uppercase tracking-[1.8px] transition-colors"
              >
                Sign In to Review
              </Link>
            </div>
          </div>

          {/* Reviews List */}
          <div className="lg:col-span-8">
            {reviews.length === 0 ? (
              <div className="bg-pure-white border border-border-pearl p-8 sm:p-10 text-center">
                <p className="font-cormorant text-[28px] text-ink">
                  No collector reviews yet for this design.
                </p>
                <p className="font-inter font-light text-[13.5px] text-muted mt-2 max-w-md mx-auto">
                  Every order arrives IGI or GIA certified with complimentary
                  insured express delivery across the United States &amp;
                  Canada.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {reviews.map((review) => (
                  <article
                    key={review.id}
                    className="bg-pure-white border border-border-pearl p-6 flex flex-col justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-3">
                        <span className="inline-flex items-center gap-1.5 font-inter text-[11px] font-semibold uppercase tracking-[1px] text-plum-noir">
                          <ShieldCheck className="w-3.5 h-3.5 text-plum-noir" />
                          {review.rating}.0 / 5.0
                        </span>
                        <span className="font-inter text-[11px] text-muted">
                          {new Date(review.createdAt).toLocaleDateString(
                            "en-US",
                            {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            }
                          )}
                        </span>
                      </div>
                      {review.reviewText && (
                        <p className="font-cormorant italic text-[19px] text-ink leading-[1.6]">
                          &ldquo;{review.reviewText}&rdquo;
                        </p>
                      )}
                    </div>

                    <div className="pt-3 border-t border-border-pearl flex items-center justify-between">
                      <span className="font-inter text-[13px] font-medium text-ink">
                        {review.userName}
                      </span>
                      <span className="font-inter text-[10px] uppercase tracking-[1.4px] text-plum-noir">
                        {review.isVerifiedPurchase
                          ? "Verified Buyer"
                          : "Verified Collector"}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
