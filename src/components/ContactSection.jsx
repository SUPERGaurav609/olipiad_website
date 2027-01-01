import React, { useEffect, useState } from "react";
import { CheckCircle2, Mail, MapPin, Phone, Send } from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { DISTRICTS_REACHED, ORG_INFO } from "../data/samitiData";
import { useSiteContent } from "../context/SiteContentContext";
import { apiRequest } from "../lib/api";

const ENQUIRY_TYPES = [
  "Join Our Mission / Volunteer",
  "UP Talent Olympiad Registration",
  "Student Result / Answer Key Query",
  "Scholarship & Mentorship Support",
  "School / Learning Centre Partnership",
  "Sarva Shiksha Ratan Award Nomination",
];

export function ContactSection({ selectedTopic = "" }) {
  const { content } = useSiteContent();
  const org = content.settings?.orgInfo || ORG_INFO;
  const districts = content.mission?.districts || DISTRICTS_REACHED;
  const [form, setForm] = useState({
    name: "",
    phone: "",
    district: "Balrampur",
    topic: ENQUIRY_TYPES[0],
    message: "",
  });

  useEffect(() => {
    if (selectedTopic && ENQUIRY_TYPES.includes(selectedTopic)) {
      setForm((prev) => ({ ...prev, topic: selectedTopic }));
    }
  }, [selectedTopic]);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (submitted) setSubmitted(false);
    if (submitError) setSubmitError("");
  };

  const buildWhatsAppUrl = () => {
    const lines = [
      `Namaste ${org.name},`,
      `Name: ${form.name.trim() || "Well-wisher"}`,
      `Phone: ${form.phone.trim() || "Not provided"}`,
      `District: ${form.district}`,
      `Topic: ${form.topic}`,
      form.message.trim() ? `Message: ${form.message.trim()}` : null,
    ].filter(Boolean);

    return `https://wa.me/${org.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const hasBackend = Boolean(import.meta.env.VITE_API_BASE_URL) || import.meta.env.DEV;
    if (!hasBackend) {
      window.open(buildWhatsAppUrl(), "_blank", "noopener,noreferrer");
      setSubmitted(true);
      setSubmitError("");
      return;
    }
    setSubmitting(true);
    setSubmitError("");
    try {
      await apiRequest("/api/public/inquiries", {
        method: "POST",
        body: JSON.stringify(form),
      });
      setSubmitted(true);
    } catch (error) {
      setSubmitError(error.message || "Could not submit your enquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section-soft-gradient border-t border-[#93C5FD]/45 py-9 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left Direct Contact Details */}
          <div className="flex flex-col lg:col-span-5">
            <div>
              <span className="eyebrow-gradient-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-[12px] font-bold tracking-[0.06em] uppercase">
                Contact &amp; Enquiry
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Connect With Our Balrampur Desk
              </h2>
              <p className="mt-3 text-[16px] leading-relaxed text-[#334155]">
                Whether you are a student seeking Olympiad updates, a school coordinator, or a
                supporter ready to contribute, our team responds directly.
              </p>
            </div>

            {/* Direct contact cards stretched to align flush with right card bottom */}
            <div className="mt-6 flex flex-1 flex-col gap-4">
              <a
                href={org.phoneHref}
                className="editorial-card flex flex-1 items-center gap-4 rounded-2xl p-4 sm:px-5"
              >
                <div className="icon-brand-gradient flex h-11 w-11 shrink-0 items-center justify-center rounded-xl">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[11.5px] font-bold tracking-[0.06em] text-[#475569] uppercase">
                    Direct Helpline
                  </p>
                  <p className="text-[16px] font-bold text-[#0F1D42] tabular-nums">{org.phone}</p>
                </div>
              </a>

              <a
                href={org.emailHref}
                className="editorial-card flex flex-1 items-center gap-4 rounded-2xl p-4 sm:px-5"
              >
                <div className="icon-brand-gradient flex h-11 w-11 shrink-0 items-center justify-center rounded-xl">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[11.5px] font-bold tracking-[0.06em] text-[#475569] uppercase">
                    Official Email
                  </p>
                  <p className="text-[16px] font-bold text-[#0F1D42] break-all">
                    {org.email}
                  </p>
                </div>
              </a>

              <div className="editorial-card flex flex-1 items-center gap-4 rounded-2xl p-4 sm:px-5">
                <div className="icon-brand-gradient flex h-11 w-11 shrink-0 items-center justify-center rounded-xl">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[11.5px] font-bold tracking-[0.06em] text-[#475569] uppercase">
                    Headquarters
                  </p>
                  <p className="text-[15px] font-bold text-[#0F1D42]">{org.location}</p>
                  <p className="text-[13px] text-[#475569]">Registered NGO · Serving Since {org.foundedYear}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Enquiry Form + Formatted WhatsApp Action */}
          <div className="flex flex-col lg:col-span-7">
            <div className="editorial-card flex-1 rounded-2xl p-6 sm:p-8">
              <h3 className="text-[20px] font-bold text-[#0F1D42]">Send an Enquiry</h3>
              <p className="mt-1 text-[14.5px] text-[#475569]">
                Submit your message below or send it directly as a formatted WhatsApp enquiry.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[13px] font-semibold text-[#0F1D42]"
                    >
                      Full Name <span className="text-[#9B1C23]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="e.g., Aarav Verma"
                      className="mt-1.5 w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-[14.5px] text-[#0F1D42] placeholder:text-[#94A3B8] focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-[13px] font-semibold text-[#0F1D42]"
                    >
                      Phone / WhatsApp Number <span className="text-[#9B1C23]">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="10-digit mobile number"
                      className="mt-1.5 w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-[14.5px] text-[#0F1D42] placeholder:text-[#94A3B8] focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-district"
                      className="block text-[13px] font-semibold text-[#0F1D42]"
                    >
                      District
                    </label>
                    <select
                      id="contact-district"
                      name="district"
                      value={form.district}
                      onChange={handleChange}
                      className="mt-1.5 w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-[14.5px] text-[#0F1D42] focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
                    >
                      {districts.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                      <option value="Other District (Uttar Pradesh)">
                        Other District (Uttar Pradesh)
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block text-[13px] font-semibold text-[#0F1D42]"
                    >
                      Enquiry Category
                    </label>
                    <select
                      id="contact-topic"
                      name="topic"
                      value={form.topic}
                      onChange={handleChange}
                      className="mt-1.5 w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-[14.5px] text-[#0F1D42] focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
                    >
                      {ENQUIRY_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[13px] font-semibold text-[#0F1D42]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Share your school name, student class, or how you would like to contribute..."
                    className="mt-1.5 w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-[14.5px] text-[#0F1D42] placeholder:text-[#94A3B8] focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
                  />
                </div>

                {submitted && (
                  <div
                    role="status"
                    className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-[13.5px] text-emerald-900"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                    <div>
                      <p className="font-semibold">Enquiry received for {form.name || "you"}.</p>
                      <p className="mt-0.5 text-emerald-800">
                        You can also follow up via WhatsApp or email{" "}
                        <a href={org.emailHref} className="underline font-medium">
                          {org.email}
                        </a>
                        .
                      </p>
                    </div>
                  </div>
                )}
                {submitError && (
                  <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3.5 text-[13.5px] font-medium text-red-800">
                    {submitError}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-brand-gradient inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-[13.5px] font-semibold shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 disabled:cursor-wait disabled:opacity-70"
                  >
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    {submitting ? "Submitting…" : "Submit Enquiry"}
                  </button>

                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary-gradient inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-[13.5px] font-semibold hover:border-[#15803D] hover:text-[#15803D]"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                    Send via WhatsApp
                  </a>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
