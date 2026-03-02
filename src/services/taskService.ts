import { v4 as uuidv4 } from "uuid";
import type { Task, TaskFormData, TaskFilters } from "../types/task";
import { TaskStatus, SortBy, SortOrder } from "../types/task";

const STORAGE_KEY = "task_manager_tasks";


export class TaskService {

  static loadTasks(): Task[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      console.error("Failed to load tasks from storage. Resetting data.");
      localStorage.removeItem(STORAGE_KEY);
      return [];
    }
  }


  static saveTasks(tasks: Task[]): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      console.error("Failed to save tasks to storage.");
    }
  }

 
  static createTask(data: TaskFormData): Task {
    const now = new Date().toISOString();
    return {
      id: uuidv4(),
      title: data.title.trim(),
      description: data.description.trim(),
      status: data.status,
      dueDate: data.dueDate || null,
      createdAt: now,
      updatedAt: now,
    };
  }


  static updateTask(task: Task, data: Partial<TaskFormData>): Task {
    return {
      ...task,
      ...data,
      title: data.title !== undefined ? data.title.trim() : task.title,
      description:
        data.description !== undefined
          ? data.description.trim()
          : task.description,
      dueDate: data.dueDate !== undefined ? data.dueDate || null : task.dueDate,
      updatedAt: new Date().toISOString(),
    };
  }


  static filterAndSort(tasks: Task[], filters: TaskFilters): Task[] {
    let result = [...tasks];

    // Filter by status
    if (filters.status !== "ALL") {
      result = result.filter((t) => t.status === filters.status);
    }

    // Search by title or description (case-insensitive)
    if (filters.search.trim()) {
      const query = filters.search.toLowerCase();
      result = result.filter(
        (t) =>
          t.title.toLowerCase().includes(query) ||
          t.description.toLowerCase().includes(query)
      );
    }

    // Sort
    result.sort((a, b) => {
      let comparison = 0;

      switch (filters.sortBy) {
        case SortBy.DUE_DATE:
   
          if (!a.dueDate && !b.dueDate) comparison = 0;
          else if (!a.dueDate) comparison = 1;
          else if (!b.dueDate) comparison = -1;
          else comparison = a.dueDate.localeCompare(b.dueDate);
          break;

        case SortBy.STATUS: {
          const statusOrder = {
            [TaskStatus.TODO]: 0,
            [TaskStatus.IN_PROGRESS]: 1,
            [TaskStatus.DONE]: 2,
          };
          comparison = statusOrder[a.status] - statusOrder[b.status];
          break;
        }

        case SortBy.CREATED_AT:
          comparison = a.createdAt.localeCompare(b.createdAt);
          break;
      }

      return filters.sortOrder === SortOrder.ASC ? comparison : -comparison;
    });

    return result;
  }

  static getStatusCounts(tasks: Task[]): Record<string, number> {
    return {
      total: tasks.length,
      [TaskStatus.TODO]: tasks.filter((t) => t.status === TaskStatus.TODO)
        .length,
      [TaskStatus.IN_PROGRESS]: tasks.filter(
        (t) => t.status === TaskStatus.IN_PROGRESS
      ).length,
      [TaskStatus.DONE]: tasks.filter((t) => t.status === TaskStatus.DONE)
        .length,
    };
  }
}
