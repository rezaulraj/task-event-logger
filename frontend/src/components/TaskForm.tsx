import { useState } from "react";
import type { FormEvent } from "react";
import type { ICreateTaskPayload } from "../types/task";

interface TaskFormProps {
  onCreateTask: (payload: ICreateTaskPayload) => Promise<void>;
}

const TaskForm = ({ onCreateTask }: TaskFormProps) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !description.trim()) return;

    setSubmitting(true);

    await onCreateTask({ title, description });

    setTitle("");
    setDescription("");
    setSubmitting(false);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-6 grid gap-3 rounded-3xl bg-yellow-50 p-4"
    >
      <input
        type="text"
        placeholder="Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="rounded-2xl border border-yellow-200 bg-white px-4 py-3 outline-none transition focus:border-yellow-400 focus:ring-4 focus:ring-yellow-100"
      />

      <textarea
        placeholder="Task description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="min-h-24 resize-none rounded-2xl border border-yellow-200 bg-white px-4 py-3 outline-none transition focus:border-yellow-400 focus:ring-4 focus:ring-yellow-100"
      />

      <button
        type="submit"
        disabled={submitting}
        className="rounded-2xl bg-yellow-400 px-5 py-3 font-bold text-slate-900 transition hover:-translate-y-0.5 hover:bg-yellow-300 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? "Creating..." : "Add Task"}
      </button>
    </form>
  );
};

export default TaskForm;
