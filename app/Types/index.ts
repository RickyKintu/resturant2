export interface Booking {
  _id: string;
  restaurantId: string;
  date: string;
  time: string; // "18:00" | "21:00"
  numberOfGuests: number;
  customerId?: string;
  customer?: {
    _id?: string;
    name: string;
    lastname?: string;
    email: string;
    phone: string;
  };
  createdAt?: string;
}

export interface CreateBookingData {
  restaurantId: string;
  date: string;
  time: string;
  numberOfGuests: number;
  customer: {
    name: string;
    lastname: string;
    email: string;
    phone: string;
  };
}

export interface UpdateBookingData {
  id: string;
  restaurantId: string;
  date: string;
  time: string;
  numberOfGuests: number;
  customerId: string;
}

export interface UpdateCustomerData {
  id: string;
  name: string;
  lastname: string;
  email: string;
  phone: string;
}

export interface SearchFormData {
  date: string;
  numberOfGuests: number;
}

export interface PersonalInfoData {
  name: string;
  email: string;
  phone: string;
  gdprConsent: boolean;
}

export type BookingStep = "search" | "select-time" | "personal-info" | "success";

export interface AvailabilityInfo {
  time18: boolean;
  time21: boolean;
  spotsLeft18: number;
  spotsLeft21: number;
}

export interface BookingState {
  step: BookingStep;
  searchData: SearchFormData;
  availability: AvailabilityInfo | null;
  selectedTime: string | null;
  confirmedBooking: Booking | null;
  loading: boolean;
  error: string | null;
}

export type BookingAction =
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "SET_ERROR"; payload: string | null }
  | { type: "SET_SEARCH_DATA"; payload: SearchFormData }
  | { type: "SET_AVAILABILITY"; payload: AvailabilityInfo }
  | { type: "SELECT_TIME"; payload: string }
  | { type: "CONFIRM_BOOKING"; payload: Booking }
  | { type: "GO_TO_STEP"; payload: BookingStep }
  | { type: "RESET" };
