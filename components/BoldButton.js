export default function BoldButton({ text, className = "", onClick, type = "button" }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`shrink-0 bg-primary text-white px-8 py-3 rounded-full text-sm font-semibold cursor-pointer border border-primary hover:opacity-90 transition ${className}`}
    >
      {text}
    </button>
  );
}