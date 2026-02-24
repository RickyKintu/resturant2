import { BookingState, BookingAction } from "@/app/Types";

export const initialBookingState: BookingState = {
  step: "search",
  searchData: { date: "", numberOfGuests: 2 },
  availability: null,
  selectedTime: null,
  confirmedBooking: null,
  loading: false,
  error: null,
};

export function bookingReducer(
  state: BookingState,
  action: BookingAction
): BookingState {
  switch (action.type) {
    case "SET_LOADING":
      return { ...state, loading: action.payload, error: null };

    case "SET_ERROR":
      return { ...state, error: action.payload, loading: false };

    case "SET_SEARCH_DATA":
      return { ...state, searchData: action.payload };

    case "SET_AVAILABILITY":
      return {
        ...state,
        availability: action.payload,
        step: "select-time",
        loading: false,
        error: null,
      };

    case "SELECT_TIME":
      return {
        ...state,
        selectedTime: action.payload,
        step: "personal-info",
      };

    case "CONFIRM_BOOKING":
      return {
        ...state,
        confirmedBooking: action.payload,
        step: "success",
        loading: false,
        error: null,
      };

    case "GO_TO_STEP":
      return { ...state, step: action.payload };

    case "RESET":
      return { ...initialBookingState };

    default:
      return state;
  }
}
