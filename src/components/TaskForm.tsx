import { useState, useEffect, type FormEvent } from "react";
import type { Task, TaskFormData } from "../types/task";
import { TaskStatus } from "../types/task";
import styles from "./TaskForm.module.css";

interface TaskFormProps {
  onSubmit: (data: TaskFormData) => void;
  onCancel?: () => void;
  initialData?: Task | null;
}

const EMPTY_FORM: TaskFormData = {
  title: "",
  description: "",
  status: TaskStatus.TODO,
  dueDate: "",
};

export default function TaskForm({
  onSubmit,
  onCancel,
  initialData,
}: TaskFormProps) {
  const [formData, setFormData] = useState<TaskFormData>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof TaskFormData, string>>>({});

  const isEditing = !!initialData;

  // Pre-fill form when editing an existing task
  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title,
        description: initialData.description,
        status: initialData.status,
        dueDate: initialData.dueDate ?? "",
      });
    } else {
      setFormData(EMPTY_FORM);
    }
    setErrors({});
  }, [initialData]);

  function validate(): boolean {
    const newErrors: Partial<Record<keyof TaskFormData, string>> = {};

    if (!formData.title.trim()) {
      newErrors.title = "Title is required.";
    } else if (formData.title.trim().length < 3) {
      newErrors.title = "Title must be at least 3 characters.";
    }

    if (!formData.description.trim()) {
      newErrors.description = "Description is required.";
    }

    if (formData.dueDate) {
      const selected = new Date(formData.dueDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (!isEditing && selected < today) {
        newErrors.dueDate = "Due date cannot be in the past.";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    onSubmit(formData);

    if (!isEditing) {
      setFormData(EMPTY_FORM);
      setErrors({});
    }
  }

  function handleChange(
    field: keyof TaskFormData,
    value: string | TaskStatus
  ) {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear field error on change
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <h2 className={styles.formTitle}>
        {isEditing ? "Edit Task" : "New Task"}
      </h2>

      <div className={styles.fieldGroup}>
        <label htmlFor="title" className={styles.label}>
          Title <span className={styles.required}>*</span>
        </label>
        <input
          id="title"
          type="text"
          className={`${styles.input} ${errors.title ? styles.inputError : ""}`}
          value={formData.title}
          onChange={(e) => handleChange("title", e.target.value)}
          placeholder="e.g. Implement authentication module"
          maxLength={100}
        />
        {errors.title && <p className={styles.error}>{errors.title}</p>}
      </div>

      <div className={styles.fieldGroup}>
        <label htmlFor="description" className={styles.label}>
          Description <span className={styles.required}>*</span>
        </label>
        <textarea
          id="description"
          className={`${styles.textarea} ${errors.description ? styles.inputError : ""}`}
          value={formData.description}
          onChange={(e) => handleChange("description", e.target.value)}
          placeholder="Describe the task details..."
          rows={3}
          maxLength={500}
        />
        {errors.description && (
          <p className={styles.error}>{errors.description}</p>
        )}
      </div>

      <div className={styles.row}>
        <div className={styles.fieldGroup}>
          <label htmlFor="status" className={styles.label}>
            Status
          </label>
          <select
            id="status"
            className={styles.select}
            value={formData.status}
            onChange={(e) =>
              handleChange("status", e.target.value as TaskStatus)
            }
          >
            {Object.values(TaskStatus).map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.fieldGroup}>
          <label htmlFor="dueDate" className={styles.label}>
            Due Date <span className={styles.optional}>(optional)</span>
          </label>
          <input
            id="dueDate"
            type="date"
            className={`${styles.input} ${errors.dueDate ? styles.inputError : ""}`}
            value={formData.dueDate}
            onChange={(e) => handleChange("dueDate", e.target.value)}
          />
          {errors.dueDate && <p className={styles.error}>{errors.dueDate}</p>}
        </div>
      </div>

      <div className={styles.actions}>
        {onCancel && (
          <button
            type="button"
            className={styles.cancelBtn}
            onClick={onCancel}
          >
            Cancel
          </button>
        )}
        <button type="submit" className={styles.submitBtn}>
          {isEditing ? "Update Task" : "Add Task"}
        </button>
      </div>
    </form>
  );
}
