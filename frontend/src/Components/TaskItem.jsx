const priority = {
  high:   "bg-red-500/10 text-red-400 border border-red-500/20",
  medium: "bg-yellow-400/10 text-yellow-400 border border-yellow-400/20",
  low:    "bg-emerald-400/10 text-emerald-400 border border-emerald-400/20",
};

export default function TaskItem({ task, onToggle, onEdit, onDelete }) {
  return (
    <div className={`flex items-center gap-4 px-5 py-4 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 hover:translate-x-1 transition-all duration-200 ${task.status === "Completed" ? "opacity-50" : ""}`}>

      {/* Checkbox */}
      <button
        onClick={() => onToggle(task._id)}
        className={`w-6 h-6 shrink-0 rounded-lg flex items-center justify-center text-xs font-bold border-2 cursor-pointer transition-all duration-200
          ${task.status === "Completed" ? "bg-brand border-brand text-dark" : "bg-transparent border-white/20 text-transparent"}`}
      >✓</button>

      {/* Body */}
      <div className="flex-1 min-w-0">
        <p className={`text-sm font-medium text-white mb-1.5 ${task.status === "Completed" ? "line-through opacity-60" : ""}`}>
          {task.title}
        </p>
         <p className={`text-sm font-medium text-gray-500 mb-1.5 ${task.status === "Completed" ? "line-through opacity-60" : ""}`}>
         
          {task.description}
        </p>
        <div className="flex items-center gap-2">
          <span className={`text-xs font-semibold uppercase tracking-wide px-2.5 py-0.5 rounded-full ${priority[task.priority]}`}>
            {task.priority}
          </span>
          <span className="text-xs px-2.5 py-0.5 rounded-full bg-white/5 text-white/40">
            {task.category}
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => onEdit(task)}
          className="w-8 h-8 rounded-lg flex items-center justify-center text-sm bg-transparent border border-white/10 text-white/40 hover:border-purple hover:text-purple hover:bg-purple/10 transition-all duration-200 cursor-pointer"
        >✎</button>
        <button
          onClick={() => onDelete(task._id)}
          className="w-8 h-8 rounded-lg flex items-center justify-center text-sm bg-transparent border border-white/10 text-white/40 hover:border-danger hover:text-danger hover:bg-danger/10 transition-all duration-200 cursor-pointer"
        >✕</button>
      </div>

    </div>
  );
}