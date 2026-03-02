import { useState } from "react";
import { useTasks } from "./hooks/useTasks";
import TaskForm from "./components/TaskForm";
import TaskFilter from "./components/TaskFilter";
import TaskList from "./components/TaskList";
import type { TaskFormData } from "./types/task";
import "./App.css";

export default function App() {
  const {
    tasks,
    filters,
    editingTask,
    statusCounts,
    addTask,
    updateTask,
    deleteTask,
    changeStatus,
    setEditingTask,
    updateFilters,
    resetFilters,
  } = useTasks();

  const [showForm, setShowForm] = useState(false);

  function handleSubmit(data: TaskFormData) {
    if (editingTask) {
      updateTask(editingTask.id, data);
    } else {
      addTask(data);
    }
    setShowForm(false);
    setEditingTask(null);
  }

  function handleCancel() {
    setShowForm(false);
    setEditingTask(null);
  }

  function handleEdit(task: typeof editingTask) {
    setEditingTask(task);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <div>
            <h1 className="header-title">Task Manager</h1>
            <p className="header-subtitle">
              {statusCounts.total} task{statusCounts.total !== 1 ? "s" : ""} —{" "}
              {statusCounts["Done"] ?? 0} completed
            </p>
          </div>
          {!showForm && !editingTask && (
            <button
              className="add-btn"
              onClick={() => setShowForm(true)}
            >
              + New Task
            </button>
          )}
        </div>
      </header>

      <main className="main">
  
        {(showForm || editingTask) && (
          <TaskForm
            onSubmit={handleSubmit}
            onCancel={handleCancel}
            initialData={editingTask}
          />
        )}

   
        <TaskFilter
          filters={filters}
          statusCounts={statusCounts}
          onFilterChange={updateFilters}
          onReset={resetFilters}
        />

     
        <TaskList
          tasks={tasks}
          onEdit={handleEdit}
          onDelete={deleteTask}
          onStatusChange={changeStatus}
        />
      </main>
    </div>
  );
}
