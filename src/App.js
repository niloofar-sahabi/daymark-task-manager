// import React, { useState, useEffect } from "react";
// import Sidebar from "./components/Sidebar";
// import DashboardHeader from "./components/DashboardHeader";
// import TaskList from "./components/TaskList";
// import TaskModal from "./components/TaskModal";

// function App() {
//   const [userName, setUserName] = useState(() => {
//     return localStorage.getItem("userName") || "";
//   });

//   const [tasks, setTasks] = useState(() => {
//     const savedTasks = localStorage.getItem("tasks");
//     return savedTasks ? JSON.parse(savedTasks) : [];
//   });

//   const [currentView, setCurrentView] = useState("Overview");
//   const [filter, setFilter] = useState("All");
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [editingTask, setEditingTask] = useState(null);
//   const [isSidebarOpen, setIsSidebarOpen] = useState(false);

//   useEffect(() => {
//     localStorage.setItem("userName", userName);
//   }, [userName]);

//   useEffect(() => {
//     localStorage.setItem("tasks", JSON.stringify(tasks));
//   }, [tasks]);

//   const addTask = (newTask) => {
//     setTasks((currentTasks) => [
//       ...currentTasks,
//       { ...newTask, id: Date.now() },
//     ]);
//   };

//   const updateTask = (updatedTask) => {
//     setTasks((currentTasks) =>
//       currentTasks.map((task) =>
//         task.id === updatedTask.id ? updatedTask : task,
//       ),
//     );
//   };

//   const deleteTask = (id) => {
//     setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id));
//   };

//   const deleteAllTasks = () => {
//     if (tasks.length === 0) return;

//     if (window.confirm("Are you sure you want to delete all tasks?")) {
//       setTasks([]);
//     }
//   };

//   const toggleStatus = (id) => {
//     setTasks((currentTasks) =>
//       currentTasks.map((task) => {
//         if (task.id === id) {
//           const nextStatus =
//             task.status === "To Do"
//               ? "In Progress"
//               : task.status === "In Progress"
//                 ? "Done"
//                 : "To Do";

//           return { ...task, status: nextStatus };
//         }

//         return task;
//       }),
//     );
//   };

//   const openNewTaskModal = () => {
//     setEditingTask(null);
//     setIsModalOpen(true);
//   };

//   const openEditTaskModal = (task) => {
//     setEditingTask(task);
//     setIsModalOpen(true);
//   };

//   const closeTaskModal = () => {
//     setIsModalOpen(false);
//     setEditingTask(null);
//   };

//   const filteredTasks =
//     filter === "All" ? tasks : tasks.filter((task) => task.category === filter);

//   return (
//     <div className="flex min-h-screen overflow-x-hidden bg-[#fbfaff] font-sans text-slate-800">
//       <Sidebar
//         currentView={currentView}
//         setCurrentView={setCurrentView}
//         userName={userName}
//         setUserName={setUserName}
//         isOpen={isSidebarOpen}
//         setIsOpen={setIsSidebarOpen}
//       />

//       {isSidebarOpen && (
//         <div
//           className="fixed inset-0 z-20 bg-black/20 backdrop-blur-sm lg:hidden"
//           onClick={() => setIsSidebarOpen(false)}
//         />
//       )}

//       <main className="min-w-0 w-full flex-1 p-4 sm:p-8">
//         <button
//           className="mb-4 rounded-lg border border-slate-200 bg-white p-2 shadow-sm lg:hidden"
//           onClick={() => setIsSidebarOpen(true)}
//           aria-label="Open menu"
//         >
//           <div className="mb-1 h-0.5 w-6 bg-slate-600" />
//           <div className="mb-1 h-0.5 w-6 bg-slate-600" />
//           <div className="h-0.5 w-6 bg-slate-600" />
//         </button>

//         {currentView === "Overview" ? (
//           <>
//             <DashboardHeader userName={userName} tasks={tasks} />

