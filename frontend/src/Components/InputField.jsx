// src/components/InputField.jsx
export default function InputField({ label, type = "text", value, onChange, placeholder }) {
  return (
    <div className="mb-5">
      <label className="block text-xs font-semibold uppercase tracking-widest mb-2 text-muted font-body">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full px-4 py-3.5 rounded-xl text-sm outline-none transition-all duration-200 bg-surface border border-border text-textmain font-body placeholder:text-muted focus:border-accent focus:ring-2 focus:ring-accent/20"
      />
    </div>
  );
}