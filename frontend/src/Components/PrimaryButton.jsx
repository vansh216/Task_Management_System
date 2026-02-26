// src/components/PrimaryButton.jsx
export default function PrimaryButton({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      className="w-full py-4 rounded-xl font-bold text-sm tracking-wide font-heading text-appbg grad-primary shadow-glow hover:opacity-90 hover:-translate-y-0.5 hover:shadow-glow-lg active:translate-y-0 transition-all duration-200 cursor-pointer"
    >
      {children}
    </button>
  );
}