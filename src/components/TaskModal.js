import React, { useEffect, useState } from "react";
import { X } from "lucide-react";

function TaskModal({ isOpen, onClose, onAddTask, onUpdateTask, taskToEdit }) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Design");
  const [priority, setPriority] = useState("Medium");
  const [date, setDate] = useState("");

  useEffect(() => {
    if (!isOpen) return;

    if (taskToEdit) {
      setTitle(taskToEdit.title || "");
      setCategory(taskToEdit.category || "Design");
      setPriority(taskToEdit.priority || "Medium");
      setDate(taskToEdit.date || "");
    } else {
      setTitle("");
      setCategory("Design");
      setPriority("Medium");
      setDate("");
    }
  }, [isOpen, taskToEdit]);

  if (!isOpen) return null;

  const resetForm = () => {
    setTitle("");
    setCategory("Design");
    setPriority("Medium");
    setDate("");
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;

    const taskData = {
      title: trimmedTitle,
      category,
      priority,
      date: date || new Date().toISOString().split("T")[0],
    };

    if (taskToEdit) {
      onUpdateTask({
        ...taskToEdit,
        ...taskData,
      });
    } else {
      onAddTask({
        ...taskData,
        status: "To Do",
      });
    }

    handleClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-800">
            {taskToEdit ? "Edit Task" : "Add New Task"}
          </h3>

          <button
            type="button"
            onClick={handleClose}
            className="text-slate-400 hover:text-slate-600"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase text-slate-400">
              Task Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="e.g., Learn Django REST Framework"
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-700 outline-none focus:ring-2 focus:ring-violet-200"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase text-slate-400">
                Category
              </label>
              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-700 outline-none focus:ring-2 focus:ring-violet-200"
              >
            <option value="Personal">Personal</option>
            <option value="Design">Design</option>
            <option value="Learning">Learning</option>
            <option value="Content">Content</option>
            <option value="Development">Development</option>
            <option value="Management">Management</option>
            <option value="Business">Business</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold uppercase text-slate-400">
                Priority
              </label>
              <select
                value={priority}
                onChange={(event) => setPriority(event.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-700 outline-none focus:ring-2 focus:ring-violet-200"
              >
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold uppercase text-slate-400">
              Due Date
            </label>
            <input
              type="date"
              value={date}
              onChange={(event) => setDate(event.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-700 outline-none focus:ring-2 focus:ring-violet-200"
            />
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <button
              type="button"
              onClick={handleClose}
              className="rounded-xl px-4 py-2 text-sm text-slate-600 transition hover:bg-slate-100"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-xl bg-violet-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-violet-700"
            >
              {taskToEdit ? "Save Changes" : "Add Task"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default TaskModal;









