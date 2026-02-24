"use client";

import { useState, useEffect, useCallback } from "react";
import { BookingService, RESTAURANT_ID } from "@/app/Services/BookingService";
import { Booking, CreateBookingData } from "@/app/Types";
import { BookingList } from "@/app/Components/BookingList";
import { LoadingSpinner } from "@/app/Components/LoadingSpinner";

const ADMIN_PIN = "1234";

// ────────────────────────────────────────────
// Add Booking Form (inline)
// ────────────────────────────────────────────
interface AddFormData {
  date: string;
  time: string;
  numberOfGuests: number;
  name: string;
  email: string;
  phone: string;
}

interface AddFormErrors {
  date?: string;
  name?: string;
  email?: string;
  phone?: string;
}

function AddBookingPanel({
  onAdd,
  onClose,
}: {
  onAdd: () => void;
  onClose: () => void;
}) {
  const [form, setForm] = useState<AddFormData>({
    date: "",
    time: "18:00",
    numberOfGuests: 2,
    name: "",
    email: "",
    phone: "",
  });
  const [errors, setErrors] = useState<AddFormErrors>({});
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const today = new Date().toISOString().split("T")[0];

  const validate = () => {
    const errs: AddFormErrors = {};
    if (!form.date) errs.date = "Datum krävs";
    else if (form.date < today) errs.date = "Datumet kan inte vara i det förflutna";
    if (!form.name.trim()) errs.name = "Namn krävs";
    if (!form.email.trim()) errs.email = "E-post krävs";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Ogiltig e-post";
    if (!form.phone.trim()) errs.phone = "Telefon krävs";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSaving(true);
    setError(null);
    try {
      const data: CreateBookingData = {
        restaurantId: RESTAURANT_ID,
        date: form.date,
        time: form.time,
        numberOfGuests: form.numberOfGuests,
        customer: {
          name: form.name,
          lastname: "-",
          email: form.email,
          phone: form.phone,
        },
      };
      await BookingService.createBooking(data);
      onAdd();
      onClose();
    } catch {
      setError("Kunde inte skapa bokning. Försök igen.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={() => !saving && onClose()}>
      <div
        className="w-full max-w-lg rounded-2xl p-6 sm:p-8 animate-modalAppear"
        style={{ background: "var(--dark-card)", border: "1px solid var(--border)" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold" style={{ color: "var(--gold)" }}>
            Lägg till bokning
          </h2>
          <button
            onClick={() => !saving && onClose()}
            className="text-muted hover:text-foreground transition-colors text-xl"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium mb-1" style={{ color: "var(--gold-light)" }}>Datum *</label>
                <input
                  type="date"
                  min={today}
                  value={form.date}
                  onChange={(e) => { setForm(p => ({ ...p, date: e.target.value })); setErrors(p => ({ ...p, date: undefined })); }}
                  className={`input-gold ${errors.date ? "error" : ""}`}
                />
                {errors.date && <p className="mt-1 text-xs" style={{ color: "var(--error)" }}>{errors.date}</p>}
              </div>
              <div>
                <label className="block text-xs font-medium mb-1" style={{ color: "var(--gold-light)" }}>Sittning *</label>
                <select
                  value={form.time}
                  onChange={(e) => setForm(p => ({ ...p, time: e.target.value }))}
                  className="input-gold"
                >
                  <option value="18:00">18:00</option>
                  <option value="21:00">21:00</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium mb-1" style={{ color: "var(--gold-light)" }}>Antal gäster *</label>
              <select
                value={form.numberOfGuests}
                onChange={(e) => setForm(p => ({ ...p, numberOfGuests: Number(e.target.value) }))}
                className="input-gold"
              >
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <option key={n} value={n}>{n} {n === 1 ? "gäst" : "gäster"}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium mb-1" style={{ color: "var(--gold-light)" }}>Namn *</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => { setForm(p => ({ ...p, name: e.target.value })); setErrors(p => ({ ...p, name: undefined })); }}
                placeholder="Förnamn Efternamn"
                className={`input-gold ${errors.name ? "error" : ""}`}
              />
              {errors.name && <p className="mt-1 text-xs" style={{ color: "var(--error)" }}>{errors.name}</p>}
            </div>

            <div>
              <label className="block text-xs font-medium mb-1" style={{ color: "var(--gold-light)" }}>E-post *</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => { setForm(p => ({ ...p, email: e.target.value })); setErrors(p => ({ ...p, email: undefined })); }}
                placeholder="kund@email.se"
                className={`input-gold ${errors.email ? "error" : ""}`}
              />
              {errors.email && <p className="mt-1 text-xs" style={{ color: "var(--error)" }}>{errors.email}</p>}
            </div>

            <div>
              <label className="block text-xs font-medium mb-1" style={{ color: "var(--gold-light)" }}>Telefon *</label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => { setForm(p => ({ ...p, phone: e.target.value })); setErrors(p => ({ ...p, phone: undefined })); }}
                placeholder="070-123 45 67"
                className={`input-gold ${errors.phone ? "error" : ""}`}
              />
              {errors.phone && <p className="mt-1 text-xs" style={{ color: "var(--error)" }}>{errors.phone}</p>}
            </div>

            {error && (
              <p className="text-sm" style={{ color: "var(--error)" }}>{error}</p>
            )}
          </div>

          <div className="flex gap-3 mt-6">
            <button type="button" onClick={() => !saving && onClose()} disabled={saving} className="btn-ghost flex-1">
              Avbryt
            </button>
            <button type="submit" disabled={saving} className="btn-gold flex-1">
              {saving ? (
                <span className="flex items-center gap-2"><span className="spinner spinner-sm" />Skapar...</span>
              ) : "Lägg till bokning"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ────────────────────────────────────────────
// PIN Login Screen
// ────────────────────────────────────────────
function PinLogin({ onSuccess }: { onSuccess: () => void }) {
  const [pin, setPin] = useState("");
  const [error, setError] = useState(false);
  const [attempts, setAttempts] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin === ADMIN_PIN) {
      onSuccess();
    } else {
      setError(true);
      setAttempts((a) => a + 1);
      setPin("");
      setTimeout(() => setError(false), 3000);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{ background: "var(--background)" }}
    >
      <div
        className="w-full max-w-sm rounded-2xl border p-8 text-center animate-fadeIn"
        style={{ background: "var(--dark-card)", borderColor: "var(--border)" }}
      >
        <span className="text-5xl block mb-4">🔐</span>
        <h1 className="text-2xl font-bold mb-2">Adminpanel</h1>
        <p className="text-sm mb-8" style={{ color: "var(--muted)" }}>
          Ange din PIN-kod för att fortsätta
        </p>

        <form onSubmit={handleSubmit}>
          <input
            type="password"
            value={pin}
            onChange={(e) => {
              setPin(e.target.value);
              setError(false);
            }}
            placeholder="PIN-kod"
            maxLength={8}
            className={`input-gold text-center text-xl tracking-widest mb-4 ${error ? "error" : ""}`}
            autoFocus
          />
          {error && (
            <p className="text-sm mb-4 animate-fadeIn" style={{ color: "var(--error)" }}>
              Fel PIN-kod. {attempts >= 3 && "Tips: 1234"}
            </p>
          )}
          <button type="submit" className="btn-gold w-full">
            Logga in
          </button>
        </form>
      </div>
    </div>
  );
}

// ────────────────────────────────────────────
// Admin Dashboard
// ────────────────────────────────────────────
function AdminDashboard({ onLogout }: { onLogout: () => void }) {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);

  const fetchBookings = useCallback(async () => {
    setLoading(true);
    setFetchError(null);
    try {
      const data = await BookingService.getAllBookings();
      setBookings(data);
    } catch {
      setFetchError("Kunde inte hämta bokningar. Kontrollera restaurang-ID i .env.local");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  // Stats
  const today = new Date().toISOString().split("T")[0];
  const todayBookings = bookings.filter((b) => b.date === today);
  const upcomingBookings = bookings.filter((b) => b.date >= today);
  const totalGuests = upcomingBookings.reduce(
    (sum, b) => sum + b.numberOfGuests,
    0
  );

  return (
    <div
      className="min-h-screen pt-20 pb-16 px-4"
      style={{ background: "var(--background)" }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
          <div>
            <p
              className="text-xs font-semibold uppercase tracking-widest mb-1"
              style={{ color: "var(--gold)", letterSpacing: "0.2em" }}
            >
              Adminpanel
            </p>
            <h1 className="text-3xl font-bold">Bokningshantering</h1>
          </div>
          <div className="flex gap-3 flex-wrap">
            <button
              onClick={fetchBookings}
              className="btn-ghost text-sm px-4 py-2"
              disabled={loading}
            >
              {loading ? (
                <span className="flex items-center gap-2"><span className="spinner spinner-sm" />Uppdaterar...</span>
              ) : "↻ Uppdatera"}
            </button>
            <button
              onClick={() => setShowAddForm(true)}
              className="btn-gold text-sm px-4 py-2"
            >
              + Lägg till bokning
            </button>
            <button
              onClick={onLogout}
              className="btn-danger text-sm px-4 py-2"
            >
              Logga ut
            </button>
          </div>
        </div>

        {/* Stats cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            {
              label: "Totalt bokningar",
              value: bookings.length,
              icon: "📋",
              color: "var(--gold)",
            },
            {
              label: "Idag",
              value: todayBookings.length,
              icon: "📅",
              color: "#60a5fa",
            },
            {
              label: "Kommande",
              value: upcomingBookings.length,
              icon: "⏰",
              color: "#4ade80",
            },
            {
              label: "Kommande gäster",
              value: totalGuests,
              icon: "👥",
              color: "#f472b6",
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="p-5 rounded-xl border"
              style={{
                background: "var(--dark-card)",
                borderColor: "var(--border)",
              }}
            >
              <div className="flex items-start justify-between">
                <div>
                  <p
                    className="text-xs mb-1"
                    style={{ color: "var(--muted)" }}
                  >
                    {stat.label}
                  </p>
                  <p
                    className="text-3xl font-bold"
                    style={{ color: stat.color }}
                  >
                    {loading ? (
                      <span className="skeleton inline-block w-8 h-8 rounded" />
                    ) : (
                      stat.value
                    )}
                  </p>
                </div>
                <span className="text-2xl">{stat.icon}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Error */}
        {fetchError && (
          <div
            className="mb-6 p-4 rounded-lg text-sm animate-fadeIn"
            style={{
              background: "rgba(192,57,43,0.1)",
              border: "1px solid var(--error)",
              color: "#f87171",
            }}
          >
            <p className="font-semibold mb-1">⚠️ Fel</p>
            <p>{fetchError}</p>
            <button
              onClick={fetchBookings}
              className="mt-2 underline text-xs"
            >
              Försök igen
            </button>
          </div>
        )}

        {/* Bookings list */}
        <div
          className="rounded-2xl border p-4 sm:p-6"
          style={{
            background: "var(--dark-card)",
            borderColor: "var(--border)",
          }}
        >
          <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
            <h2
              className="text-lg font-semibold"
              style={{ color: "var(--gold)" }}
            >
              Alla bokningar
            </h2>
            <p className="text-sm" style={{ color: "var(--muted)" }}>
              {bookings.length} bokningar totalt
            </p>
          </div>

          {loading ? (
            <LoadingSpinner text="Hämtar bokningar från API..." />
          ) : (
            <BookingList
              bookings={bookings}
              onRefresh={fetchBookings}
              loading={loading}
            />
          )}
        </div>
      </div>

      {/* Add Booking Modal */}
      {showAddForm && (
        <AddBookingPanel
          onAdd={fetchBookings}
          onClose={() => setShowAddForm(false)}
        />
      )}
    </div>
  );
}

// ────────────────────────────────────────────
// Main Admin Page
// ────────────────────────────────────────────
export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false);

  if (!authenticated) {
    return <PinLogin onSuccess={() => setAuthenticated(true)} />;
  }

  return <AdminDashboard onLogout={() => setAuthenticated(false)} />;
}
