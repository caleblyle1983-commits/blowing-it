"use client";

import { FormEvent, useState } from "react";
import { Story } from "@/types/story";

const CATEGORIES = [
  "Financial",
  "Family",
  "Business",
  "Relationships",
  "Dating",
  "Sexual",
  "School",
  "Work",
  "Friends",
  "Public Events",
];

interface SubmissionFormProps {
  onAddStory: (story: Story) => void;
}

export function SubmissionForm({ onAddStory }: SubmissionFormProps) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [failure, setFailure] = useState("");
  const [lesson, setLesson] = useState("");
  const [anonymous, setAnonymous] = useState(true);
  const [username, setUsername] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!title.trim() || !failure.trim() || !lesson.trim()) {
      setError("Title, failure, and lesson are required.");
      return;
    }

    if (!anonymous && !username.trim()) {
      setError("Please provide a username or post anonymously.");
      return;
    }

    setError("");

    const newStory: Story = {
      id: `draft-${Date.now()}`,
      title: title.trim(),
      category,
      failure: failure.trim(),
      lesson_learned: lesson.trim(),
      anonymous,
      username: anonymous ? "" : username.trim(),
      created_at: new Date().toISOString(),
    };

    onAddStory(newStory);
    setTitle("");
    setCategory(CATEGORIES[0]);
    setFailure("");
    setLesson("");
    setUsername("");
    setAnonymous(true);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-700/60 bg-slate-900/70 p-4 shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-100">Share a Failure Story</h2>
          <p className="mt-1 text-sm text-slate-300">Post anonymously or your username.</p>
        </div>
        <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-amber-200/90">
          <span className="rounded-full bg-amber-500/20 px-2 py-1">Empathy First</span>
          <span className="rounded-full bg-sky-500/20 px-2 py-1">Lesson Focus</span>
        </div>
      </div>

      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Story Title"
          className="rounded-xl border border-slate-600 bg-slate-800 px-3 py-2 text-sm text-slate-100 focus:border-amber-300 focus:outline-none"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded-xl border border-slate-600 bg-slate-800 px-3 py-2 text-sm text-slate-100"
        >
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <div className="mt-2 grid gap-2">
        <textarea
          value={failure}
          onChange={(e) => setFailure(e.target.value)}
          placeholder="Describe the failure"
          rows={3}
          className="rounded-xl border border-slate-600 bg-slate-800 px-3 py-2 text-sm text-slate-100 focus:border-amber-300 focus:outline-none"
        />
        <textarea
          value={lesson}
          onChange={(e) => setLesson(e.target.value)}
          placeholder="What did you learn?"
          rows={3}
          className="rounded-xl border border-slate-600 bg-slate-800 px-3 py-2 text-sm text-slate-100 focus:border-amber-300 focus:outline-none"
        />
      </div>

      <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-slate-200">
        <label className="inline-flex items-center gap-2">
          <input
            type="checkbox"
            checked={anonymous}
            onChange={(e) => setAnonymous(e.target.checked)}
            className="h-4 w-4 rounded border-slate-400 text-amber-400 focus:ring-amber-500"
          />
          Post anonymously
        </label>
        {!anonymous && (
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Username"
            className="rounded-xl border border-slate-600 bg-slate-800 px-2 py-1 text-sm text-slate-100 focus:border-amber-300 focus:outline-none"
          />
        )}
      </div>

      {error && <p className="mt-2 text-sm text-rose-300">{error}</p>}

      <button
        type="submit"
        className="mt-3 rounded-full bg-amber-400 px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-amber-300"
      >
        Post story
      </button>
    </form>
  );
}
