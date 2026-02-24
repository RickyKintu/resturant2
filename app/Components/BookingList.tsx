"use client";

import { useState } from "react";
import { Booking, UpdateBookingData, UpdateCustomerData } from "@/app/Types";
import { BookingService } from "@/app/Services/BookingService";
import { LoadingSpinner } from "./LoadingSpinner";

interface BookingListProps {
  bookings: Booking[];
  onRefresh: () => void;
  loading: boolean;
}

interface EditFormData {
  date: string;
  time: string;
  numberOfGuests: number;
  name: string;
  email: string;
  phone: string;
}

interface EditErrors {
  date?: string;
  name?: string;
  email?: string;
  phone?: string;
  numberOfGuests?: string;
}

export const BookingList = ({ bookings, onRefresh, loading }: BookingListProps) => {
  const [editingBooking, setEditingBooking] = useState<Booking | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<EditFormData>({
    date: "",
    time: "18:00",
    numberOfGuests: 2,
    name: "",
    email: "",
    phone: "",
  });
  const [editErrors, setEditErrors] = useState<EditErrors>({});
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [filterDate, setFilterDate] = useState("");
  const [filterTime, setFilterTime] = useState("");
  const [actionError, setActionError] = useState<string | null>(null);

  const openEdit = (booking: Booking) => {
    setEditingBooking(booking);
    setEditForm({
      date: booking.date,
      time: booking.time,
      numberOfGuests: booking.numberOfGuests,
      name: booking.customer?.name ?? "",
      email: booking.customer?.email ?? "",
      phone: booking.customer?.phone ?? "",
    });
    setEditErrors({});
    setActionError(null);
  };

  const validateEdit = (): boolean => {
    const errs: EditErrors = {};
    const today = new Date().toISOString().split("T")[0];
    if (!editForm.date) errs.date = "Datum krävs";
    else if (editForm.date < today) errs.date = "Datumet kan inte vara i det förflutna";
    if (!editForm.name.trim()) errs.name = "Namn krävs";
    if (!editForm.email.trim()) errs.email = "E-post krävs";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(editForm.email)) errs.email = "Ogiltig e-post";
    if (!editForm.phone.trim()) errs.phone = "Telefon krävs";
    if (editForm.numberOfGuests < 1 || editForm.numberOfGuests > 6) errs.numberOfGuests = "1–6 gäster";
    setEditErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSaveEdit = async () => {
    if (!editingBooking || !validateEdit()) return;
    setSaving(true);
    setActionError(null);
    try {
      const updateData: UpdateBookingData = {
        id: editingBooking._id,
        restaurantId: editingBooking.restaurantId,
        date: editForm.date,
        time: editForm.time,
        numberOfGuests: editForm.numberOfGuests,
        customerId: editingBooking.customerId ?? "",
      };
      const customerUpdateData: UpdateCustomerData = {
        id: editingBooking.customerId ?? "",
        name: editForm.name,
        lastname: editingBooking.customer?.lastname ?? "-",
        email: editForm.email,
        phone: editForm.phone,
      };

      if (!editingBooking.customerId) {
        throw new Error("Kund-id saknas på bokningen");
      }

      await BookingService.updateCustomer(editingBooking.customerId, customerUpdateData);
      await BookingService.updateBooking(editingBooking._id, updateData);
      setEditingBooking(null);
      onRefresh();
    } catch {
      setActionError("Kunde inte spara ändringarna. Försök igen.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    setDeleting(id);
    setActionError(null);
    try {
      await BookingService.deleteBooking(id);
      setDeleteConfirm(null);
      onRefresh();
    } catch {
      setActionError("Kunde inte ta bort bokningen. Försök igen.");
    } finally {
      setDeleting(null);
    }
  };

  // Filter bookings
  const filtered = bookings.filter((b) => {
    if (filterDate && b.date !== filterDate) return false;
    if (filterTime && b.time !== filterTime) return false;
    return true;
  });

  // Sort by date then time
  const sorted = [...filtered].sort((a, b) => {
    if (a.date !== b.date) return a.date.localeCompare(b.date);
    return a.time.localeCompare(b.time);
  });

  const formatDate = (dateStr: string) => {
    try {
      return new Date(dateStr + "T12:00:00").toLocaleDateString("sv-SE", {
        weekday: "short",
        year: "numeric",
        month: "short",
        day: "numeric",
      });
    } catch {
      return dateStr;
    }
  };

  return (
    <>
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="flex-1">
          <label className="block text-xs text-muted mb-1">Filtrera datum</label>
          <input
            type="date"
            value={filterDate}
            onChange={(e) => setFilterDate(e.target.value)}
            className="input-gold"
          />
        </div>
        <div>
          <label className="block text-xs text-muted mb-1">Sittning</label>
          <select
            value={filterTime}
            onChange={(e) => setFilterTime(e.target.value)}
            className="input-gold"
          >
            <option value="">Alla tider</option>
            <option value="18:00">18:00</option>
            <option value="21:00">21:00</option>
          </select>
        </div>
        {(filterDate || filterTime) && (
          <div className="flex items-end">
            <button
              onClick={() => { setFilterDate(""); setFilterTime(""); }}
              className="btn-ghost px-4 py-[0.75rem]"
            >
              Rensa filter
            </button>
          </div>
        )}
      </div>

      {actionError && (
        <div
          className="mb-4 p-3 rounded-lg text-sm"
          style={{ background: "rgba(192,57,43,0.1)", color: "var(--error)", border: "1px solid var(--error)" }}
        >
          {actionError}
        </div>
      )}

      {/* Summary */}
      <p className="text-muted text-sm mb-4">
        Visar {sorted.length} av {bookings.length} bokningar
        {filterDate && ` för ${formatDate(filterDate)}`}
        {filterTime && ` kl ${filterTime}`}
      </p>

      {loading ? (
        <LoadingSpinner text="Hämtar bokningar..." />
      ) : sorted.length === 0 ? (
        <div className="text-center py-16" style={{ color: "var(--muted)" }}>
          <p className="text-4xl mb-3">📅</p>
          <p>Inga bokningar hittades</p>
        </div>
      ) : (
        /* Desktop table / Mobile cards */
        <>
          {/* Desktop */}
          <div className="hidden md:block overflow-x-auto rounded-lg border" style={{ borderColor: "var(--border)" }}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Datum</th>
                  <th>Tid</th>
                  <th>Gäster</th>
                  <th>Namn</th>
                  <th>E-post</th>
                  <th>Telefon</th>
                  <th>Åtgärder</th>
                </tr>
              </thead>
              <tbody>
                {sorted.map((booking) => (
                  <tr key={booking._id} className="animate-fadeIn">
                    <td className="capitalize">{formatDate(booking.date)}</td>
                    <td>
                      <span
                        className="px-2 py-0.5 rounded text-xs font-semibold"
                        style={{ background: "rgba(201,169,110,0.15)", color: "var(--gold)" }}
                      >
                        {booking.time}
                      </span>
                    </td>
                    <td>{booking.numberOfGuests}</td>
                    <td className="font-medium">{booking.customer?.name ?? "-"}</td>
                    <td style={{ color: "var(--muted)" }}>{booking.customer?.email ?? "-"}</td>
                    <td style={{ color: "var(--muted)" }}>{booking.customer?.phone ?? "-"}</td>
                    <td>
                      <div className="flex gap-2">
                        <button
                          onClick={() => openEdit(booking)}
                          className="btn-ghost px-3 py-1.5 text-xs"
                        >
                          Redigera
                        </button>
                        <button
                          onClick={() => { setDeleteConfirm(booking._id); setActionError(null); }}
                          className="btn-danger px-3 py-1.5 text-xs"
                        >
                          Ta bort
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <div className="md:hidden space-y-3">
            {sorted.map((booking) => (
              <div
                key={booking._id}
                className="p-4 rounded-lg border animate-fadeIn"
                style={{ background: "var(--dark-card)", borderColor: "var(--border)" }}
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="font-semibold capitalize">{formatDate(booking.date)}</p>
                    <span
                      className="inline-block mt-1 px-2 py-0.5 rounded text-xs font-semibold"
                      style={{ background: "rgba(201,169,110,0.15)", color: "var(--gold)" }}
                    >
                      {booking.time} · {booking.numberOfGuests} gäster
                    </span>
                  </div>
                </div>
                <p className="text-sm font-medium">{booking.customer?.name ?? "-"}</p>
                <p className="text-sm" style={{ color: "var(--muted)" }}>{booking.customer?.email ?? "-"}</p>
                <p className="text-sm" style={{ color: "var(--muted)" }}>{booking.customer?.phone ?? "-"}</p>
                <div className="flex gap-2 mt-3">
                  <button onClick={() => openEdit(booking)} className="btn-ghost flex-1 text-sm py-2">
                    Redigera
                  </button>
                  <button
                    onClick={() => { setDeleteConfirm(booking._id); setActionError(null); }}
                    className="btn-danger flex-1 text-sm py-2"
                  >
                    Ta bort
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Edit Modal */}
      {editingBooking && (
        <div className="modal-overlay" onClick={() => !saving && setEditingBooking(null)}>
          <div
            className="w-full max-w-lg rounded-xl p-6 animate-modalAppear"
            style={{ background: "var(--dark-card)", border: "1px solid var(--border)" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold" style={{ color: "var(--gold)" }}>
                Redigera Bokning
              </h2>
              <button
                onClick={() => !saving && setEditingBooking(null)}
                className="text-muted hover:text-foreground transition-colors text-xl"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              {/* Date + Time */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium mb-1" style={{ color: "var(--gold-light)" }}>
                    Datum *
                  </label>
                  <input
                    type="date"
                    value={editForm.date}
                    onChange={(e) => { setEditForm(p => ({ ...p, date: e.target.value })); setEditErrors(p => ({ ...p, date: undefined })); }}
                    className={`input-gold ${editErrors.date ? "error" : ""}`}
                  />
                  {editErrors.date && <p className="mt-1 text-xs" style={{ color: "var(--error)" }}>{editErrors.date}</p>}
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1" style={{ color: "var(--gold-light)" }}>
                    Sittning *
                  </label>
                  <select
                    value={editForm.time}
                    onChange={(e) => setEditForm(p => ({ ...p, time: e.target.value }))}
                    className="input-gold"
                  >
                    <option value="18:00">18:00</option>
                    <option value="21:00">21:00</option>
                  </select>
                </div>
              </div>

              {/* Guests */}
              <div>
                <label className="block text-xs font-medium mb-1" style={{ color: "var(--gold-light)" }}>
                  Antal gäster *
                </label>
                <select
                  value={editForm.numberOfGuests}
                  onChange={(e) => setEditForm(p => ({ ...p, numberOfGuests: Number(e.target.value) }))}
                  className="input-gold"
                >
                  {[1,2,3,4,5,6].map(n => <option key={n} value={n}>{n} {n === 1 ? "gäst" : "gäster"}</option>)}
                </select>
              </div>

              {/* Name */}
              <div>
                <label className="block text-xs font-medium mb-1" style={{ color: "var(--gold-light)" }}>Namn *</label>
                <input
                  type="text"
                  value={editForm.name}
                  onChange={(e) => { setEditForm(p => ({ ...p, name: e.target.value })); setEditErrors(p => ({ ...p, name: undefined })); }}
                  className={`input-gold ${editErrors.name ? "error" : ""}`}
                />
                {editErrors.name && <p className="mt-1 text-xs" style={{ color: "var(--error)" }}>{editErrors.name}</p>}
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-medium mb-1" style={{ color: "var(--gold-light)" }}>E-post *</label>
                <input
                  type="email"
                  value={editForm.email}
                  onChange={(e) => { setEditForm(p => ({ ...p, email: e.target.value })); setEditErrors(p => ({ ...p, email: undefined })); }}
                  className={`input-gold ${editErrors.email ? "error" : ""}`}
                />
                {editErrors.email && <p className="mt-1 text-xs" style={{ color: "var(--error)" }}>{editErrors.email}</p>}
              </div>

              {/* Phone */}
              <div>
                <label className="block text-xs font-medium mb-1" style={{ color: "var(--gold-light)" }}>Telefon *</label>
                <input
                  type="tel"
                  value={editForm.phone}
                  onChange={(e) => { setEditForm(p => ({ ...p, phone: e.target.value })); setEditErrors(p => ({ ...p, phone: undefined })); }}
                  className={`input-gold ${editErrors.phone ? "error" : ""}`}
                />
                {editErrors.phone && <p className="mt-1 text-xs" style={{ color: "var(--error)" }}>{editErrors.phone}</p>}
              </div>

              {actionError && (
                <p className="text-sm" style={{ color: "var(--error)" }}>{actionError}</p>
              )}
            </div>

            <div className="flex gap-3 mt-6">
              <button onClick={() => !saving && setEditingBooking(null)} disabled={saving} className="btn-ghost flex-1">
                Avbryt
              </button>
              <button onClick={handleSaveEdit} disabled={saving} className="btn-gold flex-1">
                {saving ? (
                  <span className="flex items-center gap-2"><span className="spinner spinner-sm" />Sparar...</span>
                ) : "Spara ändringar"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirm Modal */}
      {deleteConfirm && (
        <div className="modal-overlay" onClick={() => !deleting && setDeleteConfirm(null)}>
          <div
            className="w-full max-w-sm rounded-xl p-6 animate-modalAppear"
            style={{ background: "var(--dark-card)", border: "1px solid var(--error)" }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-lg font-semibold mb-2">Ta bort bokning?</h2>
            <p className="text-sm mb-6" style={{ color: "var(--muted)" }}>
              Denna åtgärd kan inte ångras. Är du säker på att du vill ta bort bokningen?
            </p>
            {actionError && (
              <p className="mb-4 text-sm" style={{ color: "var(--error)" }}>{actionError}</p>
            )}
            <div className="flex gap-3">
              <button
                onClick={() => !deleting && setDeleteConfirm(null)}
                disabled={!!deleting}
                className="btn-ghost flex-1"
              >
                Avbryt
              </button>
              <button
                onClick={() => handleDelete(deleteConfirm)}
                disabled={!!deleting}
                className="btn-danger flex-1"
              >
                {deleting === deleteConfirm ? (
                  <span className="flex items-center gap-2 justify-center"><span className="spinner spinner-sm" />Tar bort...</span>
                ) : "Ta bort"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
