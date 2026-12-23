"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { track } from "@vercel/analytics";
import { GOOGLE_MAPS_URL } from "@/lib/metadata";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
} from "lucide-react";
import type { ContactPageDict, FooterDict } from "@/lib/i18n";

interface ContactClientPageProps {
  dict: ContactPageDict;
  contactInfo: FooterDict["contactInfo"];
}

interface FormState {
  fullName: string;
  organization: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  website: string;
}

const SERVICE_SLUG_TO_OPTION: Record<string, string> = {
  "cadastru-sistematic": "cadastru",
  cadastru: "cadastru",
  "topografie-geodezie": "topografie",
  topografie: "topografie",
  "gis-cartografie": "gis",
  gis: "gis",
  "registrul-spatiilor-verzi": "rsv",
  rsv: "rsv",
  urbanism: "rsv",
  "consultanta-tehnica": "consultanta",
  consultanta: "consultanta",
};

function ServiceParamSync({
  onSelect,
}: {
  onSelect: (serviceValue: string) => void;
}) {
  const searchParams = useSearchParams();
  const rawService = searchParams.get("service");

  useEffect(() => {
    if (!rawService) return;
    const mapped = SERVICE_SLUG_TO_OPTION[rawService.toLowerCase()];
    if (mapped) {
      onSelect(mapped);
    }
  }, [rawService, onSelect]);

  return null;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  service?: string;
  message?: string;
}

