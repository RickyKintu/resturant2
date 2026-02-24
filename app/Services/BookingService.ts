import {
  Booking,
  CreateBookingData,
  UpdateBookingData,
  UpdateCustomerData,
} from "@/app/Types";

const API_BASE = "https://school-restaurant-api.azurewebsites.net";
export const RESTAURANT_ID = process.env.NEXT_PUBLIC_RESTAURANT_ID ?? "";

const MAX_TABLES = 15;

export const BookingService = {
  /**
   * Resolve booking records with customer details so UI can show name/email/phone.
   */
  enrichBookingsWithCustomer: async (bookings: Booking[]): Promise<Booking[]> => {
    const enriched = await Promise.all(
      bookings.map(async (booking) => {
        if (!booking.customerId) return booking;
        try {
          const customerRes = await fetch(
            `${API_BASE}/customer/${booking.customerId}`,
            { cache: "no-store" }
          );
          if (!customerRes.ok) return booking;
          const rawCustomer = await customerRes.json();
          const customer = Array.isArray(rawCustomer)
            ? rawCustomer[0]
            : Array.isArray(rawCustomer?.value)
            ? rawCustomer.value[0]
            : rawCustomer?.value ?? rawCustomer;
          if (!customer) return booking;
          return { ...booking, customer };
        } catch {
          return booking;
        }
      })
    );
    return enriched;
  },

  /**
   * Fetch all bookings for the restaurant
   */
  getAllBookings: async (): Promise<Booking[]> => {
    const res = await fetch(
      `${API_BASE}/booking/restaurant/${RESTAURANT_ID}`,
      { cache: "no-store" }
    );
    if (!res.ok) throw new Error("Kunde inte hämta bokningar");
    const data = await res.json();
    const bookings: Booking[] = Array.isArray(data) ? data : data.value ?? [];
    return BookingService.enrichBookingsWithCustomer(bookings);
  },

  /**
   * Fetch bookings filtered by date (client-side filter)
   */
  getBookingsByDate: async (date: string): Promise<Booking[]> => {
    const all = await BookingService.getAllBookings();
    return all.filter((b) => b.date === date);
  },

  /**
   * Fetch a single booking by id and attach customer info.
   */
  getBookingById: async (id: string): Promise<Booking> => {
    const res = await fetch(`${API_BASE}/booking/${id}`, { cache: "no-store" });
    if (!res.ok) throw new Error("Kunde inte hämta bokning");
    const data = await res.json();
    const booking: Booking | undefined = Array.isArray(data)
      ? data[0]
      : Array.isArray(data?.value)
      ? data.value[0]
      : data;
    if (!booking) throw new Error("Bokning hittades inte");
    const [enriched] = await BookingService.enrichBookingsWithCustomer([booking]);
    return enriched;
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
    const createResult = await res.json();

    // The API returns { acknowledged, insertedId } on create,
    // so we fetch the full booking object afterwards for UI rendering.
    if (createResult?.insertedId) {
      return BookingService.getBookingById(createResult.insertedId);
    }

    // Fallback if API shape changes and already returns a booking object.
    return createResult as Booking;
  },

  /**
   * Update an existing booking
   */
  updateBooking: async (id: string, data: UpdateBookingData): Promise<Booking> => {
    const res = await fetch(`${API_BASE}/booking/update/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error("Kunde inte uppdatera bokning");
    return BookingService.getBookingById(id);
  },

  /**
   * Update customer details for a booking/customer relation.
   */
  updateCustomer: async (id: string, data: UpdateCustomerData): Promise<void> => {
    const res = await fetch(`${API_BASE}/customer/update/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error("Kunde inte uppdatera kunduppgifter");
  },

  /**
   * Delete a booking by ID
   */
  deleteBooking: async (id: string): Promise<void> => {
    const res = await fetch(`${API_BASE}/booking/delete/${id}`, {
      method: "DELETE",
    });
    if (!res.ok) throw new Error("Kunde inte ta bort bokning");
  },
};
