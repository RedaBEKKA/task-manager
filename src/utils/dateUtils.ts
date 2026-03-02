
export function formatDate(dateStr: string | null): string {
  if (!dateStr) return "No due date";

  try {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  } catch {
    return "Invalid date";
  }
}


export function isOverdue(dateStr: string | null): boolean {
  if (!dateStr) return false;

  const dueDate = new Date(dateStr);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  dueDate.setHours(0, 0, 0, 0);

  return dueDate < today;
}


export function isDueSoon(dateStr: string | null, withinDays = 3): boolean {
  if (!dateStr) return false;

  const dueDate = new Date(dateStr);
  const today = new Date();
  const threshold = new Date();
  threshold.setDate(today.getDate() + withinDays);

  today.setHours(0, 0, 0, 0);
  dueDate.setHours(0, 0, 0, 0);
  threshold.setHours(0, 0, 0, 0);

  return dueDate >= today && dueDate <= threshold;
}
