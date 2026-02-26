import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Blobs from "../Components/Blobs";
import StatCard from "../Components/Statcard";
import TaskItem from "../Components/TaskItem";
import EditModal from "../Components/EditModal";
import api from "../api";
import { useEffect } from "react";



const CATS = ["Pending", "Completed"];

export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [description, setDescription] = useState("");
  const [input, setInput] = useState("");
  const [priority, setPriority] = useState("Low");
  const [category, setCategory] = useState("Pending");
  const [filter, setFilter] = useState("All");
  const [total, setTotal] = useState(0);
  const [editTask, setEditTask] = useState(null);
  const navigate = useNavigate();

  const filtered = tasks.filter((t) =>
    filter === "All" ? true : filter === "Active" ? !t.done : t.done
  );


  const done = tasks.filter((t) => t.done).length;
  const active = total - done;




  // Add task
  const addTask = async () => {
    if (!input.trim()) return;
    const res = await api.post("/task/create", { title: input, description: description, priority: priority, status: category });
    
    setTasks((t) => [...t, res.data]);
    console.log(tasks);
    setInput("");
    setDescription("");
  };

  // Update task
  const saveEdit = async (updated) => {
    await api.put(`/task/update/${updated._id}`, updated);
    setTasks((t) => t.map((x) => x._id === updated._id ? updated : x));
    setEditTask(null);
  };

  // Toggle done
  const toggleTask = async (id) => {
    const task = tasks.find((t) => t._id === id);
    await api.patch(`/task/${id}`, { done: !task.done });
    setTasks((t) => t.map((x) => x._id === id ? { ...x, done: !x.done } : x));
  };

  // Delete task
  const deleteTask = async (id) => {
    await api.delete(`/task/delete/${id}`);
    // setTasks((t) => t.filter((x) => x._id !== id));
  };

  useEffect(() => {
    const fetchTasks = async () => {
      const res = await api.get("/task");
      setTasks(res.data.tasks);
      setTotal(res.data.tasks.length);
    };

    fetchTasks();
  }, [addTask, saveEdit, toggleTask, deleteTask]);


  

  return (
    <div className="flex min-h-screen bg-dark relative overflow-hidden">
      <Blobs />

      {/* ── SIDEBAR ── */}
      <aside className="relative hidden z-10 w-60 shrink-0 min-h-screen md:flex flex-col gap-2 px-5 py-8 bg-black/30 border-r border-white/10">

        {/* Brand */}
        <div className="flex items-center gap-3 px-2 mb-6">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand to-purple flex items-center justify-center text-base shrink-0">
            ⚡
          </div>
          <span className="text-lg font-bold text-white" style={{ fontFamily: "var(--font-heading)" }}>
            TaskFlow
          </span>
        </div>

        {/* Nav */}
        {[["🏠", "Dashboard", "All"], ["⚡", "Active", "Active"], ["✅", "Completed", "Done"]].map(([icon, label, f]) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium w-full text-left cursor-pointer border transition-all duration-200
              ${filter === f
                ? "bg-brand/10 border-brand/25 text-brand"
                : "bg-transparent border-transparent text-white/50 hover:bg-white/5 hover:text-white hover:border-white/10"
              }`}
          >
            <span className="w-5 text-center text-base">{icon}</span>
            {label}
          </button>
        ))}

        {/* User */}
        <div className="mt-auto pt-4">
          <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 border border-white/10">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple to-brand flex items-center justify-center text-xs font-bold text-dark shrink-0">
              J
            </div>
            <span className="flex-1 text-sm font-medium text-white truncate">Jane Doe</span>
            <button
              onClick={() => navigate("/signin")}
              className="text-xs font-semibold text-danger bg-transparent border-none cursor-pointer hover:opacity-70 transition-opacity"
            >Exit</button>
          </div>
        </div>

      </aside>

      {/* ── MAIN ── */}
      <main className="relative z-10 flex-1 px-10 py-9 overflow-y-auto min-w-0">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white tracking-tight" style={{ fontFamily: "var(--font-heading)" }}>
            My Workspace ✦
          </h1>
          <p className="text-sm text-white/40 mt-1">Stay focused. Ship things.</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3  gap-4 mb-8">
          <StatCard label="Total Tasks" value={total} color="purple" />
          <StatCard label="Active" value={active} color="green" />
          <StatCard label="Completed" value={done} color="red" />
        </div>

        {/* Add task */}
        <div className="flex gap-3 mb-6 flex-wrap items-center">
          <input
            className="flex-1 min-w-48 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 placeholder:text-white/25 transition-all duration-200"
            placeholder="Add a new task..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTask()}
          />
          {/* //distription */}
          <input
            className="flex-1 min-w-48 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 placeholder:text-white/25 transition-all duration-200"
            placeholder="Add a description..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm outline-none cursor-pointer"
          >
            <option value="High">🔴 High</option>
            <option value="Medium">🟡 Medium</option>
            <option value="Low">🟢 Low</option>
          </select>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm outline-none cursor-pointer"
          >
            {CATS.map((c) => <option key={c}>{c}</option>)}
          </select>
          <button
            onClick={addTask}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-brand to-purple text-dark text-sm font-bold border-none cursor-pointer hover:opacity-90 hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap"
            style={{ fontFamily: "var(--font-heading)" }}
          >+ Add Task</button>
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2 mb-6">
          {["All", "Active", "Done"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-5 py-1.5 rounded-full text-xs font-semibold border cursor-pointer transition-all duration-200
                ${filter === f
                  ? "bg-brand/10 border-brand/30 text-brand"
                  : "bg-transparent border-white/10 text-white/50 hover:text-white hover:border-white/30"
                }`}
            >{f}</button>
          ))}
        </div>

        {/* Tasks */}
        <div className="flex flex-col gap-3">
          {filtered.length === 0 ? (
            <div className="text-center py-16 text-white/30">
              <div className="text-5xl mb-4">✦</div>
              <p className="text-sm">No tasks here. Add one above!</p>
            </div>
          ) : (
            filtered.map((task) => (
              <TaskItem key={task._id} task={task} onToggle={toggleTask} onEdit={setEditTask} onDelete={deleteTask} />
            ))
          )}
        </div>

      </main>

      {editTask && <EditModal task={editTask} onSave={saveEdit} onClose={() => setEditTask(null)} />}
    </div>
  );
}