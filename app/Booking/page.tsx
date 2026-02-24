"use client";

import { useReducer } from "react";
import { bookingReducer, initialBookingState } from "@/app/Reducers/BookingReducer";
import { BookingService, RESTAURANT_ID } from "@/app/Services/BookingService";
import { SearchFormData, PersonalInfoData } from "@/app/Types";
import { SearchForm } from "@/app/Components/SearchForm";
import { TimeSelector } from "@/app/Components/TimeSelector";
import { BookingForm } from "@/app/Components/BookingForm";
import Link from "next/link";

const STEPS = ["Sök", "Välj tid", "Dina uppgifter", "Bekräftat"];

function StepIndicator({ currentStep }: { currentStep: number }) {
  return (
    <div className="flex items-center justify-center mb-10">
      {STEPS.map((label, index) => (
        <div key={label} className="flex items-center">
          <div className="flex flex-col items-center">
            <div
              className={`step-dot ${
                index < currentStep
                  ? "completed"
                  : index === currentStep
                  ? "active"
                  : ""
              }`}
            >
              {index < currentStep ? "✓" : index + 1}
            </div>
            <span
              className="text-xs mt-1 hidden sm:block"
              style={{
                color:
                  index === currentStep
                    ? "var(--gold)"
                    : index < currentStep
                    ? "var(--gold-dark)"
                    : "var(--muted)",
              }}
            >
              {label}
            </span>
          </div>
          {index < STEPS.length - 1 && (
            <div
              className={`step-line mx-1 sm:mx-2 ${index < currentStep ? "completed" : ""}`}
            />
          )}
        </div>
      ))}
    </div>
  );
}

