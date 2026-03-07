import { useState } from "react";

const CATS = ["Pending", "Completed"];

export default function EditModal({ task, onSave, onClose }) {
  console.log(task)
  const [title,    setTitle]    = useState(task.title)
  const [description, setDescription] = useState(task.description);
  const [priority, setPriority] = useState(task.priority);
  const [category, setCategory] = useState(task.status);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/70 backdrop-blur-md"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="fade-up w-full max-w-md bg-[#0d0f1a] border border-white/10 rounded-3xl p-9">

        <h3 className="text-2xl font-bold text-white mb-6" style={{ fontFamily: "var(--font-heading)" }}>
          Edit Task
        </h3>

        <div className="mb-4">
          <label className="block text-xs font-semibold uppercase tracking-widest text-white/40 mb-2">Title</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition-all duration-200"
          />
        </div>

         <div className="mb-4">
          <label className="block text-xs font-semibold uppercase tracking-widest text-white/40 mb-2">Description</label>
          <input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition-all duration-200"
          />
        </div>

        <div className="mb-4">
          <label className="block text-xs font-semibold uppercase tracking-widest text-white/40 mb-2">Priority</label>
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm outline-none cursor-pointer"
          >
            <option value="high">🔴 High</option>
            <option value="medium">🟡 Medium</option>
            <option value="low">🟢 Low</option>
          </select>
        </div>

        <div className="mb-8">
          <label className="block text-xs font-semibold uppercase tracking-widest text-white/40 mb-2">Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm outline-none cursor-pointer"
          >
            {CATS.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>

        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm font-semibold hover:border-white/25 transition-all duration-200 cursor-pointer"
          >Cancel</button>
          <button
            onClick={() => { onSave({ ...task, title, description, priority, category }); onClose(); }}
            className="flex-[2] py-3 rounded-xl bg-gradient-to-r from-purple to-brand text-dark text-sm font-bold hover:opacity-90 transition-all duration-200 cursor-pointer border-none"
            style={{ fontFamily: "var(--font-heading)" }}
          >Save Changes</button>
        </div>

      </div>
    </div>
  );
}