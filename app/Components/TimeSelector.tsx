"use client";

import { AvailabilityInfo } from "@/app/Types";

interface TimeSelectorProps {
  availability: AvailabilityInfo;
  selectedTime: string | null;
  date: string;
  onSelect: (time: string) => void;
  onBack: () => void;
}

interface TimeOptionData {
  value: string;
  label: string;
  description: string;
  available: boolean;
  spotsLeft: number;
}

export const TimeSelector = ({
  availability,
  selectedTime,
  date,
  onSelect,
  onBack,
}: TimeSelectorProps) => {
  const formattedDate = new Date(date + "T12:00:00").toLocaleDateString(
    "sv-SE",
    {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    }
  );

  const timeOptions: TimeOptionData[] = [
    {
      value: "18:00",
      label: "18:00",
      description: "Kvällens första sittning",
      available: availability.time18,
      spotsLeft: availability.spotsLeft18,
    },
    {
      value: "21:00",
      label: "21:00",
      description: "Kvällens andra sittning",
      available: availability.time21,
      spotsLeft: availability.spotsLeft21,
    },
  ];

  const anyAvailable = availability.time18 || availability.time21;

  return (
    <div className="animate-slideUp">
      {/* Date summary */}
      <div
        className="mb-6 p-4 rounded-lg border"
        style={{
          background: "var(--dark-elevated)",
          borderColor: "var(--border)",
        }}
      >
        <p className="text-sm" style={{ color: "var(--muted)" }}>
          Lediga tider för
        </p>
        <p className="text-gold font-semibold capitalize">{formattedDate}</p>
      </div>

      {!anyAvailable ? (
        /* No availability */
        <div
          className="text-center p-8 rounded-lg border"
          style={{
            background: "rgba(139,26,26,0.1)",
            borderColor: "var(--error)",
          }}
        >
          <span className="text-4xl block mb-3">😔</span>
          <h3 className="text-lg font-semibold mb-2 text-red-400">
            Fullbokat denna kväll
          </h3>
          <p className="text-sm" style={{ color: "var(--muted)" }}>
            Tyvärr är alla bord bokade detta datum. Välj ett annat datum.
          </p>
        </div>
      ) : (
        /* Time options */
        <div className="space-y-3">
          <p
            className="text-sm font-medium mb-4"
            style={{ color: "var(--gold-light)" }}
          >
            Välj sittning
          </p>
          {timeOptions.map((option) => (
            <label key={option.value} className="time-option block">
              <input
                type="radio"
                name="time"
                value={option.value}
                disabled={!option.available}
                checked={selectedTime === option.value}
                onChange={() => option.available && onSelect(option.value)}
              />
              <div
                className={`time-option-card flex items-center justify-between ${
                  !option.available ? "opacity-40 cursor-not-allowed" : "cursor-pointer"
                }`}
              >
                <div className="flex items-center gap-4">
                  {/* Radio indicator */}
                  <div
                    className="w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all"
                    style={{
                      borderColor:
                        selectedTime === option.value
                          ? "var(--gold)"
                          : "var(--border)",
                    }}
                  >
                    {selectedTime === option.value && (
                      <div
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ background: "var(--gold)" }}
                      />
                    )}
                  </div>

                  <div>
                    <p className="font-semibold text-lg text-foreground">
                      {option.label}
                    </p>
                    <p className="text-sm" style={{ color: "var(--muted)" }}>
                      {option.description}
                    </p>
                  </div>
                </div>

                {/* Availability badge */}
                <div className="text-right flex-shrink-0">
                  {option.available ? (
                    <span
                      className="inline-block px-3 py-1 text-xs font-semibold rounded-full"
                      style={{
                        background: "rgba(45,122,79,0.15)",
                        color: "#4ade80",
                        border: "1px solid rgba(45,122,79,0.3)",
                      }}
                    >
                      {option.spotsLeft} bord kvar
                    </span>
                  ) : (
                    <span
                      className="inline-block px-3 py-1 text-xs font-semibold rounded-full"
                      style={{
                        background: "rgba(139,26,26,0.15)",
                        color: "#f87171",
                        border: "1px solid rgba(139,26,26,0.3)",
                      }}
                    >
                      Fullbokat
                    </span>
                  )}
                </div>
              </div>
            </label>
          ))}
        </div>
      )}

      {/* Actions */}
      <div className="mt-6 flex gap-3">
        <button onClick={onBack} className="btn-ghost flex-1">
          ← Ändra sökning
        </button>
        {anyAvailable && selectedTime && (
          <button
            onClick={() => onSelect(selectedTime)}
            className="btn-gold flex-1 animate-fadeIn"
          >
            Fortsätt →
          </button>
        )}
      </div>
    </div>
  );
};
