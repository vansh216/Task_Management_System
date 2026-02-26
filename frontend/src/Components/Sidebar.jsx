// src/Components/Sidebar.jsx
import { useNavigate } from "react-router-dom";
import api from "../api"; 

const NAV_ITEMS = [
  { icon: "🏠", label: "Dashboard", filter: "All" },
  { icon: "⚡", label: "Active",    filter: "Active" },
  { icon: "✅", label: "Completed", filter: "Done" },
];

export default function Sidebar({ filter, setFilter }) {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await api.post("/user/signout"); 
    navigate("/signin");
  };

  return (
    <aside className="sidebar">

      {/* Brand */}
      <div className="flex items-center gap-3 px-2 pb-6">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg grad-primary">
          ⚡
        </div>
        <span className="text-xl font-extrabold tracking-tight" style={{ fontFamily: "'Syne', sans-serif", color: "#e8eaf6" }}>
          TaskFlow
        </span>
      </div>

      {/* Nav items */}
      {NAV_ITEMS.map(({ icon, label, filter: f }) => (
        <button
          key={f}
          onClick={() => setFilter(f)}
          className={`nav-btn ${filter === f ? "active" : ""}`}
        >
          <span className="w-5 text-center">{icon}</span>
          {label}
        </button>
      ))}

      {/* User chip */}
      <div className="mt-auto pt-4">
        <div className="glass flex items-center gap-3 px-4 py-3 rounded-xl">
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 grad-reverse" style={{ color: "#050810" }}>
            J
          </div>
          <span className="flex-1 text-sm font-medium truncate" style={{ color: "#e8eaf6" }}>
            Jane Doe
          </span>
          <button
            onClick={() => handleLogout()}
            className="text-xs font-medium bg-transparent border-none cursor-pointer hover:opacity-70 transition-opacity"
            style={{ color: "#ff6a6a", fontFamily: "'DM Sans', sans-serif" }}
          >
            Exit
          </button>
        </div>
      </div>

    </aside>
  );
}