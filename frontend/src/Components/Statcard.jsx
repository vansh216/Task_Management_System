export default function StatCard({ label, value, color }) {
  const colors = {
    green:  "text-brand",
    purple: "text-purple",
    red:    "text-danger",
  };

  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-white/20 transition-all duration-200">
      <p className="text-xs font-semibold uppercase tracking-widest text-white/40 mb-2">
        {label}
      </p>
      <p className={`text-4xl font-bold ${colors[color]}`} style={{ fontFamily: "var(--font-heading)" }}>
        {value}
      </p>
    </div>
  );
}