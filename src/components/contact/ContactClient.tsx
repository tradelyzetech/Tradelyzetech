"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Globe,
  Phone,
  Mail,
  Clock,
  Check,
  Package,
  ShieldCheck,
  RefreshCw,
  MessageCircle,
  ArrowRight,
} from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const INQUIRY_TOPICS = [
  "Order & Shipping Status",
  "Diamond & Ring Consultation",
  "30-Day Return or Exchange",
  "Resizing & Lifetime Warranty",
  "Custom Bespoke Design",
  "General Inquiry",
];

const ORDER_RELATED_TOPICS = new Set([
  "Order & Shipping Status",
  "30-Day Return or Exchange",
  "Resizing & Lifetime Warranty",
]);

export default function ContactClient() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    topic: "Diamond & Ring Consultation",
    orderNumber: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState("");

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "topic" && !ORDER_RELATED_TOPICS.has(value)
        ? { orderNumber: "" }
        : {}),
    }));
    if (submitError) setSubmitError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError("");

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim() ||
      !formData.message.trim()
    ) {
      setSubmitError(
        "Please fill in your name, email, phone number, and message."
      );
      return;
    }

    setIsSubmitting(true);
    try {
      const subject = formData.orderNumber.trim()
        ? `${formData.topic} (Order ${formData.orderNumber.trim().toUpperCase()})`
        : formData.topic;

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          subject,
          message: formData.message.trim(),
        }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(
          errData.error || "Unable to send your message right now."
        );
      }

      setSubmittedEmail(formData.email.trim());
      setSubmitted(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        topic: "Diamond & Ring Consultation",
        orderNumber: "",
        message: "",
      });
    } catch (err) {
      console.error("Error submitting contact form:", err);
      setSubmitError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const showOrderField = ORDER_RELATED_TOPICS.has(formData.topic);
  const whatsappUrl = buildWhatsAppUrl(
    `Hello ${BRAND_CONFIG.name}, I have an inquiry regarding your fine jewelry.`
  );
  const phoneDisplay = `+${BRAND_CONFIG.contact.whatsappNumber}`;

  const inputClass =
    "w-full bg-pure-white border border-border-pearl hover:border-plum-noir/60 focus:border-plum-noir px-3.5 py-3 text-[14.5px] font-inter text-ink placeholder:text-muted/60 focus:outline-none transition-colors rounded-sm";
  const labelClass =
    "block font-inter font-semibold text-[11px] text-ink uppercase tracking-[1.5px] mb-2";

  return (
    <div className="w-full bg-pure-white text-ink">
      {/* Hero Header */}
      <section className="w-full bg-plum-noir py-14 sm:py-20 text-center px-4">
        <div className="max-w-3xl mx-auto">
          <span className="font-inter text-[11px] uppercase tracking-[2.5px] text-pearl/80 block mb-3">
            Client Care &amp; Gemological Concierge
          </span>
          <h1 className="font-cormorant italic text-[40px] sm:text-[52px] text-pure-white leading-tight font-normal">
            Contact Us
          </h1>
          <p className="font-inter text-[14px] sm:text-[15px] text-pearl/85 tracking-[0.02em] mt-3 font-light max-w-xl mx-auto leading-relaxed">
            Questions about an engagement ring, insured USA &amp; Canada
            delivery, resizing, or a custom commission? Our jewelry specialists
            reply within 24 hours.
          </p>
        </div>
      </section>

      {/* Quick Self-Service Support Cards Strip */}
      <section className="bg-pure-white border-b border-border-pearl py-8 sm:py-10 px-4 sm:px-6 lg:px-10">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-5">
          <Link
            href="/track-order"
            className="group bg-pure-white border border-border-pearl hover:border-plum-noir rounded-sm p-5 flex items-start gap-4 transition-colors"
          >
            <div className="w-10 h-10 rounded-full bg-pearl flex items-center justify-center shrink-0">
              <Package className="w-4 h-4 text-plum-noir" />
            </div>
            <div>
              <h2 className="font-cormorant text-[21px] text-ink group-hover:text-plum-noir transition-colors">
                Track Your Order
              </h2>
              <p className="font-inter text-[12.5px] text-muted font-light mt-0.5">
                Check live status using your TLZ order number &amp; email.
              </p>
            </div>
          </Link>

          <Link
            href="/shipping-warranty"
            className="group bg-pure-white border border-border-pearl hover:border-plum-noir rounded-sm p-5 flex items-start gap-4 transition-colors"
          >
            <div className="w-10 h-10 rounded-full bg-pearl flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4 text-plum-noir" />
            </div>
            <div>
              <h2 className="font-cormorant text-[21px] text-ink group-hover:text-plum-noir transition-colors">
                US &amp; CA Shipping &amp; Warranty
              </h2>
              <p className="font-inter text-[12.5px] text-muted font-light mt-0.5">
                Insured express delivery, resizing &amp; Lifetime Warranty.
              </p>
            </div>
          </Link>

          <Link
            href="/return-refund-policy"
            className="group bg-pure-white border border-border-pearl hover:border-plum-noir rounded-sm p-5 flex items-start gap-4 transition-colors"
          >
            <div className="w-10 h-10 rounded-full bg-pearl flex items-center justify-center shrink-0">
              <RefreshCw className="w-4 h-4 text-plum-noir" />
            </div>
            <div>
              <h2 className="font-cormorant text-[21px] text-ink group-hover:text-plum-noir transition-colors">
                30-Day Free Returns
              </h2>
              <p className="font-inter text-[12.5px] text-muted font-light mt-0.5">
                Request an RMA &amp; prepaid insured US/CA return instructions.
              </p>
            </div>
          </Link>
        </div>
      </section>

      {/* Main Two-Column Section */}
      <section className="bg-pearl py-12 sm:py-16 px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-[440px_1fr] xl:grid-cols-[500px_1fr] gap-8 xl:gap-12 items-start">
          {/* Left Column: Studio Info + WhatsApp + Coverage Card */}
          <div className="space-y-6">
            <div className="bg-pure-white border border-border-pearl rounded-sm p-6 sm:p-8 space-y-5 shadow-xs">
              <div>
                <span className="font-inter text-[10px] font-semibold uppercase tracking-[2px] text-plum-noir block mb-1.5">
                  Client Concierge Desk
                </span>
                <h2 className="font-cormorant text-[28px] text-ink font-normal">
                  Get in Touch
                </h2>
              </div>

              <div className="space-y-4 border-t border-border-pearl pt-5">
                <div className="flex items-start gap-3.5 text-[14px] font-inter text-ink leading-relaxed">
                  <Globe className="w-4 h-4 text-plum-noir shrink-0 mt-1" />
                  <span>
                    Serving collectors across the United States &amp; Canada in
                    USD &amp; CAD
                  </span>
                </div>

                <div className="flex items-center gap-3.5 text-[14px] font-inter text-ink">
                  <Phone className="w-4 h-4 text-plum-noir shrink-0" />
                  <a
                    href={`tel:${phoneDisplay}`}
                    className="hover:text-plum-noir transition-colors font-medium"
                  >
                    {phoneDisplay}
                  </a>
                </div>

                <div className="flex items-center gap-3.5 text-[14px] font-inter text-ink">
                  <Mail className="w-4 h-4 text-plum-noir shrink-0" />
                  <a
                    href={`mailto:${BRAND_CONFIG.contact.email}`}
                    className="hover:text-plum-noir transition-colors break-all"
                  >
                    {BRAND_CONFIG.contact.email}
                  </a>
                </div>

                <div className="flex items-start gap-3.5 text-[13.5px] font-inter text-muted leading-relaxed">
                  <Clock className="w-4 h-4 text-plum-noir shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-medium text-ink">
                      Hours: Mon &ndash; Sat, 9:00 AM &ndash; 6:00 PM EST
                    </span>
                    <span className="block text-[12px] text-muted mt-0.5">
                      Email &amp; Concierge Support replies within 24 hours
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-4 bg-plum-noir hover:bg-velvet-noir text-pure-white font-inter font-medium text-[11px] tracking-[1.6px] uppercase flex items-center justify-center gap-2 transition-colors rounded-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Private Consultation & Service Card */}
            <div className="bg-velvet-noir text-pure-white border border-pure-white/15 rounded-sm p-6 sm:p-8 space-y-4">
              <span className="font-inter text-[10px] font-semibold uppercase tracking-[2px] text-pearl/80 block">
                Complimentary Guidance
              </span>
              <h3 className="font-cormorant text-[26px] font-normal leading-snug">
                Direct Diamond &amp; Sizing Support
              </h3>
              <p className="font-inter text-[13px] text-pearl/80 font-light leading-relaxed">
                Whether comparing Oval vs. Radiant proportions, checking US/CA
                ring size conversions, or confirming an anniversary arrival
                date, our team works directly with you from selection to
                delivery.
              </p>
              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  href="/size-guide"
                  className="inline-flex items-center gap-1.5 font-inter text-[11px] uppercase tracking-[1.5px] text-pure-white hover:text-pearl transition-colors"
                >
                  <span>Size Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/custom-order"
                  className="inline-flex items-center gap-1.5 font-inter text-[11px] uppercase tracking-[1.5px] text-pearl/85 hover:text-pure-white transition-colors"
                >
                  <span>Custom Design</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column: Concierge Message Form */}
          <div className="bg-pure-white border border-border-pearl rounded-sm p-6 sm:p-10 shadow-xs">
            {submitted ? (
              <div className="text-center flex flex-col items-center py-10 px-2">
                <div className="w-16 h-16 rounded-full bg-pearl border border-border-pearl flex items-center justify-center text-plum-noir mb-6">
                  <Check className="w-8 h-8 stroke-[2.2]" />
                </div>
                <h2 className="font-cormorant text-[34px] text-ink font-normal mb-3">
                  Message Received
                </h2>
                <p className="font-inter text-[15px] text-muted leading-relaxed font-light mb-8 max-w-md">
                  Thank you! We&apos;ve logged your inquiry under{" "}
                  <strong className="font-semibold text-ink">
                    {submittedEmail}
                  </strong>
                  . Our specialist will respond within 24 hours.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 w-full max-w-sm">
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="flex-1 py-3.5 border border-plum-noir/40 hover:border-plum-noir font-inter text-[11px] font-medium uppercase tracking-[1.6px] text-ink transition-colors rounded-sm"
                  >
                    Send Another
                  </button>
                  <Link
                    href="/shop"
                    className="flex-1 py-3.5 bg-plum-noir hover:bg-velvet-noir font-inter text-[11px] font-medium uppercase tracking-[1.6px] text-pure-white text-center transition-colors rounded-sm"
                  >
                    Continue Shopping
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="border-b border-border-pearl pb-4">
                  <h2 className="font-cormorant text-[28px] sm:text-[32px] text-ink font-normal">
                    Send Us a Message
                  </h2>
                  <p className="font-inter text-[13px] text-muted font-light mt-1">
                    Select a topic below so our team can assist you faster.
                  </p>
                </div>

                {submitError && (
                  <div className="p-3.5 bg-red-50 border border-red-200 text-red-800 font-inter text-[13px] rounded-sm">
                    {submitError}
                  </div>
                )}

                {/* Inquiry Topic */}
                <div>
                  <label htmlFor="topic" className={labelClass}>
                    How Can We Help? <span className="text-plum-noir">*</span>
                  </label>
                  <div className="relative">
                    <select
                      id="topic"
                      name="topic"
                      value={formData.topic}
                      onChange={handleInputChange}
                      className={`${inputClass} appearance-none cursor-pointer pr-10`}
                    >
                      {INQUIRY_TOPICS.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3.5 text-muted">
                      <svg className="fill-current h-4 w-4" viewBox="0 0 20 20">
                        <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Conditional Order Number */}
                {showOrderField && (
                  <div>
                    <label htmlFor="orderNumber" className={labelClass}>
                      Order Number{" "}
                      <span className="text-muted lowercase tracking-normal font-normal">
                        (optional)
                      </span>
                    </label>
                    <input
                      type="text"
                      id="orderNumber"
                      name="orderNumber"
                      value={formData.orderNumber}
                      onChange={handleInputChange}
                      placeholder="e.g. TLZ-2026-441262"
                      className={inputClass}
                    />
                  </div>
                )}

                {/* Name & Email */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className={labelClass}>
                      Full Name <span className="text-plum-noir">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Hannah Carter"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className={labelClass}>
                      Email Address <span className="text-plum-noir">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="name@example.com"
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="phone" className={labelClass}>
                    Phone Number <span className="text-plum-noir">*</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="(555) 234-5678"
                    className={inputClass}
                  />
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className={labelClass}>
                    Message <span className="text-plum-noir">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell us how our team can assist you..."
                    className={`${inputClass} resize-y`}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-[52px] bg-plum-noir hover:bg-velvet-noir text-pure-white text-[12px] font-inter font-medium tracking-[2px] uppercase transition-colors rounded-sm cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "SENDING MESSAGE..." : "SEND MESSAGE"}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