//             <TaskList
//               tasks={filteredTasks}
//               onToggleStatus={toggleStatus}
//               onFilterChange={setFilter}
//               onOpenModal={openNewTaskModal}
//               onEditTask={openEditTaskModal}
//               onDeleteTask={deleteTask}
//               onDeleteAllTasks={deleteAllTasks}
//               hasTasks={tasks.length > 0}
//             />
//           </>
//         ) : (
//           <div className="flex h-[60vh] items-center justify-center text-slate-400">
//             <h2 className="text-xl">
//               Content for {currentView} is coming soon...
//             </h2>
//           </div>
//         )}
//       </main>

//       <TaskModal
//         isOpen={isModalOpen}
//         onClose={closeTaskModal}
//         onAddTask={addTask}
//         onUpdateTask={updateTask}
//         taskToEdit={editingTask}
//       />
//     </div>
//   );
// }

// export default App;












import React, { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import DashboardHeader from "./components/DashboardHeader";
import TaskList from "./components/TaskList";
import TaskModal from "./components/TaskModal";

function App() {
  const [userName, setUserName] = useState(() => {
    return localStorage.getItem("userName") || "";
  });

  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  const [currentView, setCurrentView] = useState("Overview");
  const [filter, setFilter] = useState("All");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem("userName", userName);
  }, [userName]);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (newTask) => {
    setTasks((currentTasks) => [
      ...currentTasks,
      { ...newTask, id: Date.now() },
    ]);
  };

  const updateTask = (updatedTask) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === updatedTask.id ? updatedTask : task,
      ),
    );
  };

  const deleteTask = (id) => {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id));
  };

  const deleteAllTasks = () => {
    if (tasks.length === 0) return;

    if (window.confirm("Are you sure you want to delete all tasks?")) {
      setTasks([]);
    }
  };

  const toggleStatus = (id) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) => {
        if (task.id === id) {
          const nextStatus =
            task.status === "To Do"
              ? "In Progress"
              : task.status === "In Progress"
                ? "Done"
                : "To Do";

          return { ...task, status: nextStatus };
        }

        return task;
      }),
    );
  };

  const openNewTaskModal = () => {
    setEditingTask(null);
    setIsModalOpen(true);
  };

  const openEditTaskModal = (task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const closeTaskModal = () => {
    setIsModalOpen(false);
    setEditingTask(null);
  };

  const filteredTasks =
    filter === "All" ? tasks : tasks.filter((task) => task.category === filter);

  return (
    /* اضافه شدن h-screen و overflow-hidden برای ثابت نگه داشتن کل صفحه */
    <div className="flex h-screen overflow-hidden bg-[#fbfaff] font-sans text-slate-800">
      <Sidebar
        currentView={currentView}
        setCurrentView={setCurrentView}
        userName={userName}
        setUserName={setUserName}
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
      />

      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/20 backdrop-blur-sm lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* اضافه شدن h-full و overflow-y-auto برای اسکرول شدن فقط محتوا */}
      <main className="flex-1 h-full overflow-y-auto p-4 sm:p-8">
        <button
          className="mb-4 rounded-lg border border-slate-200 bg-white p-2 shadow-sm lg:hidden"
          onClick={() => setIsSidebarOpen(true)}
          aria-label="Open menu"
        >
          <div className="mb-1 h-0.5 w-6 bg-slate-600" />
          <div className="mb-1 h-0.5 w-6 bg-slate-600" />
          <div className="h-0.5 w-6 bg-slate-600" />
        </button>

        {currentView === "Overview" ? (
          <>
            <DashboardHeader userName={userName} tasks={tasks} />

            <TaskList
              tasks={filteredTasks}
              onToggleStatus={toggleStatus}
              onFilterChange={setFilter}
              onOpenModal={openNewTaskModal}
              onEditTask={openEditTaskModal}
              onDeleteTask={deleteTask}
              onDeleteAllTasks={deleteAllTasks}
              hasTasks={tasks.length > 0}
            />
          </>
        ) : (
          <div className="flex h-[60vh] items-center justify-center text-slate-400">
            <h2 className="text-xl">
              Content for {currentView} is coming soon...
            </h2>
          </div>
        )}
      </main>

      <TaskModal
        isOpen={isModalOpen}
        onClose={closeTaskModal}
        onAddTask={addTask}
        onUpdateTask={updateTask}
        taskToEdit={editingTask}
      />
    </div>
  );
}

export default App;















