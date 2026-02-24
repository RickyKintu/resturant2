import { createContext, Dispatch } from "react";
import { BookingState, BookingAction } from "@/app/Types";
import { initialBookingState } from "@/app/Reducers/BookingReducer";

export interface BookingContextType {
  state: BookingState;
  dispatch: Dispatch<BookingAction>;
}

export const BookingContext = createContext<BookingContextType>({
  state: initialBookingState,
  dispatch: () => undefined,
});
