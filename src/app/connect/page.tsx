import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MessageCircle } from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: `Connect With Us | ${BRAND_CONFIG.name}`,
  description:
    "Follow our journey on social media. See our daily drops, crafting process, styling ideas and custom diamond designs.",
  alternates: { canonical: "/connect" },
};

export default function ConnectPage() {
  const whatsappUrl = buildWhatsAppUrl(
    `Hello ${BRAND_CONFIG.name}, I would love to connect regarding your lab-grown diamond jewelry.`
  );
  const hashtag = `#${BRAND_CONFIG.name.replace(/\s+/g, "")}`;

  const socialChannels = [
    {
      name: "Instagram",
      description: "Daily drops, styling ideas & behind the scenes",
      link: BRAND_CONFIG.social.instagram || "",
      cta: "FOLLOW US",
      external: true,
      icon: (
        <svg
          className="w-8 h-8 text-plum-noir transition-colors duration-300 group-hover:text-pure-white"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
        </svg>
      ),
    },
    {
      name: "Facebook",
      description: "Updates, offers and community conversations",
      link: BRAND_CONFIG.social.facebook || "",
      cta: "FOLLOW US",
      external: true,
      icon: (
        <svg
          className="w-8 h-8 text-plum-noir transition-colors duration-300 group-hover:text-pure-white"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      ),
    },
    {
      name: "YouTube",
      description: "Watch our crafting process and diamond education",
      link: "",
      cta: "FOLLOW US",
      external: true,
      icon: (
        <svg
          className="w-8 h-8 text-plum-noir transition-colors duration-300 group-hover:text-pure-white"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.517 0-9.388.508a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.871.508 9.388.508 9.388.508s7.517 0 9.388-.508a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      ),
    },
    {
      name: "Pinterest",
      description: "Mood boards, styling guides and inspiration",
      link: BRAND_CONFIG.social.pinterest || "",
      cta: "FOLLOW US",
      external: true,
      icon: (
        <svg
          className="w-8 h-8 text-plum-noir transition-colors duration-300 group-hover:text-pure-white"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12.24 2C6.98 2 2.75 6.22 2.75 11.49c0 4.04 2.5 7.51 6.06 8.92-.08-.75-.15-1.9.03-2.72l1.6-6.79s-.4-.82-.4-2.02c0-1.9 1.1-3.31 2.47-3.31 1.16 0 1.72.87 1.72 1.92 0 1.17-.74 2.92-1.13 4.54-.32 1.36.68 2.47 2.02 2.47 2.43 0 4.3-2.56 4.3-6.25 0-3.27-2.35-5.55-5.7-5.55-3.89 0-6.17 2.92-6.17 5.93 0 1.17.45 2.43 1.02 3.12.11.13.13.25.09.4l-.38 1.55c-.06.26-.2.32-.47.2-1.77-.82-2.88-3.41-2.88-5.49 0-4.47 3.25-8.58 9.37-8.58 4.92 0 8.74 3.51 8.74 8.19 0 4.89-3.08 8.83-7.36 8.83-1.44 0-2.79-.75-3.25-1.63l-.88 3.37c-.32 1.23-1.18 2.77-1.76 3.71A9.74 9.74 0 0 0 12.25 22c5.27 0 9.5-4.23 9.5-9.5C21.75 6.22 17.51 2 12.24 2z" />
        </svg>
      ),
    },
    {
      name: "Email Concierge",
      description: `Reach our client desk directly at ${BRAND_CONFIG.contact.email}`,
      link: `mailto:${BRAND_CONFIG.contact.email}`,
      cta: "EMAIL US",
      external: false,
      icon: (
        <Mail className="w-8 h-8 text-plum-noir transition-colors duration-300 group-hover:text-pure-white" />
      ),
    },
    {
      name: "WhatsApp",
      description: "Chat with us directly for custom orders & sizing",
      link: whatsappUrl,
      cta: "CHAT NOW",
      external: true,
      icon: (
        <MessageCircle className="w-8 h-8 text-plum-noir transition-colors duration-300 group-hover:text-pure-white" />
      ),
    },
  ];

  return (
    <div className="w-full bg-pure-white">
      {/* Page Hero */}
      <section className="bg-pearl py-16 md:py-24 text-center px-4 border-b border-border-pearl">
        <div className="max-w-3xl mx-auto">
          <h1 className="font-cormorant text-[40px] md:text-[52px] text-ink font-normal leading-tight">
            Connect With Us
          </h1>
          <p className="font-inter text-[16px] text-muted mt-[12px] font-normal max-w-md mx-auto">
            Follow our journey. See every piece up close.
          </p>
        </div>
      </section>

      {/* Social Cards Section */}
      <section className="bg-pure-white py-16 md:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1600px] mx-auto">
          <h2 className="font-cormorant text-[32px] text-ink text-center mb-12 font-normal">
            Find Us On
          </h2>

          {/* Grid layout: 1 col on mobile, 2 col on tablet, 3 col on desktop */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
            {socialChannels.map((channel) => (
              <div
                key={channel.name}
                className="group w-full max-w-md bg-pure-white border border-border-pearl rounded-[8px] p-8 md:p-10 flex flex-col items-center text-center transition-all duration-300 hover:border-plum-noir hover:shadow-lg hover:-translate-y-0.5"
              >
                {/* Platform Icon Wrapper */}
                <div className="w-16 h-16 rounded-full border border-border-pearl flex items-center justify-center bg-pearl group-hover:border-plum-noir group-hover:bg-plum-noir transition-all duration-300 mb-6">
                  {channel.icon}
                </div>

                {/* Platform Name */}
                <h3 className="font-cormorant text-[22px] text-ink font-normal mb-2">
                  {channel.name}
                </h3>

                {/* Short Description */}
                <p className="font-inter text-[14px] text-muted font-normal leading-relaxed mb-6 flex-grow">
                  {channel.description}
                </p>

                {/* Action Link */}
                {channel.link ? (
                  <a
                    href={channel.link}
                    target={channel.external ? "_blank" : undefined}
                    rel={channel.external ? "noopener noreferrer" : undefined}
                    className="font-inter font-medium text-[12px] uppercase tracking-[2px] text-plum-noir hover:underline transition-all duration-200 mt-auto"
                  >
                    {channel.cta}
                  </a>
                ) : (
                  <Link
                    href="/contact"
                    className="font-inter font-medium text-[11px] uppercase tracking-[2px] text-muted hover:text-plum-noir transition-colors mt-auto"
                  >
                    COMING SOON
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Banner */}
      <section className="bg-plum-noir py-[60px] px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-cormorant italic text-[36px] text-pure-white font-normal mb-3">
            Tag us in your photos
          </h2>
          <p className="font-inter text-[15px] text-pearl/90 tracking-wide font-normal max-w-3xl mx-auto">
            Use {hashtag} and get featured on our page.
          </p>
        </div>
      </section>
    </div>
  );
}
