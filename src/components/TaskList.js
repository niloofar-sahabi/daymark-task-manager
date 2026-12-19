import React from "react";
import { Trash2, Pencil } from "lucide-react";

const getPriorityColor = (priority) => {
  switch (priority) {
    case "High":
      return "text-pink-600 bg-pink-50";
    case "Medium":
      return "text-blue-600 bg-blue-50";
    case "Low":
      return "text-emerald-600 bg-emerald-50";
    default:
      return "text-slate-500 bg-slate-50";
  }
};

const getStatusColor = (status) => {
  switch (status) {
    case "Done":
      return "text-emerald-600 bg-emerald-50";
    case "In Progress":
      return "text-blue-600 bg-blue-50";
    case "To Do":
      return "text-pink-500 bg-pink-50";
    default:
      return "text-slate-600 bg-slate-50";
  }
};

function TaskList({
  tasks,
  onToggleStatus,
  onFilterChange,
  onOpenModal,
  onEditTask,
  onDeleteTask,
  onDeleteAllTasks,
  hasTasks,
}) {
  return (
    <div className="mt-8 overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
      <div className="flex flex-col gap-4 border-b border-slate-50 p-5 sm:flex-row sm:items-center sm:justify-between">
        <h3 className="text-lg font-bold text-slate-800">Tasks List</h3>

        <div className="flex items-center gap-3">
          <select
            onChange={(event) => onFilterChange(event.target.value)}
            defaultValue="All"
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-600 outline-none focus:ring-2 focus:ring-violet-200"
            aria-label="Filter tasks by category"
          >
            
            <option value="All">All Categories</option>
            <option value="Personal">Personal</option>
            <option value="Design">Design</option>
            <option value="Learning">Learning</option>
            <option value="Content">Content</option>
            <option value="Development">Development</option>
            <option value="Management">Management</option>
            <option value="Business">Business</option>
            
          </select>

          {hasTasks && (
            <button
              onClick={onDeleteAllTasks}
              className="flex items-center gap-1.5 rounded-xl border border-pink-200 bg-pink-50 px-3 py-2 text-sm font-semibold text-pink-600 transition hover:bg-pink-100"
              title="Delete all tasks"
            >
              <Trash2 size={16} />
              Delete All
            </button>
          )}

          <button
            onClick={onOpenModal}
            className="rounded-xl bg-violet-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-violet-700"
          >
            + New Task
          </button>
        </div>
      </div>

      <div className="w-full overflow-x-auto">
        <table className="w-full table-auto text-center text-sm">
          <thead className="border-b border-slate-50 bg-slate-50/50 text-xs font-semibold uppercase tracking-wider text-slate-400">
            <tr>
              <th className="px-4 py-4 text-left">Task Title</th>
              <th className="px-4 py-4">Category</th>
              <th className="px-4 py-4">Priority</th>
              <th className="px-4 py-4">Status</th>
              <th className="px-4 py-4">Date</th>
              <th className="px-4 py-4">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-50">
            {tasks.length === 0 ? (
              <tr>
                <td
                  colSpan="6"
                  className="px-6 py-12 text-center italic text-slate-400"
                >
                  No tasks found. Click "+ New Task" to create one!
                </td>
              </tr>
            ) : (
              tasks.map((task) => (
                <tr key={task.id} className="transition hover:bg-slate-50/50">
                  <td className="break-words px-4 py-4 text-left font-medium text-slate-700">
                    {task.title}
                  </td>

                  <td className="break-words px-4 py-4 text-center text-slate-500">
                    {task.category}
                  </td>

                  <td className="px-4 py-4 text-center">
                    <span
                      className={`inline-block whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ${getPriorityColor(
                        task.priority,
                      )}`}
                    >
                      {task.priority}
                    </span>
                  </td>

                  <td className="px-4 py-4 text-center">
                    <button
                      onClick={() => onToggleStatus(task.id)}
                      className={`inline-block cursor-pointer whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium transition ${getStatusColor(
                        task.status,
                      )}`}
                      title="Click to change status"
                    >
                      {task.status}
                    </button>
                  </td>

                  <td className="whitespace-nowrap px-4 py-4 text-center text-slate-500">
                    {task.date}
                  </td>

                  <td className="px-4 py-4 text-center">
                    <div className="flex items-center justify-center gap-3">
                      <button
                        onClick={() => onEditTask(task)}
                        className="text-slate-400 transition hover:text-violet-600"
                        title="Edit task"
                        aria-label={`Edit ${task.title}`}
                      >
                        <Pencil size={18} />
                      </button>

                      <button
                        onClick={() => onDeleteTask(task.id)}
                        className="text-slate-400 transition hover:text-pink-600"
                        title="Delete task"
                        aria-label={`Delete ${task.title}`}
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default TaskList;

