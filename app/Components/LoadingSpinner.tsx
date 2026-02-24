interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  text?: string;
  fullPage?: boolean;
}

export const LoadingSpinner = ({
  size = "md",
  text,
  fullPage = false,
}: LoadingSpinnerProps) => {
  const spinner = (
    <div className="flex flex-col items-center gap-3">
      <div className={`spinner ${size === "sm" ? "spinner-sm" : ""}`} />
      {text && (
        <p
          className="text-sm animate-pulse-slow"
          style={{ color: "var(--muted)" }}
        >
          {text}
        </p>
      )}
    </div>
  );

  if (fullPage) {
    return (
      <div
        className="fixed inset-0 flex items-center justify-center z-50"
        style={{ background: "rgba(10,10,15,0.8)", backdropFilter: "blur(4px)" }}
      >
        {spinner}
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center py-12">{spinner}</div>
  );
};