export default function BookingPage() {
  const [state, dispatch] = useReducer(bookingReducer, initialBookingState);

  const stepNumber =
    state.step === "search"
      ? 0
      : state.step === "select-time"
      ? 1
      : state.step === "personal-info"
      ? 2
      : 3;

  // STEP 1: Search for availability
  const handleSearch = async (data: SearchFormData) => {
    dispatch({ type: "SET_LOADING", payload: true });
    dispatch({ type: "SET_SEARCH_DATA", payload: data });
    try {
      const availability = await BookingService.checkAvailability(data.date);
      dispatch({ type: "SET_AVAILABILITY", payload: availability });
    } catch {
      dispatch({
        type: "SET_ERROR",
        payload: "Kunde inte kontrollera tillgänglighet. Försök igen.",
      });
    }
  };

  // STEP 2: Select time
  const handleTimeSelect = (time: string) => {
    dispatch({ type: "SELECT_TIME", payload: time });
  };

  // STEP 3: Submit personal info & create booking
  const handleBookingSubmit = async (personalData: PersonalInfoData) => {
    if (!state.selectedTime) return;
    dispatch({ type: "SET_LOADING", payload: true });

    try {
      const booking = await BookingService.createBooking({
        restaurantId: RESTAURANT_ID,
        date: state.searchData.date,
        time: state.selectedTime,
        numberOfGuests: state.searchData.numberOfGuests,
        customer: {
          name: personalData.name,
          lastname: "-",
          email: personalData.email,
          phone: personalData.phone,
        },
      });
      dispatch({ type: "CONFIRM_BOOKING", payload: booking });
    } catch {
      dispatch({
        type: "SET_ERROR",
        payload:
          "Bokningen misslyckades. Kontrollera att bordet fortfarande är ledigt och försök igen.",
      });
    }
  };

  const formatDate = (dateStr: string) => {
    try {
      return new Date(dateStr + "T12:00:00").toLocaleDateString("sv-SE", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    } catch {
      return dateStr;
    }
  };

  return (
    <div
      className="min-h-screen pt-24 pb-16 px-4"
      style={{ background: "var(--background)" }}
    >
      <div className="max-w-2xl mx-auto">
        {/* Page header */}
        <div className="text-center mb-10">
          <p
            className="text-xs font-semibold uppercase tracking-widest mb-3"
            style={{ color: "var(--gold)", letterSpacing: "0.2em" }}
          >
            Online Bokning
          </p>
          <h1 className="text-4xl md:text-5xl font-bold mb-3">
            Boka Bord
          </h1>
          <p style={{ color: "var(--muted)" }}>
            15 bord · 2 sittningar per kväll · Upp till 6 gäster per bord
          </p>
        </div>

        {/* Step indicator */}
        <StepIndicator currentStep={stepNumber} />

        {/* Card */}
        <div
          className="rounded-2xl border p-6 sm:p-8"
          style={{
            background: "var(--dark-card)",
            borderColor: "var(--border)",
          }}
        >
          {/* Error message */}
          {state.error && (
            <div
              className="mb-6 p-4 rounded-lg text-sm animate-fadeIn"
              style={{
                background: "rgba(192,57,43,0.1)",
                border: "1px solid var(--error)",
                color: "#f87171",
              }}
            >
              <p className="font-semibold mb-1">⚠️ Något gick fel</p>
              <p>{state.error}</p>
              <button
                onClick={() => dispatch({ type: "SET_ERROR", payload: null })}
                className="mt-2 text-xs underline opacity-70 hover:opacity-100"
              >
                Stäng
              </button>
            </div>
          )}

          {/* ─── STEP: SEARCH ─── */}
          {state.step === "search" && (
            <div>
              <h2 className="text-xl font-semibold mb-6 gold-accent">
                Välj datum & antal gäster
              </h2>
              <SearchForm
                onSearch={handleSearch}
                loading={state.loading}
                initialData={state.searchData}
              />
            </div>
          )}

          {/* ─── STEP: SELECT TIME ─── */}
          {state.step === "select-time" && state.availability && (
            <div>
              <h2 className="text-xl font-semibold mb-6 gold-accent">
                Välj sittning
              </h2>
              <TimeSelector
                availability={state.availability}
                selectedTime={state.selectedTime}
                date={state.searchData.date}
                onSelect={handleTimeSelect}
                onBack={() => dispatch({ type: "GO_TO_STEP", payload: "search" })}
              />
            </div>
          )}

          {/* ─── STEP: PERSONAL INFO ─── */}
          {state.step === "personal-info" && state.selectedTime && (
            <div>
              <h2 className="text-xl font-semibold mb-6 gold-accent">
                Dina uppgifter
              </h2>
              <BookingForm
                date={state.searchData.date}
                time={state.selectedTime}
                numberOfGuests={state.searchData.numberOfGuests}
                onSubmit={handleBookingSubmit}
                onCancel={() =>
                  dispatch({ type: "GO_TO_STEP", payload: "select-time" })
                }
                loading={state.loading}
              />
            </div>
          )}

          {/* ─── STEP: SUCCESS ─── */}
          {state.step === "success" && state.confirmedBooking && (
            <div className="text-center animate-fadeIn">
              {/* Success icon */}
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

              <h2
                className="text-2xl font-bold mb-2"
                style={{ color: "#4ade80" }}
              >
                Bokning bekräftad!
              </h2>
              <p className="mb-8" style={{ color: "var(--muted)" }}>
                Tack {state.confirmedBooking.customer?.name ?? "!"} Vi ser fram emot att välkomna dig.
              </p>

              {/* Booking details */}
              <div
                className="p-6 rounded-xl border text-left mb-8"
                style={{
                  background: "var(--dark-elevated)",
                  borderColor: "var(--gold-dark)",
                }}
              >
                <p
                  className="text-xs font-semibold uppercase tracking-widest mb-4"
                  style={{ color: "var(--gold)", letterSpacing: "0.15em" }}
                >
                  Bokningsinformation
                </p>
                <div className="space-y-3 text-sm">
                  {[
                    {
                      label: "Datum",
                      value: formatDate(state.confirmedBooking.date),
                    },
                    {
                      label: "Tid",
                      value: state.confirmedBooking.time,
                    },
                    {
                      label: "Antal gäster",
                      value: `${state.confirmedBooking.numberOfGuests} person${state.confirmedBooking.numberOfGuests > 1 ? "er" : ""}`,
                    },
                    {
                      label: "Namn",
                      value: state.confirmedBooking.customer?.name ?? "-",
                    },
                    {
                      label: "E-post",
                      value: state.confirmedBooking.customer?.email ?? "-",
                    },
                    {
                      label: "Telefon",
                      value: state.confirmedBooking.customer?.phone ?? "-",
                    },
                    {
                      label: "Boknings-ID",
                      value: state.confirmedBooking._id,
                    },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex justify-between gap-4 flex-wrap"
                    >
                      <span style={{ color: "var(--muted)" }}>{item.label}</span>
                      <span
                        className="font-medium text-right"
                        style={{
                          color:
                            item.label === "Tid"
                              ? "var(--gold)"
                              : "var(--foreground)",
                          wordBreak: "break-all",
                        }}
                      >
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Info box */}
              <div
                className="p-4 rounded-lg text-sm text-left mb-8"
                style={{
                  background: "var(--dark-elevated)",
                  borderLeft: "3px solid var(--gold)",
                }}
              >
                <p style={{ color: "var(--muted)" }}>
                  📧 En bekräftelse skickas till{" "}
                  <strong style={{ color: "var(--foreground)" }}>
                    {state.confirmedBooking.customer?.email ?? "-"}
                  </strong>
                  . Vill du avboka eller ändra, kontakta oss på{" "}
                  <a
                    href="mailto:soyamazing@info.se"
                    className="underline"
                    style={{ color: "var(--gold)" }}
                  >
                    soyamazing@info.se
                  </a>{" "}
                  eller{" "}
                  <a
                    href="tel:0702354671"
                    className="underline"
                    style={{ color: "var(--gold)" }}
                  >
                    070-235 46 71
                  </a>
                  .
                </p>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => dispatch({ type: "RESET" })}
                  className="btn-ghost flex-1"
                >
                  Gör en ny bokning
                </button>
                <Link href="/" className="btn-gold flex-1 text-center">
                  Tillbaka till startsidan
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Info below card */}
        <p className="text-center text-xs mt-6" style={{ color: "var(--muted)" }}>
          Behöver du hjälp? Ring oss på{" "}
          <a href="tel:0702354671" className="underline" style={{ color: "var(--gold)" }}>
            070-235 46 71
          </a>{" "}
          eller maila{" "}
          <a href="mailto:soyamazing@info.se" className="underline" style={{ color: "var(--gold)" }}>
            soyamazing@info.se
          </a>
        </p>
      </div>
    </div>
  );
}
