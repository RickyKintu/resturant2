"use client";

import { useState } from "react";
import { SearchFormData } from "@/app/Types";
import { LoadingSpinner } from "./LoadingSpinner";

interface SearchFormProps {
  onSearch: (data: SearchFormData) => void;
  loading: boolean;
  initialData?: SearchFormData;
}

export const SearchForm = ({
  onSearch,
  loading,
  initialData,
}: SearchFormProps) => {
  const today = new Date().toISOString().split("T")[0];

  const [date, setDate] = useState(initialData?.date ?? "");
  const [numberOfGuests, setNumberOfGuests] = useState(
    initialData?.numberOfGuests ?? 2
  );
  const [errors, setErrors] = useState<{ date?: string; guests?: string }>({});

  const validate = () => {
    const newErrors: { date?: string; guests?: string } = {};
    if (!date) {
      newErrors.date = "Välj ett datum";
    } else if (date < today) {
      newErrors.date = "Datumet kan inte vara i det förflutna";
    }
    if (numberOfGuests < 1 || numberOfGuests > 6) {
      newErrors.guests = "Antal gäster måste vara mellan 1 och 6";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    onSearch({ date, numberOfGuests });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="animate-fadeIn"
      noValidate
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Date input */}
        <div>
          <label
            htmlFor="date"
            className="block text-sm font-medium mb-2"
            style={{ color: "var(--gold-light)" }}
          >
            Datum <span className="text-red-400">*</span>
          </label>
          <input
            id="date"
            type="date"
            value={date}
            min={today}
            onChange={(e) => {
              setDate(e.target.value);
              if (errors.date) setErrors((prev) => ({ ...prev, date: undefined }));
            }}
            className={`input-gold ${errors.date ? "error" : ""}`}
            aria-describedby={errors.date ? "date-error" : undefined}
          />
          {errors.date && (
            <p id="date-error" className="mt-1 text-xs" style={{ color: "var(--error)" }}>
              {errors.date}
            </p>
          )}
        </div>

        {/* Number of guests */}
        <div>
          <label
            htmlFor="guests"
            className="block text-sm font-medium mb-2"
            style={{ color: "var(--gold-light)" }}
          >
            Antal gäster <span className="text-red-400">*</span>
          </label>
          <select
            id="guests"
            value={numberOfGuests}
            onChange={(e) => {
              setNumberOfGuests(Number(e.target.value));
              if (errors.guests) setErrors((prev) => ({ ...prev, guests: undefined }));
            }}
            className={`input-gold ${errors.guests ? "error" : ""}`}
            aria-describedby={errors.guests ? "guests-error" : undefined}
          >
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? "gäst" : "gäster"}
              </option>
            ))}
          </select>
          {errors.guests && (
            <p id="guests-error" className="mt-1 text-xs" style={{ color: "var(--error)" }}>
              {errors.guests}
            </p>
          )}
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="btn-gold w-full mt-6 text-base"
      >
        {loading ? (
          <span className="flex items-center gap-2">
            <span className="spinner spinner-sm" />
            Söker...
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
                d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z"
              />
            </svg>
            Sök Lediga Tider
          </span>
        )}
      </button>

      {loading && (
        <div className="mt-4">
          <LoadingSpinner size="sm" text="Kontrollerar tillgänglighet..." />
        </div>
      )}
    </form>
  );
};
