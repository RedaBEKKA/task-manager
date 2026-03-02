import type { TaskFilters } from "../types/task";
import { TaskStatus, SortBy, SortOrder } from "../types/task";
import styles from "./TaskFilter.module.css";

interface TaskFilterProps {
  filters: TaskFilters;
  statusCounts: Record<string, number>;
  onFilterChange: (partial: Partial<TaskFilters>) => void;
  onReset: () => void;
}

const STATUS_OPTIONS: { value: TaskFilters["status"]; label: string }[] = [
  { value: "ALL", label: "All" },
  { value: TaskStatus.TODO, label: "To Do" },
  { value: TaskStatus.IN_PROGRESS, label: "In Progress" },
  { value: TaskStatus.DONE, label: "Done" },
];

const SORT_OPTIONS: { value: SortBy; label: string }[] = [
  { value: SortBy.CREATED_AT, label: "Created Date" },
  { value: SortBy.DUE_DATE, label: "Due Date" },
  { value: SortBy.STATUS, label: "Status" },
];

export default function TaskFilter({
  filters,
  statusCounts,
  onFilterChange,
  onReset,
}: TaskFilterProps) {
  const hasActiveFilters =
    filters.status !== "ALL" ||
    filters.search.trim() !== "" ||
    filters.sortBy !== SortBy.CREATED_AT;

  return (
    <div className={styles.container}>
      {/* Status tabs */}
      <div className={styles.statusTabs}>
        {STATUS_OPTIONS.map(({ value, label }) => {
          const count =
            value === "ALL" ? statusCounts.total : (statusCounts[value] ?? 0);
          return (
            <button
              key={value}
              className={`${styles.tab} ${filters.status === value ? styles.tabActive : ""}`}
              onClick={() => onFilterChange({ status: value })}
            >
              {label}
              <span className={styles.count}>{count}</span>
            </button>
          );
        })}
      </div>

      {/* Search + Sort row */}
      <div className={styles.controls}>
        <div className={styles.searchWrapper}>
          <svg
            className={styles.searchIcon}
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            className={styles.searchInput}
            placeholder="Search tasks..."
            value={filters.search}
            onChange={(e) => onFilterChange({ search: e.target.value })}
          />
        </div>

        <div className={styles.sortGroup}>
          <select
            className={styles.select}
            value={filters.sortBy}
            onChange={(e) =>
              onFilterChange({ sortBy: e.target.value as SortBy })
            }
            aria-label="Sort by"
          >
            {SORT_OPTIONS.map(({ value, label }) => (
              <option key={value} value={value}>
                Sort: {label}
              </option>
            ))}
          </select>

          <button
            className={styles.orderBtn}
            onClick={() =>
              onFilterChange({
                sortOrder:
                  filters.sortOrder === SortOrder.ASC
                    ? SortOrder.DESC
                    : SortOrder.ASC,
              })
            }
            title={filters.sortOrder === SortOrder.ASC ? "Ascending" : "Descending"}
            aria-label="Toggle sort order"
          >
            {filters.sortOrder === SortOrder.ASC ? "↑" : "↓"}
          </button>
        </div>

        {hasActiveFilters && (
          <button className={styles.resetBtn} onClick={onReset}>
            Reset
          </button>
        )}
      </div>
    </div>
  );
}
