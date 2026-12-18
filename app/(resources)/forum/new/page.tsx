"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft, Send, Eye, EyeOff, X, Plus, AlertCircle,
  CheckCircle2, Loader2, BookOpen, HelpCircle, Trophy,
  Lightbulb, Target, Users, MessageSquare,
} from "lucide-react";

const CATEGORIES = [
  { id: "general", name: "General Discussion", icon: <Users size={16} />, color: "blue" },
  { id: "help", name: "Help & Questions", icon: <HelpCircle size={16} />, color: "amber" },
  { id: "projects", name: "Project Showcase", icon: <Trophy size={16} />, color: "violet" },
  { id: "tips", name: "Tips & Tricks", icon: <Lightbulb size={16} />, color: "emerald" },
  { id: "feedback", name: "Feedback & Suggestions", icon: <Target size={16} />, color: "rose" },
];

const SUGGESTED_TAGS = [
  "asyncio", "decorators", "web-scraping", "data-structures", "algorithms",
  "OOP", "type-hinting", "testing", "beginner", "intermediate", "advanced",
  "error-handling", "performance", "best-practices", "pythonic",
];

export default function NewPostPage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");
  const [showPreview, setShowPreview] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  function addTag(tag: string) {
    const trimmed = tag.trim().toLowerCase().replace(/[^a-z0-9-]/g, "");
    if (trimmed && !tags.includes(trimmed) && tags.length < 5) {
      setTags([...tags, trimmed]);
      setTagInput("");
    }
  }

  function removeTag(tagToRemove: string) {
    setTags(tags.filter(t => t !== tagToRemove));
  }

  function handleTagInputKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      if (tagInput.trim()) {
        addTag(tagInput);
      }
    } else if (e.key === "Backspace" && !tagInput && tags.length > 0) {
      setTags(tags.slice(0, -1));
    }
  }

  function validateForm(): boolean {
    const newErrors: { [key: string]: string } = {};

    if (!title.trim()) {
      newErrors.title = "Title is required";
    } else if (title.length < 10) {
      newErrors.title = "Title must be at least 10 characters";
    } else if (title.length > 150) {
      newErrors.title = "Title must be less than 150 characters";
    }

    if (!category) {
      newErrors.category = "Please select a category";
    }

    if (!content.trim()) {
      newErrors.content = "Content is required";
    } else if (content.length < 30) {
      newErrors.content = "Content must be at least 30 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));

      // In real app:
      // const res = await fetch("/api/forum/posts", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({ title, category, content, tags }),
      // });
      // if (!res.ok) throw new Error("Failed to create post");

      setSubmitStatus("success");
      setTimeout(() => {
        router.push("/community");
      }, 2000);
    } catch (error) {
      setSubmitStatus("error");
      setIsSubmitting(false);
    }
  }

  function getCategoryIcon(categoryId: string) {
    const cat = CATEGORIES.find(c => c.id === categoryId);
    return cat?.icon || <MessageSquare size={16} />;
  }

  function getCategoryColor(categoryId: string) {
    const cat = CATEGORIES.find(c => c.id === categoryId);
    switch (cat?.color) {
      case "emerald": return "bg-emerald-100 text-emerald-700 border-emerald-300";
      case "blue": return "bg-blue-100 text-blue-700 border-blue-300";
      case "violet": return "bg-violet-100 text-violet-700 border-violet-300";
      case "amber": return "bg-amber-100 text-amber-700 border-amber-300";
      case "rose": return "bg-rose-100 text-rose-700 border-rose-300";
      default: return "bg-slate-100 text-slate-700 border-slate-300";
    }
  }

  if (submitStatus === "success") {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center">
          <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 mx-auto">
            <CheckCircle2 size={40} className="text-emerald-600" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900 mb-2">Post Created!</h1>
          <p className="text-slate-600 mb-6">Your post has been published successfully. Redirecting to the forum...</p>
          <div className="flex items-center justify-center gap-2 text-sm text-slate-500">
            <Loader2 size={16} className="animate-spin" />
            Redirecting...
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/community"
            className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-emerald-600 transition-colors"
          >
            <ArrowLeft size={14} /> Back to Forum
          </Link>
          <h1 className="text-3xl font-bold text-slate-900 md:text-4xl">Create New Post</h1>
          <p className="mt-2 text-sm text-slate-500">Share your questions, projects, or insights with the community.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Title */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <label htmlFor="title" className="block text-sm font-bold text-slate-900 mb-2">
              Title <span className="text-rose-500">*</span>
            </label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={e => {
                setTitle(e.target.value);
                if (errors.title) setErrors({ ...errors, title: "" });
              }}
              placeholder="e.g., How do I handle async/await errors properly?"
              maxLength={150}
              className={`w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none transition-colors ${
                errors.title
                  ? "border-rose-300 focus:border-rose-500 focus:ring-1 focus:ring-rose-500"
                  : "border-slate-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
              }`}
            />
            <div className="mt-2 flex items-center justify-between">
              {errors.title ? (
                <p className="text-xs text-rose-600 flex items-center gap-1">
                  <AlertCircle size={12} /> {errors.title}
                </p>
              ) : (
                <p className="text-xs text-slate-500">
                  Be specific and imagine you're asking a question to another person
                </p>
              )}
              <span className="text-xs text-slate-400">{title.length}/150</span>
            </div>
          </div>

          {/* Category */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <label className="block text-sm font-bold text-slate-900 mb-3">
              Category <span className="text-rose-500">*</span>
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {CATEGORIES.map(cat => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setCategory(cat.id);
                    if (errors.category) setErrors({ ...errors, category: "" });
                  }}
                  className={`flex items-center gap-3 rounded-xl border-2 p-4 text-left transition-all ${
                    category === cat.id
                      ? getCategoryColor(cat.id)
                      : "border-slate-200 bg-white hover:border-slate-300"
                  }`}
                >
                  <div className={category === cat.id ? "" : "text-slate-400"}>
                    {cat.icon}
                  </div>
                  <span className="font-semibold text-sm">{cat.name}</span>
                </button>
              ))}
            </div>
            {errors.category && (
              <p className="mt-2 text-xs text-rose-600 flex items-center gap-1">
                <AlertCircle size={12} /> {errors.category}
              </p>
            )}
          </div>

          {/* Content */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="content" className="block text-sm font-bold text-slate-900">
                Content <span className="text-rose-500">*</span>
              </label>
              <button
                type="button"
                onClick={() => setShowPreview(!showPreview)}
                className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
              >
                {showPreview ? <EyeOff size={14} /> : <Eye size={14} />}
                {showPreview ? "Edit" : "Preview"}
              </button>
            </div>

            {showPreview ? (
              <div className="min-h-[300px] rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="prose prose-slate max-w-none prose-headings:font-bold prose-a:text-emerald-600">
                  {content ? (
                    <div className="whitespace-pre-wrap">{content}</div>
                  ) : (
                    <p className="text-slate-400 italic">Nothing to preview yet...</p>
                  )}
                </div>
              </div>
            ) : (
              <textarea
                id="content"
                value={content}
                onChange={e => {
                  setContent(e.target.value);
                  if (errors.content) setErrors({ ...errors, content: "" });
                }}
                placeholder="Include all the information someone would need to answer your question. You can use Markdown for formatting."
                rows={12}
                className={`w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none transition-colors resize-y font-mono ${
                  errors.content
                    ? "border-rose-300 focus:border-rose-500 focus:ring-1 focus:ring-rose-500"
                    : "border-slate-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                }`}
              />
            )}

            <div className="mt-2 flex items-center justify-between">
              {errors.content ? (
                <p className="text-xs text-rose-600 flex items-center gap-1">
                  <AlertCircle size={12} /> {errors.content}
                </p>
              ) : (
                <p className="text-xs text-slate-500">
                  Markdown supported: **bold**, *italic*, `code`, [links](url), lists
                </p>
              )}
              <span className="text-xs text-slate-400">{content.length} characters</span>
            </div>
          </div>

          {/* Tags */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <label className="block text-sm font-bold text-slate-900 mb-2">
              Tags <span className="text-slate-500 font-normal">(optional, max 5)</span>
            </label>
            <div className="rounded-xl border border-slate-200 bg-white p-3 focus-within:border-emerald-500 focus-within:ring-1 focus-within:ring-emerald-500">
              <div className="flex flex-wrap gap-2 mb-2">
                {tags.map(tag => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 rounded-md bg-emerald-100 px-2 py-1 text-xs font-semibold text-emerald-700"
                  >
                    #{tag}
                    <button
                      type="button"
                      onClick={() => removeTag(tag)}
                      className="hover:bg-emerald-200 rounded p-0.5 transition-colors"
                    >
                      <X size={12} />
                    </button>
                  </span>
                ))}
                <input
                  type="text"
                  value={tagInput}
                  onChange={e => setTagInput(e.target.value)}
                  onKeyDown={handleTagInputKeyDown}
                  placeholder={tags.length < 5 ? "Add tags (press Enter)..." : "Max 5 tags"}
                  disabled={tags.length >= 5}
                  className="flex-1 min-w-[120px] outline-none text-sm bg-transparent disabled:cursor-not-allowed"
                />
              </div>
            </div>
            <p className="mt-2 text-xs text-slate-500">
              Add up to 5 tags to describe what your post is about
            </p>

            {/* Suggested Tags */}
            {tags.length < 5 && (
              <div className="mt-4">
                <p className="text-xs font-semibold text-slate-700 mb-2">Suggested tags:</p>
                <div className="flex flex-wrap gap-2">
                  {SUGGESTED_TAGS.filter(t => !tags.includes(t))
                    .slice(0, 8)
                    .map(tag => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => addTag(tag)}
                        className="rounded-md border border-slate-200 bg-white px-2 py-1 text-xs font-medium text-slate-600 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700 transition-colors"
                      >
                        + {tag}
                      </button>
                    ))}
                </div>
              </div>
            )}
          </div>

          {/* Guidelines Reminder */}
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
            <div className="flex items-start gap-3">
              <CheckCircle2 size={20} className="text-emerald-600 shrink-0 mt-0.5" />
              <div className="text-sm text-emerald-900">
                <p className="font-semibold mb-1">Before you post:</p>
                <ul className="space-y-1 text-xs">
                  <li>• Search to see if your question has already been asked</li>
                  <li>• Be clear and specific about your problem</li>
                  <li>• Include relevant code examples if applicable</li>
                  <li>• Follow our <Link href="/forum/guidelines" className="underline hover:text-emerald-700">community guidelines</Link></li>
                </ul>
              </div>
            </div>
          </div>

          {/* Submit Error */}
          {submitStatus === "error" && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 flex items-center gap-2">
              <AlertCircle size={18} className="text-rose-600" />
              <p className="text-sm text-rose-800">Failed to create post. Please try again.</p>
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 pt-4">
            <Link
              href="/community"
              className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-bold text-white hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Publishing...
                </>
              ) : (
                <>
                  <Send size={16} />
                  Publish Post
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}