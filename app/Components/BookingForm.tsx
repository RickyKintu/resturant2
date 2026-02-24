"use client";

import { useState } from "react";
import { PersonalInfoData } from "@/app/Types";

interface BookingFormProps {
  date: string;
  time: string;
  numberOfGuests: number;
  onSubmit: (data: PersonalInfoData) => void;
  onCancel: () => void;
  loading: boolean;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  gdpr?: string;
}

export const BookingForm = ({
  date,
  time,
  numberOfGuests,
  onSubmit,
  onCancel,
  loading,
}: BookingFormProps) => {
  const [formData, setFormData] = useState<PersonalInfoData>({
    name: "",
    email: "",
    phone: "",
    gdprConsent: false,
  });
  const [errors, setErrors] = useState<FormErrors>({});

  const formattedDate = new Date(date + "T12:00:00").toLocaleDateString(
    "sv-SE",
    {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    }
  );

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Namn är obligatoriskt";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Namn måste vara minst 2 tecken";
    }

    if (!formData.email.trim()) {
      newErrors.email = "E-post är obligatorisk";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Ange en giltig e-postadress";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Telefonnummer är obligatoriskt";
    } else if (!/^[+\d\s\-()]{6,20}$/.test(formData.phone)) {
      newErrors.phone = "Ange ett giltigt telefonnummer";
    }

    if (!formData.gdprConsent) {
      newErrors.gdpr = "Du måste godkänna hur vi hanterar dina uppgifter";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange =
    (field: keyof PersonalInfoData) =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value =
        e.target.type === "checkbox" ? e.target.checked : e.target.value;
      setFormData((prev) => ({ ...prev, [field]: value }));
      // Clear error on change
      if (errors[field as keyof FormErrors]) {
        setErrors((prev) => ({ ...prev, [field]: undefined }));
      }
    };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit(formData);
  };

  return (
    <div className="animate-slideUp">
      {/* Booking summary */}
      <div
        className="mb-6 p-4 rounded-lg border"
        style={{
          background: "var(--dark-elevated)",
          borderColor: "var(--gold-dark)",
        }}
      >
        <p
          className="text-xs font-semibold uppercase tracking-widest mb-3"
          style={{ color: "var(--gold)", letterSpacing: "0.12em" }}
        >
          Din bokning
        </p>
        <div className="grid grid-cols-3 gap-4 text-sm">
          <div>
            <p style={{ color: "var(--muted)" }}>Datum</p>
            <p className="font-medium capitalize">{formattedDate}</p>
          </div>
          <div>
            <p style={{ color: "var(--muted)" }}>Sittning</p>
            <p className="font-medium text-gold">{time}</p>
          </div>
          <div>
            <p style={{ color: "var(--muted)" }}>Gäster</p>
            <p className="font-medium">{numberOfGuests} pers.</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="space-y-5">
          {/* Name */}
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium mb-2"
              style={{ color: "var(--gold-light)" }}
            >
              Namn <span className="text-red-400">*</span>
            </label>
            <input
              id="name"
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
              htmlFor="email"
              className="block text-sm font-medium mb-2"
              style={{ color: "var(--gold-light)" }}
            >
              E-postadress <span className="text-red-400">*</span>
            </label>
            <input
              id="email"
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

          {/* Phone */}
          <div>
            <label
              htmlFor="phone"
              className="block text-sm font-medium mb-2"
              style={{ color: "var(--gold-light)" }}
            >
              Telefonnummer <span className="text-red-400">*</span>
            </label>
            <input
              id="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange("phone")}
              placeholder="070-123 45 67"
              className={`input-gold ${errors.phone ? "error" : ""}`}
              autoComplete="tel"
            />
            {errors.phone && (
              <p className="mt-1 text-xs" style={{ color: "var(--error)" }}>
                {errors.phone}
              </p>
            )}
          </div>

          {/* GDPR */}
          <div
            className="p-4 rounded-lg border"
            style={{
              background: "var(--dark-elevated)",
              borderColor: errors.gdpr ? "var(--error)" : "var(--border)",
            }}
          >
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.gdprConsent}
                onChange={handleChange("gdprConsent")}
                className="mt-0.5 w-4 h-4 cursor-pointer flex-shrink-0"
                style={{ accentColor: "var(--gold)" }}
              />
              <span className="text-sm" style={{ color: "var(--muted)" }}>
                Jag godkänner att Soy Amazing lagrar mina personuppgifter (namn,
                e-post och telefonnummer) för att hantera min bokning, i enlighet
                med{" "}
                <abbr
                  title="General Data Protection Regulation"
                  className="underline decoration-dotted cursor-help"
                  style={{ color: "var(--gold-light)" }}
                >
                  GDPR
                </abbr>
                . Uppgifterna används enbart för bokningsändamål och raderas
                efter genomförd bokning. <span className="text-red-400">*</span>
              </span>
            </label>
            {errors.gdpr && (
              <p className="mt-2 text-xs" style={{ color: "var(--error)" }}>
                {errors.gdpr}
              </p>
            )}
          </div>
        </div>

        {/* Buttons */}
        <div className="mt-6 flex gap-3">
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="btn-ghost flex-1"
          >
            Avbryt
          </button>
          <button
            type="submit"
            disabled={loading}
            className="btn-gold flex-1"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="spinner spinner-sm" />
                Bokar...
              </span>
            ) : (
              "Bekräfta Bokning"
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
