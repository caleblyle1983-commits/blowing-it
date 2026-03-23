"use client";

import { useMemo, useState, useEffect } from "react";
import { StoryCard } from "@/components/StoryCard";
import { SubmissionForm } from "@/components/SubmissionForm";
import { Story } from "@/types/story";

const CATEGORIES = [
  "All",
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

interface MainFeedProps {
  stories: Story[];
}

export function MainFeed({ stories: initialStories }: MainFeedProps) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [storyList, setStoryList] = useState<Story[]>(initialStories);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchStories = async () => {
      setLoading(true);
      try {
        const res = await fetch('/api/stories');
        if (res.ok) {
          const data = await res.json();
          setStoryList(data.stories || initialStories);
        }
      } catch (error) {
        console.error('Failed to fetch stories:', error);
        setStoryList(initialStories);
      } finally {
        setLoading(false);
      }
    };
    fetchStories();
  }, [initialStories]);

  const addStory = async (story: Story) => {
    try {
      const res = await fetch('/api/stories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(story),
      });
      if (res.ok) {
        setStoryList((prev) => [story, ...prev]);
      }
    } catch (error) {
      console.error('Failed to add story:', error);
    }
  };

  const filteredStories = useMemo(() => {
    return storyList.filter((story) => {
      const matchesCategory = selectedCategory === "All" || story.category === selectedCategory;
      const matchesSearch =
        story.title.toLowerCase().includes(query.toLowerCase()) ||
        story.failure.toLowerCase().includes(query.toLowerCase()) ||
        story.lesson_learned.toLowerCase().includes(query.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [storyList, selectedCategory, query]);

  return (
    <section className="mx-auto w-full max-w-5xl p-4 sm:p-6">
      <div className="space-y-4">
        <SubmissionForm onAddStory={addStory} />
      </div>
      <div className="mt-4 rounded-2xl border border-slate-700/60 bg-slate-900/70 p-4 shadow-sm">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-50">Blowing It</h1>
            <p className="mt-1 text-sm text-slate-300">Share your failure. Learn with others.</p>
          </div>
          <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
            <label className="w-full">
              <span className="sr-only">Search stories</span>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by title, failure, or lesson"
                className="w-full rounded-xl border border-slate-600 bg-slate-800 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-400 focus:border-amber-300 focus:outline-none"
              />
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="rounded-xl border border-slate-600 bg-slate-800 px-3 py-2 text-sm text-slate-100"
            >
              {CATEGORIES.map((category) => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {filteredStories.length === 0 ? (
            <div className="col-span-full rounded-xl bg-slate-800 p-4 text-slate-200">No stories matched. Try another category or search term.</div>
          ) : (
            filteredStories.map((story) => <StoryCard key={story.id} story={story} />)
          )}
        </div>
      </div>
    </section>
  );
}
