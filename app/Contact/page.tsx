"use client";

import { useState } from "react";

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const contactInfo = [
  {
    icon: "📍",
    title: "Adress",
    lines: ["Birger Jarlsgatan 3", "111 45 Stockholm"],
    link: "https://maps.google.com/?q=Birger+Jarlsgatan+3+Stockholm",
    linkText: "Visa på karta",
  },
  {
    icon: "📞",
    title: "Telefon",
    lines: ["070-235 46 71"],
    link: "tel:0702354671",
    linkText: "Ring oss",
  },
  {
    icon: "✉️",
    title: "E-post",
    lines: ["soyamazing@info.se"],
    link: "mailto:soyamazing@info.se",
    linkText: "Skicka e-post",
  },
  {
    icon: "🕐",
    title: "Öppettider",
    lines: [
      "Måndag–Söndag",
      "17:00 – 23:00",
      "Sittningar: 18:00 & 21:00",
    ],
    link: null,
    linkText: null,
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const validate = (): boolean => {
    const newErrors: ContactFormErrors = {};
    if (!formData.name.trim()) newErrors.name = "Namn är obligatoriskt";
    else if (formData.name.trim().length < 2) newErrors.name = "Namn måste vara minst 2 tecken";
    if (!formData.email.trim()) newErrors.email = "E-post är obligatorisk";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = "Ogiltig e-postadress";
    if (!formData.message.trim()) newErrors.message = "Meddelande är obligatoriskt";
    else if (formData.message.trim().length < 10) newErrors.message = "Meddelandet är för kort (minst 10 tecken)";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange =
    (field: keyof ContactFormData) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setFormData((prev) => ({ ...prev, [field]: e.target.value }));
      if (errors[field as keyof ContactFormErrors]) {
        setErrors((prev) => ({ ...prev, [field]: undefined }));
      }
    };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    // Simulate sending (no real endpoint for contact form)
    await new Promise((r) => setTimeout(r, 1200));
    setSubmitting(false);
    setSubmitted(true);
  };

  return (
    <div
      className="min-h-screen pt-24 pb-16"
      style={{ background: "var(--background)" }}
    >
      {/* Page header */}
      <div className="text-center px-4 mb-16">
        <p
          className="text-xs font-semibold uppercase tracking-widest mb-4"
          style={{ color: "var(--gold)", letterSpacing: "0.2em" }}
        >
          Kontakt
        </p>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Kontakta Oss</h1>
        <p className="max-w-lg mx-auto" style={{ color: "var(--muted)" }}>
          Har du frågor om menyn, allergier, specialbokningar eller annat?
          Vi hjälper dig gärna.
        </p>
      </div>

      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* ─── Left: Contact info ─── */}
          <div>
            <div className="space-y-6">
              {contactInfo.map((item) => (
                <div
                  key={item.title}
                  className="flex gap-5 p-5 rounded-xl border card-hover animate-fadeInLeft"
                  style={{
                    background: "var(--dark-card)",
                    borderColor: "var(--border)",
                  }}
                >
                  <span className="text-2xl mt-0.5 flex-shrink-0">{item.icon}</span>
                  <div>
                    <h3
                      className="font-semibold mb-2"
                      style={{ color: "var(--gold)" }}
                    >
                      {item.title}
                    </h3>
                    {item.lines.map((line) => (
                      <p
                        key={line}
                        className="text-sm"
                        style={{ color: "var(--muted)" }}
                      >
                        {line}
                      </p>
                    ))}
                    {item.link && item.linkText && (
                      <a
                        href={item.link}
                        target={item.link.startsWith("http") ? "_blank" : undefined}
                        rel={item.link.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="text-sm mt-2 inline-block underline transition-colors"
                        style={{ color: "var(--gold)" }}
                      >
                        {item.linkText} →
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* GDPR notice */}
            <div
              className="mt-8 p-5 rounded-xl border text-sm animate-fadeInLeft delay-400"
              style={{
                background: "var(--dark-elevated)",
                borderColor: "var(--border)",
                borderLeft: "3px solid var(--gold)",
              }}
            >
              <h4 className="font-semibold mb-2" style={{ color: "var(--gold)" }}>
                🔒 Integritetspolicy (GDPR)
              </h4>
              <p style={{ color: "var(--muted)" }} className="leading-relaxed">
                Dina personuppgifter hanteras i enlighet med GDPR
                (EU 2016/679). Vi lagrar din e-post och ditt namn
                för att kunna besvara din förfrågan. Uppgifterna
                delas inte med tredje part och raderas inom 30 dagar
                efter ärendets avslut. Du har rätt att begära
                rättelse, radering eller utdrag av dina uppgifter.
                Kontakta{" "}
                <a
                  href="mailto:soyamazing@info.se"
                  className="underline"
                  style={{ color: "var(--gold)" }}
                >
                  soyamazing@info.se
                </a>{" "}
                för GDPR-relaterade ärenden.
              </p>
            </div>
          </div>

          {/* ─── Right: Contact form ─── */}
          <div
            className="rounded-2xl border p-6 sm:p-8 animate-fadeInRight"
            style={{
              background: "var(--dark-card)",
              borderColor: "var(--border)",
            }}
          >
            {submitted ? (
              /* Success state */
              <div className="text-center py-8 animate-fadeIn">
                <div className="success-checkmark animate-successPop mx-auto mb-6">
                  <svg
                    className="w-10 h-10"
                    fill="none"
                    stroke="#4ade80"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <h3
                  className="text-xl font-semibold mb-2"
                  style={{ color: "#4ade80" }}
                >
                  Meddelande skickat!
                </h3>
                <p className="mb-6" style={{ color: "var(--muted)" }}>
                  Tack {formData.name}! Vi återkommer till dig inom
                  1–2 arbetsdagar.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: "", email: "", phone: "", message: "" });
                  }}
                  className="btn-ghost"
                >
                  Skicka nytt meddelande
                </button>
              </div>
            ) : (
              <>
                <h2 className="text-xl font-semibold mb-6 gold-accent">
                  Skicka ett meddelande
                </h2>
                <form onSubmit={handleSubmit} noValidate>
                  <div className="space-y-5">
                    {/* Name */}
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium mb-2"
                        style={{ color: "var(--gold-light)" }}
                      >
                        Namn <span className="text-red-400">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={formData.name}
                        onChange={handleChange("name")}
                        placeholder="Förnamn Efternamn"
                        className={`input-gold ${errors.name ? "error" : ""}`}
                        autoComplete="name"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs" style={{ color: "var(--error)" }}>
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium mb-2"
                        style={{ color: "var(--gold-light)" }}
                      >
                        E-postadress <span className="text-red-400">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange("email")}
                        placeholder="din@email.se"
                        className={`input-gold ${errors.email ? "error" : ""}`}
                        autoComplete="email"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs" style={{ color: "var(--error)" }}>
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Phone (optional) */}
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-sm font-medium mb-2"
                        style={{ color: "var(--gold-light)" }}
                      >
                        Telefon{" "}
                        <span className="text-xs" style={{ color: "var(--muted)" }}>
                          (valfritt)
                        </span>
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange("phone")}
                        placeholder="070-123 45 67"
                        className="input-gold"
                        autoComplete="tel"
                      />
                    </div>

                    {/* Message */}
                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-medium mb-2"
                        style={{ color: "var(--gold-light)" }}
                      >
                        Meddelande <span className="text-red-400">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        value={formData.message}
                        onChange={handleChange("message")}
                        placeholder="Skriv ditt meddelande här..."
                        rows={5}
                        className={`input-gold resize-none ${errors.message ? "error" : ""}`}
                      />
                      {errors.message && (
                        <p className="mt-1 text-xs" style={{ color: "var(--error)" }}>
                          {errors.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-gold w-full mt-6"
                  >
                    {submitting ? (
                      <span className="flex items-center gap-2">
                        <span className="spinner spinner-sm" />
                        Skickar...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                          />
                        </svg>
                        Skicka meddelande
                      </span>
                    )}
                  </button>

                  <p className="text-xs mt-3 text-center" style={{ color: "var(--muted)" }}>
                    Dina uppgifter hanteras enligt GDPR. Se vår
                    integritetspolicy till vänster.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>

        {/* Map placeholder */}
        <div className="mt-12">
          <div
            className="w-full h-64 rounded-2xl border flex items-center justify-center"
            style={{
              background: "var(--dark-card)",
              borderColor: "var(--border)",
            }}
          >
            <div className="text-center">
              <p className="text-4xl mb-2">🗺️</p>
              <p className="font-semibold">Birger Jarlsgatan 3</p>
              <p className="text-sm" style={{ color: "var(--muted)" }}>
                111 45 Stockholm
              </p>
              <a
                href="https://maps.google.com/?q=Birger+Jarlsgatan+3+Stockholm"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost mt-3 inline-block text-sm px-4 py-2"
              >
                Öppna i Google Maps →
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
