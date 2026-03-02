import { useState, useCallback, useMemo } from "react";
import type { Task, TaskFormData, TaskFilters } from "../types/task";
import { TaskStatus, SortBy, SortOrder } from "../types/task";
import { TaskService } from "../services/taskService";

const DEFAULT_FILTERS: TaskFilters = {
  status: "ALL",
  sortBy: SortBy.CREATED_AT,
  sortOrder: SortOrder.DESC,
  search: "",
};


export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>(() => TaskService.loadTasks());
  const [filters, setFilters] = useState<TaskFilters>(DEFAULT_FILTERS);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const persist = useCallback((updatedTasks: Task[]) => {
    setTasks(updatedTasks);
    TaskService.saveTasks(updatedTasks);
  }, []);

  const addTask = useCallback(
    (data: TaskFormData) => {
      const task = TaskService.createTask(data);
      persist([task, ...tasks]);
    },
    [tasks, persist]
  );

  const updateTask = useCallback(
    (id: string, data: Partial<TaskFormData>) => {
      const updated = tasks.map((t) =>
        t.id === id ? TaskService.updateTask(t, data) : t
      );
      persist(updated);
      setEditingTask(null);
    },
    [tasks, persist]
  );

  const deleteTask = useCallback(
    (id: string) => {
      persist(tasks.filter((t) => t.id !== id));
    },
    [tasks, persist]
  );

  const changeStatus = useCallback(
    (id: string, status: TaskStatus) => {
      updateTask(id, { status });
    },
    [updateTask]
  );

  const updateFilters = useCallback((partial: Partial<TaskFilters>) => {
    setFilters((prev) => ({ ...prev, ...partial }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS);
  }, []);

  // Memoize filtered/sorted list and status counts to avoid unnecessary re-renders
  const filteredTasks = useMemo(
    () => TaskService.filterAndSort(tasks, filters),
    [tasks, filters]
  );

  const statusCounts = useMemo(
    () => TaskService.getStatusCounts(tasks),
    [tasks]
  );

  return {
    tasks: filteredTasks,
    allTasks: tasks,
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
  };
}