export function ContactClientPage({
  dict,
  contactInfo,
}: ContactClientPageProps) {
  const [formData, setFormData] = useState<FormState>({
    fullName: "",
    organization: "",
    email: "",
    phone: "",
    service: "",
    message: "",
    website: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.fullName.trim()) {
      newErrors.fullName = dict.form.errorRequired;
    }

    if (!formData.email.trim()) {
      newErrors.email = dict.form.errorRequired;
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = dict.form.errorEmail;
    }

    if (!formData.phone.trim()) {
      newErrors.phone = dict.form.errorRequired;
    }

    if (!formData.service) {
      newErrors.service = dict.form.errorRequired;
    }

    if (!formData.message.trim()) {
      newErrors.message = dict.form.errorRequired;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || "Eroare la trimiterea mesajului.");
      }

      track("contact_form_submit", { service: formData.service });
      setIsSubmitted(true);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Eroare la trimiterea mesajului. Te rugăm să încerci din nou.";
      setErrors((prev) => ({
        ...prev,
        message,
      }));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetForm = () => {
    setFormData({
      fullName: "",
      organization: "",
      email: "",
      phone: "",
      service: "",
      message: "",
      website: "",
    });
    setErrors({});
    setIsSubmitted(false);
  };

  const handleServicePrefill = useCallback((serviceValue: string) => {
    setFormData((prev) => ({ ...prev, service: serviceValue }));
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900 selection:bg-primary-200 selection:text-primary-900 relative">
      <div className="absolute inset-0 bg-grid-slate-thin opacity-50 pointer-events-none" />
      <div className="flex-1 pt-28 md:pt-36 pb-16 md:pb-24 relative z-10">
        <div className="container mx-auto px-4 md:px-6 max-w-7xl">
          {/* Header Section */}
          <div className="max-w-3xl mb-12">
            <h1 className="heading-dominant text-slate-900 mb-6">
              {dict.title}
            </h1>

            <p className="text-lg md:text-xl text-slate-600 max-w-2xl">
              {dict.subtitle}
            </p>
          </div>

          {/* 2-Col Layout */}
          <div className="grid lg:grid-cols-2 gap-8 items-start">
            {/* LEFT COLUMN: Contact Cards */}
            <div className="h-full p-6 md:p-8 rounded-xl border border-slate-200 bg-white relative overflow-hidden shadow-card-subtle">
              <h2 className="text-xl font-bold text-slate-900 mb-6">
                {dict.details.infoTitle ?? dict.details.title}
              </h2>
              
              <div className="flex flex-col">
                <a
                  href={`tel:${contactInfo.phone.replace(/\s/g, "")}`}
                  onClick={() => track("phone_click", { location: "contact_page" })}
                  className="flex items-start gap-4 py-4 border-b border-slate-100 last:border-0 group"
                >
                  <div className="h-10 w-10 rounded-lg bg-primary-50 border border-primary-100 text-primary-700 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{dict.details.phoneLabel}</div>
                    <div className="text-sm font-semibold text-slate-900 mt-0.5 group-hover:text-primary-600 transition-colors duration-150 tabular-nums">{dict.details.phoneValue}</div>
                  </div>
                </a>

                <a
                  href={`mailto:${contactInfo.email}`}
                  onClick={() => track("email_click", { location: "contact_page" })}
                  className="flex items-start gap-4 py-4 border-b border-slate-100 last:border-0 group"
                >
                  <div className="h-10 w-10 rounded-lg bg-primary-50 border border-primary-100 text-primary-700 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{dict.details.emailLabel}</div>
                    <div className="text-sm font-semibold text-slate-900 mt-0.5 break-all group-hover:text-primary-600 transition-colors duration-150">{dict.details.emailValue}</div>
                  </div>
                </a>

                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => track("maps_click", { location: "contact_page" })}
                  className="flex items-start gap-4 py-4 border-b border-slate-100 last:border-0 group"
                >
                  <div className="h-10 w-10 rounded-lg bg-primary-50 border border-primary-100 text-primary-700 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{dict.details.addressLabel}</div>
                    <div className="text-sm font-semibold text-slate-900 mt-0.5 group-hover:text-primary-600 transition-colors duration-150">{dict.details.addressValue}</div>
                  </div>
                </a>

                <div className="flex items-start gap-4 py-4 border-b border-slate-100 last:border-0">
                  <div className="h-10 w-10 rounded-lg bg-primary-50 border border-primary-100 text-primary-700 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{dict.details.hoursLabel}</div>
                    <div className="text-sm font-semibold text-slate-900 mt-0.5">{dict.details.hoursValue}</div>
                  </div>
                </div>
              </div>

              <div className="relative h-56 rounded-lg overflow-hidden mt-6 border border-slate-200/80">
                <Image
                  src="/images/team/SNY09458.jpg"
                  alt="Echipa Megagis pe teren"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </div>

            {/* RIGHT COLUMN: Form */}
            <div className="h-full p-6 md:p-8 rounded-xl border border-slate-200 bg-white relative overflow-hidden shadow-card-subtle">
              <Suspense fallback={null}>
                <ServiceParamSync onSelect={handleServicePrefill} />
              </Suspense>
              <div className="mb-6">
                <h2 className="text-xl font-bold text-slate-900 mb-2">
                  {dict.form.title}
                </h2>
                <p className="text-slate-600 text-sm">
                  {dict.form.subtitle}
                </p>
              </div>

              {isSubmitted ? (
                <div
                  data-testid="contact-success-message"
                  className="flex flex-col items-center justify-center text-center space-y-4 py-8"
                >
                  <div className="h-14 w-14 rounded-full bg-primary-600 text-white flex items-center justify-center">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>

                  <h3 className="text-xl font-bold text-slate-900">
                    {dict.form.successTitle}
                  </h3>

                  <p className="text-slate-600 text-sm leading-relaxed max-w-sm">
                    {dict.form.successMessage}
                  </p>

                  <div className="pt-4">
                    <button
                      onClick={handleResetForm}
                      className="px-6 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-900 text-sm font-semibold transition-colors duration-150 cursor-pointer"
                    >
                      {dict.form.newQuoteBtn}
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-4"
                >
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    value={formData.website}
                    onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                    className="sr-only"
                  />
                  <div>
                    <label htmlFor="fullName" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">{dict.form.fullNameLabel} *</label>
                    <input
                      id="fullName"
                      type="text"
                      autoComplete="name"
                      data-testid="contact-name-input"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder={dict.form.fullNamePlaceholder}
                      className={`w-full px-4 py-3 border border-slate-200 rounded-lg text-slate-900 text-base md:text-sm placeholder:text-slate-400 focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-colors duration-150 bg-white ${errors.fullName ? "border-red-500 focus:border-red-500 focus:ring-red-200" : ""}`}
                    />
                    {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
                  </div>

                  <div>
                    <label htmlFor="organization" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">{dict.form.orgLabel}</label>
                    <input
                      id="organization"
                      type="text"
                      autoComplete="organization"
                      data-testid="contact-org-input"
                      value={formData.organization}
                      onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                      placeholder={dict.form.orgPlaceholder}
                      className="w-full px-4 py-3 border border-slate-200 rounded-lg text-slate-900 text-base md:text-sm placeholder:text-slate-400 focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-colors duration-150 bg-white"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="email" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">{dict.form.emailLabel} *</label>
                      <input
                        id="email"
                        type="email"
                        autoComplete="email"
                        data-testid="contact-email-input"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder={dict.form.emailPlaceholder}
                        className={`w-full px-4 py-3 border border-slate-200 rounded-lg text-slate-900 text-base md:text-sm placeholder:text-slate-400 focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-colors duration-150 bg-white ${errors.email ? "border-red-500 focus:border-red-500 focus:ring-red-200" : ""}`}
                      />
                      {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">{dict.form.phoneLabel} *</label>
                      <input
                        id="phone"
                        type="tel"
                        autoComplete="tel"
                        data-testid="contact-phone-input"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder={dict.form.phonePlaceholder}
                        className={`w-full px-4 py-3 border border-slate-200 rounded-lg text-slate-900 text-base md:text-sm placeholder:text-slate-400 focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-colors duration-150 bg-white ${errors.phone ? "border-red-500 focus:border-red-500 focus:ring-red-200" : ""}`}
                      />
                      {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="service" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">{dict.form.serviceLabel} *</label>
                    <select
                      id="service"
                      data-testid="contact-service-select"
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className={`w-full px-4 py-3 border border-slate-200 rounded-lg text-slate-900 text-base md:text-sm focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-colors duration-150 bg-white ${!formData.service ? "text-slate-400" : ""} ${errors.service ? "border-red-500 focus:border-red-500 focus:ring-red-200" : ""}`}
                    >
                      <option value="" disabled className="text-slate-400">
                        {dict.form.servicePlaceholder}
                      </option>
                      <option value="cadastru">{dict.form.serviceOptions.cadastru}</option>
                      <option value="topografie">{dict.form.serviceOptions.topografie}</option>
                      <option value="gis">{dict.form.serviceOptions.gis}</option>
                      <option value="rsv">{dict.form.serviceOptions.rsv}</option>
                      <option value="consultanta">{dict.form.serviceOptions.consultanta}</option>
                    </select>
                    {errors.service && <p className="text-red-500 text-xs mt-1">{errors.service}</p>}
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">{dict.form.messageLabel} *</label>
                    <textarea
                      id="message"
                      rows={5}
                      data-testid="contact-message-input"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder={dict.form.messagePlaceholder}
                      className={`w-full px-4 py-3 border border-slate-200 rounded-lg text-slate-900 text-base md:text-sm placeholder:text-slate-400 focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-colors duration-150 bg-white resize-y ${errors.message ? "border-red-500 focus:border-red-500 focus:ring-red-200" : ""}`}
                    />
                    {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      data-testid="contact-submit-btn"
                      className="w-full py-3 rounded-lg bg-primary-600 hover:bg-primary-700 text-white font-semibold text-sm transition-colors duration-150 flex items-center justify-center gap-2 group cursor-pointer"
                    >
                      {isSubmitting ? (
                        <span className="flex items-center gap-2">
                          <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          {dict.form.submittingBtn}
                        </span>
                      ) : (
                        <span className="flex items-center gap-2">
                          {dict.form.submitBtn}
                          <Send className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
                        </span>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
