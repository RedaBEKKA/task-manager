import { TaskStatus } from "../types/task";
import styles from "./StatusBadge.module.css";

interface StatusBadgeProps {
  status: TaskStatus;
  onClick?: () => void;
}

const STATUS_CONFIG: Record<TaskStatus, { label: string; className: string }> =
  {
    [TaskStatus.TODO]: { label: "To Do", className: styles.todo },
    [TaskStatus.IN_PROGRESS]: {
      label: "In Progress",
      className: styles.inProgress,
    },
    [TaskStatus.DONE]: { label: "Done", className: styles.done },
  };

export default function StatusBadge({ status, onClick }: StatusBadgeProps) {
  const config = STATUS_CONFIG[status];

  return (
    <span
      className={`${styles.badge} ${config.className} ${onClick ? styles.clickable : ""}`}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={(e) => {
        if (onClick && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          onClick();
        }
      }}
    >
      {config.label}
    </span>
  );
}
