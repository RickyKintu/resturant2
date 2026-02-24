import { Booking, CreateBookingData } from "@/app/Types";

const API_BASE = "https://school-restaurant-api.azurewebsites.net";
export const RESTAURANT_ID = process.env.NEXT_PUBLIC_RESTAURANT_ID ?? "";

const MAX_TABLES = 15;

export const BookingService = {
  /**
   * Fetch all bookings for the restaurant
   */
  getAllBookings: async (): Promise<Booking[]> => {
    const res = await fetch(
      `${API_BASE}/booking/restaurant/${RESTAURANT_ID}`,
      { cache: "no-store" }
    );
    if (!res.ok) throw new Error("Kunde inte hämta bokningar");
    return res.json();
  },

  /**
   * Fetch bookings filtered by date (client-side filter)
   */
  getBookingsByDate: async (date: string): Promise<Booking[]> => {
    const all = await BookingService.getAllBookings();
    return all.filter((b) => b.date === date);
  },

  /**
   * Check availability for a given date.
   * Returns how many spots are left for each sitting.
   */
  checkAvailability: async (date: string) => {
    const bookings = await BookingService.getBookingsByDate(date);
    const count18 = bookings.filter((b) => b.time === "18:00").length;
    const count21 = bookings.filter((b) => b.time === "21:00").length;
    return {
      time18: count18 < MAX_TABLES,
      time21: count21 < MAX_TABLES,
      spotsLeft18: MAX_TABLES - count18,
      spotsLeft21: MAX_TABLES - count21,
    };
  },

  /**
   * Create a new booking
   */
  createBooking: async (data: CreateBookingData): Promise<Booking> => {
    const res = await fetch(`${API_BASE}/booking/create`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.message ?? "Kunde inte skapa bokning");
    }
    return res.json();
  },

  /**
   * Update an existing booking
   */
  updateBooking: async (
    id: string,
    data: Partial<CreateBookingData>
  ): Promise<Booking> => {
    const res = await fetch(`${API_BASE}/booking/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error("Kunde inte uppdatera bokning");
    return res.json();
  },

  /**
   * Delete a booking by ID
   */
  deleteBooking: async (id: string): Promise<void> => {
    const res = await fetch(`${API_BASE}/booking/${id}`, {
      method: "DELETE",
    });
    if (!res.ok) throw new Error("Kunde inte ta bort bokning");
  },
};
