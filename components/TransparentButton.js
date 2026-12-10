
"use client";

export default function TransparentButton({
  text,
  className = "",
  onClick,
  type = "button",
  disabled = false,
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`shrink-0 bg-transparent cursor-pointer text-primary px-8 py-3 rounded-full text-sm font-semibold border border-primary hover:opacity-90 transition ${className}`}
    >
      {text}
    </button>
  );
}