"use client";

import { useState } from "react";
import { Story } from "@/types/story";

interface StoryCardProps {
  story: Story;
  onToggle?: () => void;
}

export function StoryCard({ story, onToggle }: StoryCardProps) {
  const [showLesson, setShowLesson] = useState(false);

  return (
    <article className="relative rounded-2xl border border-slate-700/50 bg-slate-900/80 p-4 transition hover:border-amber-300/60 hover:shadow-lg">
      <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.2em] text-amber-200/90">
        <span className="rounded-full bg-amber-500/10 px-2 py-1 text-amber-300">{story.category}</span>
        <span className="text-slate-400">{story.anonymous ? "Anonymous" : story.username}</span>
      </div>
      <h3 className="mt-3 text-xl font-semibold text-slate-50">{story.title}</h3>
      <p className="mt-2 text-slate-200/90 leading-relaxed">{story.failure}</p>
      <button
        onClick={() => {
          setShowLesson((prev) => !prev);
          onToggle?.();
        }}
        className="mt-4 inline-flex items-center gap-2 rounded-full border border-amber-300/40 bg-amber-300/10 px-3 py-1.5 text-[0.8rem] font-semibold text-amber-200 transition hover:bg-amber-300/20"
      >
        {showLesson ? "Hide Lesson" : "Reveal Lesson"}
      </button>
      {showLesson && (
        <div className="mt-3 rounded-xl bg-slate-800/80 p-3 text-sky-100">
          <p className="text-xs uppercase tracking-wide text-amber-200/80">Lesson Learned</p>
          <p className="mt-1 text-sm leading-6 text-slate-100">{story.lesson_learned}</p>
        </div>
      )}
    </article>
  );
}
