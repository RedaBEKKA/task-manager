import type { Task } from "../types/task";
import { TaskStatus } from "../types/task";
import { formatDate, isOverdue, isDueSoon } from "../utils/dateUtils";
import StatusBadge from "./StatusBadge";
import styles from "./TaskCard.module.css";

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: TaskStatus) => void;
}

// Cycle through statuses: To Do → In Progress → Done → To Do
const NEXT_STATUS: Record<TaskStatus, TaskStatus> = {
  [TaskStatus.TODO]: TaskStatus.IN_PROGRESS,
  [TaskStatus.IN_PROGRESS]: TaskStatus.DONE,
  [TaskStatus.DONE]: TaskStatus.TODO,
};

export default function TaskCard({
  task,
  onEdit,
  onDelete,
  onStatusChange,
}: TaskCardProps) {
  const overdue = task.status !== TaskStatus.DONE && isOverdue(task.dueDate);
  const dueSoon = task.status !== TaskStatus.DONE && isDueSoon(task.dueDate);
  const isDone = task.status === TaskStatus.DONE;

  function handleCycleStatus() {
    onStatusChange(task.id, NEXT_STATUS[task.status]);
  }

  function handleDelete() {
    if (window.confirm(`Delete "${task.title}"?`)) {
      onDelete(task.id);
    }
  }

  return (
    <div
      className={`${styles.card} ${isDone ? styles.cardDone : ""} ${overdue ? styles.cardOverdue : ""}`}
    >
      <div className={styles.header}>
        <div className={styles.titleRow}>
          <h3 className={`${styles.title} ${isDone ? styles.titleDone : ""}`}>
            {task.title}
          </h3>
          <StatusBadge status={task.status} onClick={handleCycleStatus} />
        </div>
        <p className={styles.description}>{task.description}</p>
      </div>

      <div className={styles.footer}>
        <div className={styles.meta}>
          <span
            className={`${styles.dueDate} ${overdue ? styles.overdue : ""} ${dueSoon ? styles.dueSoon : ""}`}
          >
            📅 {formatDate(task.dueDate)}
            {overdue && <span className={styles.overdueTag}> — Overdue</span>}
            {dueSoon && !overdue && (
              <span className={styles.dueSoonTag}> — Due soon</span>
            )}
          </span>
        </div>

        <div className={styles.actions}>
          {task.status !== TaskStatus.DONE && (
            <button
              className={styles.completeBtn}
              onClick={() => onStatusChange(task.id, TaskStatus.DONE)}
              title="Mark as done"
            >
              ✓ Complete
            </button>
          )}
          <button
            className={styles.editBtn}
            onClick={() => onEdit(task)}
            title="Edit task"
          >
            Edit
          </button>
          <button
            className={styles.deleteBtn}
            onClick={handleDelete}
            title="Delete task"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
