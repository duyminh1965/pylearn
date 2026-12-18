"use client";

import { useState, useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft, ArrowUp, ArrowDown, MessageSquare, Eye, Share2,
  Flag, Edit, Trash2, CheckCircle2, Clock, Users, HelpCircle,
  Trophy, Lightbulb, Target, Send, Loader2, AlertCircle,
  ChevronDown, ChevronRight, ExternalLink, Copy, Check,
  BookOpen, Code2, Zap, Award,
} from "lucide-react";

type Comment = {
  id: string;
  author: {
    name: string;
    avatar: string;
    level: number;
    badge?: string;
  };
  content: string;
  upvotes: number;
  createdAt: string;
  isAccepted?: boolean;
  replies?: Comment[];
};

type Post = {
  id: string;
  title: string;
  content: string;
  author: {
    name: string;
    avatar: string;
    level: number;
    badge?: string;
    joinedAt: string;
    postsCount: number;
  };
  category: string;
  tags: string[];
  upvotes: number;
  replies: number;
  views: number;
  createdAt: string;
  isAnswered: boolean;
  isPinned: boolean;
  comments: Comment[];
};

const CATEGORIES = [
  { id: "general", name: "General Discussion", icon: <Users size={16} />, color: "blue" },
  { id: "help", name: "Help & Questions", icon: <HelpCircle size={16} />, color: "amber" },
  { id: "projects", name: "Project Showcase", icon: <Trophy size={16} />, color: "violet" },
  { id: "tips", name: "Tips & Tricks", icon: <Lightbulb size={16} />, color: "emerald" },
  { id: "feedback", name: "Feedback & Suggestions", icon: <Target size={16} />, color: "rose" },
];

// Mock post data
const MOCK_POST: Post = {
  id: "1",
  title: "How do I handle async/await errors properly in Python?",
  content: `I'm working on a project using \`asyncio\` and I'm not sure how to properly catch and handle exceptions in async functions.

Here's my current code:

\`\`\`python
import asyncio

async def fetch_data(url):
    # Simulate network request
    await asyncio.sleep(1)
    if url == "bad":
        raise ValueError("Invalid URL")
    return {"data": "success"}

async def main():
    try:
        result = await fetch_data("bad")
        print(result)
    except ValueError as e:
        print(f"Error: {e}")

asyncio.run(main())
\`\`\`

**My questions:**

1. Should I use try/except inside the async function or at the await call site?
2. What happens if I have multiple concurrent tasks and one fails?
3. How do I handle timeouts properly?

I've read the documentation but I'm still confused about best practices. Any help would be appreciated!`,
  author: {
    name: "Sarah Chen",
    avatar: "S",
    level: 12,
    badge: "Pythonista",
    joinedAt: "October 2026",
    postsCount: 98,
  },
  category: "help",
  tags: ["asyncio", "error-handling", "advanced"],
  upvotes: 47,
  replies: 12,
  views: 892,
  createdAt: "2 hours ago",
  isAnswered: true,
  isPinned: true,
  comments: [
    {
      id: "c1",
      author: { name: "Alex Rivera", avatar: "A", level: 15, badge: "Architect" },
      content: `Great question! Here's how I approach async error handling:

**1. Where to catch exceptions:**

It depends on your use case:
- Catch **inside** the async function if you want to handle it locally and return a fallback value
- Catch **at the await site** if you want to propagate the error up the call stack

\`\`\`python
# Option 1: Handle inside
async def fetch_data(url):
    try:
        await asyncio.sleep(1)
        if url == "bad":
            raise ValueError("Invalid URL")
        return {"data": "success"}
    except ValueError:
        return {"data": None, "error": "failed"}

# Option 2: Handle at call site
async def main():
    try:
        result = await fetch_data("bad")
    except ValueError as e:
        print(f"Caught: {e}")
\`\`\`

**2. Multiple concurrent tasks:**

Use \`asyncio.gather()\` with \`return_exceptions=True\`:

\`\`\`python
results = await asyncio.gather(
    fetch_data("good"),
    fetch_data("bad"),
    fetch_data("also_good"),
    return_exceptions=True
)

for result in results:
    if isinstance(result, Exception):
        print(f"Task failed: {result}")
    else:
        print(f"Task succeeded: {result}")
\`\`\`

**3. Timeouts:**

Use \`asyncio.wait_for()\`:

\`\`\`python
try:
    result = await asyncio.wait_for(fetch_data("slow"), timeout=5.0)
except asyncio.TimeoutError:
    print("Request timed out")
\`\`\`

Hope this helps!`,
      upvotes: 89,
      createdAt: "1 hour ago",
      isAccepted: true,
      replies: [
        {
          id: "c1r1",
          author: { name: "Sarah Chen", avatar: "S", level: 12, badge: "Pythonista" },
          content: "This is exactly what I needed! The `return_exceptions=True` parameter was the missing piece. Thank you so much!",
          upvotes: 12,
          createdAt: "45 minutes ago",
        },
        {
          id: "c1r2",
          author: { name: "Marcus Johnson", avatar: "M", level: 8 },
          content: "Great explanation! One addition: you can also use `asyncio.TaskGroup` (Python 3.11+) for better structured concurrency.",
          upvotes: 8,
          createdAt: "30 minutes ago",
        },
      ],
    },
    {
      id: "c2",
      author: { name: "Emma Watson", avatar: "E", level: 20, badge: "Master" },
      content: `Adding to Alex's excellent answer, here are some additional best practices:

**Use custom exception classes:**

\`\`\`python
class NetworkError(Exception):
    pass

class TimeoutError(Exception):
    pass

async def fetch_data(url):
    try:
        # ... your code
    except SomeError as e:
        raise NetworkError(f"Failed to fetch {url}") from e
\`\`\`

**Log errors properly:**

\`\`\`python
import logging

logger = logging.getLogger(__name__)

async def main():
    try:
        await fetch_data("bad")
    except ValueError as e:
        logger.error(f"Invalid URL: {e}", exc_info=True)
        raise
\`\`\`

This gives you full stack traces in your logs while still handling the error gracefully.`,
      upvotes: 34,
      createdAt: "50 minutes ago",
      replies: [],
    },
    {
      id: "c3",
      author: { name: "David Kim", avatar: "D", level: 6 },
      content: "Thanks for this thread! I was struggling with the same issue. The `return_exceptions=True` tip saved me hours of debugging.",
      upvotes: 5,
      createdAt: "20 minutes ago",
      replies: [],
    },
  ],
};

