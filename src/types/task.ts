export const TaskStatus = {
  TODO: "To Do",
  IN_PROGRESS: "In Progress",
  DONE: "Done",
} as const;

export type TaskStatus = (typeof TaskStatus)[keyof typeof TaskStatus];

export const SortBy = {
  DUE_DATE: "dueDate",
  STATUS: "status",
  CREATED_AT: "createdAt",
} as const;

export type SortBy = (typeof SortBy)[keyof typeof SortBy];

export const SortOrder = {
  ASC: "asc",
  DESC: "desc",
} as const;

export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder];

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  dueDate: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface TaskFormData {
  title: string;
  description: string;
  status: TaskStatus;
  dueDate: string;
}

export interface TaskFilters {
  status: TaskStatus | "ALL";
  sortBy: SortBy;
  sortOrder: SortOrder;
  search: string;
}