const RELATED_POSTS = [
  { id: "3", title: "Understanding the GIL - why is my multithreaded code slower?", upvotes: 89 },
  { id: "6", title: "How to implement a custom decorator with arguments?", upvotes: 34 },
  { id: "4", title: "10 Python one-liners that will blow your mind", upvotes: 234 },
];

export default function PostPage() {
  const params = useParams();
  const router = useRouter();
  const postId = params.id as string;

  const [post, setPost] = useState<Post>(MOCK_POST);
  const [loading, setLoading] = useState(false);
  const [upvotedPost, setUpvotedPost] = useState(false);
  const [upvotedComments, setUpvotedComments] = useState<Set<string>>(new Set());
  const [commentSort, setCommentSort] = useState<"newest" | "oldest" | "top">("top");
  const [newComment, setNewComment] = useState("");
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyContent, setReplyContent] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  const category = CATEGORIES.find(c => c.id === post.category);

  const sortedComments = useMemo(() => {
    const comments = [...post.comments];
    
    // Always put accepted answer first
    const accepted = comments.find(c => c.isAccepted);
    const rest = comments.filter(c => !c.isAccepted);

    if (commentSort === "top") {
      rest.sort((a, b) => b.upvotes - a.upvotes);
    } else if (commentSort === "newest") {
      // In real app, sort by actual timestamp
      rest.reverse();
    } else if (commentSort === "oldest") {
      // Keep original order
    }

    return accepted ? [accepted, ...rest] : rest;
  }, [post.comments, commentSort]);

  function toggleUpvotePost() {
    setUpvotedPost(!upvotedPost);
    setPost(prev => ({
      ...prev,
      upvotes: upvotedPost ? prev.upvotes - 1 : prev.upvotes + 1,
    }));
  }

  function toggleUpvoteComment(commentId: string) {
    setUpvotedComments(prev => {
      const newSet = new Set(prev);
      if (newSet.has(commentId)) {
        newSet.delete(commentId);
      } else {
        newSet.add(commentId);
      }
      return newSet;
    });
  }

  async function handleSubmitComment(e: React.FormEvent) {
    e.preventDefault();
    if (!newComment.trim()) return;

    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const comment: Comment = {
      id: `c${Date.now()}`,
      author: { name: "You", avatar: "Y", level: 1 },
      content: newComment,
      upvotes: 0,
      createdAt: "just now",
      replies: [],
    };

    setPost(prev => ({
      ...prev,
      comments: [...prev.comments, comment],
      replies: prev.replies + 1,
    }));
    setNewComment("");
    setIsSubmitting(false);
  }

  async function handleSubmitReply(commentId: string, e: React.FormEvent) {
    e.preventDefault();
    if (!replyContent.trim()) return;

    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1000));

    const reply: Comment = {
      id: `r${Date.now()}`,
      author: { name: "You", avatar: "Y", level: 1 },
      content: replyContent,
      upvotes: 0,
      createdAt: "just now",
    };

    setPost(prev => ({
      ...prev,
      comments: prev.comments.map(c =>
        c.id === commentId
          ? { ...c, replies: [...(c.replies || []), reply] }
          : c
      ),
    }));
    setReplyContent("");
    setReplyingTo(null);
    setIsSubmitting(false);
  }

  function copyLink() {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function getCategoryColor(color: string) {
    switch (color) {
      case "emerald": return "bg-emerald-100 text-emerald-700";
      case "blue": return "bg-blue-100 text-blue-700";
      case "violet": return "bg-violet-100 text-violet-700";
      case "amber": return "bg-amber-100 text-amber-700";
      case "rose": return "bg-rose-100 text-rose-700";
      default: return "bg-slate-100 text-slate-700";
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <Loader2 size={32} className="animate-spin text-emerald-600" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-6">
          <Link
            href="/community"
            className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-emerald-600 transition-colors"
          >
            <ArrowLeft size={14} /> Back to Forum
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
          
          {/* Main Content */}
          <div className="min-w-0 space-y-6">
            
            {/* Post */}
            <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
              
              {/* Post Header */}
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-3 flex-wrap">
                  {post.isPinned && (
                    <span className="inline-flex items-center gap-1 rounded bg-emerald-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                      Pinned
                    </span>
                  )}
                  {post.isAnswered && (
                    <span className="inline-flex items-center gap-1 rounded bg-blue-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-blue-700">
                      <CheckCircle2 size={10} /> Answered
                    </span>
                  )}
                  {category && (
                    <span className={`rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${getCategoryColor(category.color)}`}>
                      {category.name}
                    </span>
                  )}
                </div>

                <h1 className="text-2xl font-bold text-slate-900 md:text-3xl mb-4">
                  {post.title}
                </h1>

                {/* Author Info */}
                <div className="flex items-center gap-3 pb-4 border-b border-slate-200">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-emerald-700 text-sm font-bold text-white">
                    {post.author.avatar}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-slate-900">{post.author.name}</span>
                      {post.author.badge && (
                        <span className="rounded bg-violet-100 px-1.5 py-0.5 text-[9px] font-bold text-violet-700">
                          {post.author.badge}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span>Lvl {post.author.level}</span>
                      <span>·</span>
                      <span>{post.createdAt}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Post Content */}
              <div className="prose prose-slate max-w-none mb-6 prose-headings:font-bold prose-a:text-emerald-600 prose-code:text-emerald-700 prose-code:bg-emerald-50 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-sm prose-code:font-semibold prose-pre:bg-slate-900 prose-pre:text-slate-100">
                <div className="whitespace-pre-wrap">{post.content}</div>
              </div>

              {/* Tags */}
              {post.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-6 pb-6 border-b border-slate-200">
                  {post.tags.map(tag => (
                    <span
                      key={tag}
                      className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-200 transition-colors cursor-pointer"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Post Actions */}
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-4">
                  <button
                    onClick={toggleUpvotePost}
                    className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                      upvotedPost
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                    }`}
                  >
                    <ArrowUp size={16} />
                    {post.upvotes}
                  </button>
                  <span className="flex items-center gap-1.5 text-sm text-slate-500">
                    <Eye size={16} />
                    {post.views} views
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={copyLink}
                    className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                  >
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                    {copied ? "Copied!" : "Share"}
                  </button>
                  <button className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors">
                    <Flag size={14} />
                    Report
                  </button>
                </div>
              </div>
            </article>

            {/* Comments Section */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <MessageSquare size={20} />
                  {post.replies} Comments
                </h2>
                <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-white p-1">
                  {[
                    { id: "top" as const, label: "Top", icon: <ArrowUp size={14} /> },
                    { id: "newest" as const, label: "Newest", icon: <Clock size={14} /> },
                    { id: "oldest" as const, label: "Oldest", icon: <Clock size={14} /> },
                  ].map(sort => (
                    <button
                      key={sort.id}
                      onClick={() => setCommentSort(sort.id)}
                      className={`flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                        commentSort === sort.id
                          ? "bg-emerald-100 text-emerald-700"
                          : "text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      {sort.icon}
                      {sort.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Comments List */}
              <div className="space-y-6">
                {sortedComments.map(comment => {
                  const isUpvoted = upvotedComments.has(comment.id);
                  
                  return (
                    <div key={comment.id} className="space-y-4">
                      <div className={`rounded-xl border p-4 ${
                        comment.isAccepted
                          ? "border-emerald-300 bg-emerald-50/50"
                          : "border-slate-200"
                      }`}>
                        
                        {/* Comment Header */}
                        <div className="flex items-start gap-3 mb-3">
                          <button
                            onClick={() => toggleUpvoteComment(comment.id)}
                            className={`flex flex-col items-center gap-1 rounded-lg p-1.5 transition-colors ${
                              isUpvoted
                                ? "bg-emerald-100 text-emerald-600"
                                : "text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                            }`}
                          >
                            <ArrowUp size={16} />
                            <span className="text-xs font-bold">
                              {comment.upvotes + (isUpvoted ? 1 : 0)}
                            </span>
                          </button>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-700">
                                {comment.author.avatar}
                              </div>
                              <div className="flex items-center gap-1.5">
                                <span className="text-sm font-semibold text-slate-900">
                                  {comment.author.name}
                                </span>
                                {comment.author.badge && (
                                  <span className="rounded bg-violet-100 px-1.5 py-0.5 text-[9px] font-bold text-violet-700">
                                    {comment.author.badge}
                                  </span>
                                )}
                                {comment.isAccepted && (
                                  <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[9px] font-bold text-emerald-700 flex items-center gap-0.5">
                                    <CheckCircle2 size={9} /> Accepted
                                  </span>
                                )}
                              </div>
                              <span className="text-xs text-slate-500">·</span>
                              <span className="text-xs text-slate-500">{comment.createdAt}</span>
                            </div>

                            {/* Comment Content */}
                            <div className="prose prose-slate max-w-none text-sm prose-headings:font-bold prose-a:text-emerald-600 prose-code:text-emerald-700 prose-code:bg-emerald-50 prose-code:px-1 prose-code:py-0.5 prose-code:rounded prose-code:text-xs prose-code:font-semibold prose-pre:bg-slate-900 prose-pre:text-slate-100 prose-pre:text-xs">
                              <div className="whitespace-pre-wrap">{comment.content}</div>
                            </div>

                            {/* Comment Actions */}
                            <div className="mt-3 flex items-center gap-3">
                              <button
                                onClick={() => setReplyingTo(replyingTo === comment.id ? null : comment.id)}
                                className="text-xs font-semibold text-slate-600 hover:text-emerald-600 transition-colors"
                              >
                                Reply
                              </button>
                              <button className="text-xs font-semibold text-slate-600 hover:text-emerald-600 transition-colors">
                                Quote
                              </button>
                              <button className="text-xs font-semibold text-slate-600 hover:text-rose-600 transition-colors">
                                Report
                              </button>
                            </div>
                          </div>
                        </div>

                        {/* Reply Form */}
                        {replyingTo === comment.id && (
                          <form
                            onSubmit={e => handleSubmitReply(comment.id, e)}
                            className="mt-4 ml-10 rounded-lg border border-slate-200 bg-slate-50 p-3"
                          >
                            <textarea
                              value={replyContent}
                              onChange={e => setReplyContent(e.target.value)}
                              placeholder="Write your reply..."
                              rows={3}
                              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 resize-none"
                            />
                            <div className="mt-2 flex items-center justify-end gap-2">
                              <button
                                type="button"
                                onClick={() => setReplyingTo(null)}
                                className="rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                              >
                                Cancel
                              </button>
                              <button
                                type="submit"
                                disabled={isSubmitting || !replyContent.trim()}
                                className="flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed"
                              >
                                {isSubmitting ? <Loader2 size={12} className="animate-spin" /> : <Send size={12} />}
                                Reply
                              </button>
                            </div>
                          </form>
                        )}

                        {/* Nested Replies */}
                        {comment.replies && comment.replies.length > 0 && (
                          <div className="mt-4 ml-10 space-y-3 border-l-2 border-slate-200 pl-4">
                            {comment.replies.map(reply => {
                              const isReplyUpvoted = upvotedComments.has(reply.id);
                              
                              return (
                                <div key={reply.id} className="flex items-start gap-3">
                                  <button
                                    onClick={() => toggleUpvoteComment(reply.id)}
                                    className={`flex flex-col items-center gap-1 rounded-lg p-1 transition-colors ${
                                      isReplyUpvoted
                                        ? "bg-emerald-100 text-emerald-600"
                                        : "text-slate-400 hover:bg-slate-100"
                                    }`}
                                  >
                                    <ArrowUp size={14} />
                                    <span className="text-[10px] font-bold">
                                      {reply.upvotes + (isReplyUpvoted ? 1 : 0)}
                                    </span>
                                  </button>
                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 mb-1">
                                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 text-[10px] font-bold text-slate-700">
                                        {reply.author.avatar}
                                      </div>
                                      <span className="text-xs font-semibold text-slate-900">
                                        {reply.author.name}
                                      </span>
                                      <span className="text-[10px] text-slate-500">Lvl {reply.author.level}</span>
                                      <span className="text-[10px] text-slate-500">·</span>
                                      <span className="text-[10px] text-slate-500">{reply.createdAt}</span>
                                    </div>
                                    <p className="text-xs text-slate-700 leading-relaxed">{reply.content}</p>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* New Comment Form */}
              <form onSubmit={handleSubmitComment} className="mt-8 pt-6 border-t border-slate-200">
                <h3 className="text-sm font-bold text-slate-900 mb-3">Add a comment</h3>
                <textarea
                  value={newComment}
                  onChange={e => setNewComment(e.target.value)}
                  placeholder="Share your thoughts, ask follow-up questions, or provide additional context..."
                  rows={4}
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 resize-none"
                />
                <div className="mt-3 flex items-center justify-between">
                  <p className="text-xs text-slate-500">
                    Markdown supported · Be respectful and constructive
                  </p>
                  <button
                    type="submit"
                    disabled={isSubmitting || !newComment.trim()}
                    className="flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2 text-sm font-bold text-white hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={14} className="animate-spin" />
                        Posting...
                      </>
                    ) : (
                      <>
                        <Send size={14} />
                        Post Comment
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="hidden lg:block space-y-6">
            
            {/* Post Author Card */}
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <h3 className="text-sm font-bold text-slate-900 mb-3">About the Author</h3>
              <div className="flex items-center gap-3 mb-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-emerald-700 text-lg font-bold text-white">
                  {post.author.avatar}
                </div>
                <div>
                  <div className="font-semibold text-slate-900">{post.author.name}</div>
                  <div className="text-xs text-slate-500">Lvl {post.author.level} {post.author.badge && `· ${post.author.badge}`}</div>
                </div>
              </div>
              <div className="space-y-2 text-xs text-slate-600">
                <div className="flex justify-between">
                  <span>Member since</span>
                  <span className="font-semibold">{post.author.joinedAt}</span>
                </div>
                <div className="flex justify-between">
                  <span>Posts</span>
                  <span className="font-semibold">{post.author.postsCount}</span>
                </div>
              </div>
              <Link
                href={`/profile/${post.author.name.toLowerCase().replace(/\s+/g, "-")}`}
                className="mt-3 flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
              >
                View Profile <ExternalLink size={12} />
              </Link>
            </div>

            {/* Related Posts */}
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <h3 className="text-sm font-bold text-slate-900 mb-3">Related Posts</h3>
              <div className="space-y-3">
                {RELATED_POSTS.map(rp => (
                  <Link
                    key={rp.id}
                    href={`/forum/post/${rp.id}`}
                    className="block group"
                  >
                    <div className="text-sm font-medium text-slate-900 group-hover:text-emerald-600 transition-colors line-clamp-2">
                      {rp.title}
                    </div>
                    <div className="mt-1 flex items-center gap-2 text-xs text-slate-500">
                      <ArrowUp size={12} />
                      {rp.upvotes} upvotes
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
              <h3 className="text-sm font-bold text-emerald-900 mb-3 flex items-center gap-2">
                <Trophy size={16} />
                Post Stats
              </h3>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-emerald-800">
                  <span>Views</span>
                  <span className="font-bold">{post.views}</span>
                </div>
                <div className="flex justify-between text-emerald-800">
                  <span>Upvotes</span>
                  <span className="font-bold">{post.upvotes}</span>
                </div>
                <div className="flex justify-between text-emerald-800">
                  <span>Comments</span>
                  <span className="font-bold">{post.replies}</span>
                </div>
                <div className="flex justify-between text-emerald-800">
                  <span>Status</span>
                  <span className="font-bold">{post.isAnswered ? "✓ Answered" : "Open"}</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}