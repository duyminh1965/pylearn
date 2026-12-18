"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  MessageSquare, TrendingUp, Clock, HelpCircle, Lightbulb, Award,
  Search, Filter, ArrowUp, ArrowDown, ChevronRight, Users, Flame,
  BookOpen, Code2, Trophy, Target, Zap, Menu, X, Plus, Eye,
  CheckCircle2, AlertCircle, Hash,
} from "lucide-react";

type Post = {
  id: string;
  title: string;
  excerpt: string;
  author: {
    name: string;
    avatar: string;
    level: number;
    badge?: string;
  };
  category: string;
  tags: string[];
  upvotes: number;
  replies: number;
  views: number;
  createdAt: string;
  isAnswered?: boolean;
  isPinned?: boolean;
};

type Category = {
  id: string;
  name: string;
  icon: React.ReactNode;
  color: string;
  count: number;
};

const CATEGORIES: Category[] = [
  { id: "all", name: "All Posts", icon: <MessageSquare size={16} />, color: "slate", count: 247 },
  { id: "general", name: "General Discussion", icon: <Users size={16} />, color: "blue", count: 89 },
  { id: "help", name: "Help & Questions", icon: <HelpCircle size={16} />, color: "amber", count: 124 },
  { id: "projects", name: "Project Showcase", icon: <Trophy size={16} />, color: "violet", count: 34 },
  { id: "tips", name: "Tips & Tricks", icon: <Lightbulb size={16} />, color: "emerald", count: 56 },
  { id: "feedback", name: "Feedback & Suggestions", icon: <Target size={16} />, color: "rose", count: 21 },
];

const MOCK_POSTS: Post[] = [
  {
    id: "1",
    title: "How do I handle async/await errors properly in Python?",
    excerpt: "I'm working on a project using asyncio and I'm not sure how to properly catch and handle exceptions in async functions. Should I use try/except inside the async function or at the await call site?",
    author: { name: "Sarah Chen", avatar: "S", level: 12, badge: "Pythonista" },
    category: "help",
    tags: ["asyncio", "error-handling", "advanced"],
    upvotes: 47,
    replies: 12,
    views: 892,
    createdAt: "2 hours ago",
    isAnswered: true,
    isPinned: true,
  },
  {
    id: "2",
    title: "Built a web scraper that tracks Python job postings",
    excerpt: "Just finished my first major project using BeautifulSoup and requests. It scrapes 5 major job boards and sends me daily email summaries. Would love feedback on the code!",
    author: { name: "Marcus Johnson", avatar: "M", level: 8 },
    category: "projects",
    tags: ["web-scraping", "beautifulsoup", "automation"],
    upvotes: 156,
    replies: 34,
    views: 2341,
    createdAt: "5 hours ago",
  },
  {
    id: "3",
    title: "Understanding the GIL - why is my multithreaded code slower?",
    excerpt: "I've been reading about the Global Interpreter Lock but I'm confused about when to use threading vs multiprocessing. My CPU-bound task actually got slower when I added threads. Can someone explain?",
    author: { name: "Alex Rivera", avatar: "A", level: 15, badge: "Architect" },
    category: "help",
    tags: ["GIL", "concurrency", "performance"],
    upvotes: 89,
    replies: 23,
    views: 1567,
    createdAt: "1 day ago",
    isAnswered: true,
  },
  {
    id: "4",
    title: "10 Python one-liners that will blow your mind",
    excerpt: "After 5 years of Python development, here are my favorite one-liners that make code more elegant and Pythonic. From list comprehensions to walrus operator tricks.",
    author: { name: "Emma Watson", avatar: "E", level: 20, badge: "Master" },
    category: "tips",
    tags: ["one-liners", "pythonic", "best-practices"],
    upvotes: 234,
    replies: 67,
    views: 4521,
    createdAt: "2 days ago",
    isPinned: true,
  },
  {
    id: "5",
    title: "Suggestion: Add dark mode to the code editor",
    excerpt: "The platform is great but I'd love to see a dark mode option for the Monaco editor. It would be easier on the eyes during late-night coding sessions. Anyone else want this?",
    author: { name: "David Kim", avatar: "D", level: 6 },
    category: "feedback",
    tags: ["feature-request", "UI", "dark-mode"],
    upvotes: 78,
    replies: 15,
    views: 923,
    createdAt: "3 days ago",
  },
  {
    id: "6",
    title: "How to implement a custom decorator with arguments?",
    excerpt: "I understand basic decorators but I'm struggling with decorators that take arguments. Can someone walk me through creating a decorator that accepts parameters?",
    author: { name: "Lisa Park", avatar: "L", level: 10 },
    category: "help",
    tags: ["decorators", "metaprogramming", "intermediate"],
    upvotes: 34,
    replies: 8,
    views: 567,
    createdAt: "3 days ago",
    isAnswered: false,
  },
  {
    id: "7",
    title: "Welcome to the PyLearn Community!",
    excerpt: "Introduce yourself, share your learning goals, and connect with fellow Python enthusiasts. Whether you're a beginner or an expert, this is your space to grow together.",
    author: { name: "PyLearn Team", avatar: "P", level: 99, badge: "Staff" },
    category: "general",
    tags: ["welcome", "introductions", "community"],
    upvotes: 456,
    replies: 234,
    views: 8932,
    createdAt: "1 week ago",
    isPinned: true,
  },
  {
    id: "8",
    title: "Completed all 3 tracks - here's what I learned",
    excerpt: "After 6 months of consistent learning, I've finished Beginner, Intermediate, and Advanced tracks. Here's my journey, the challenges I faced, and tips for staying motivated.",
    author: { name: "James Wilson", avatar: "J", level: 25, badge: "Master" },
    category: "general",
    tags: ["journey", "motivation", "milestone"],
    upvotes: 312,
    replies: 89,
    views: 5678,
    createdAt: "4 days ago",
  },
];

const TRENDING_TAGS = [
  { tag: "asyncio", count: 234 },
  { tag: "decorators", count: 189 },
  { tag: "web-scraping", count: 156 },
  { tag: "data-structures", count: 143 },
  { tag: "algorithms", count: 128 },
  { tag: "OOP", count: 112 },
  { tag: "type-hinting", count: 98 },
  { tag: "testing", count: 87 },
];

const ACTIVE_USERS = [
  { name: "Emma Watson", avatar: "E", level: 20, posts: 156 },
  { name: "Alex Rivera", avatar: "A", level: 15, posts: 134 },
  { name: "Sarah Chen", avatar: "S", level: 12, posts: 98 },
  { name: "Marcus Johnson", avatar: "M", level: 8, posts: 67 },
];

export default function CommunityForumPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"newest" | "popular" | "unanswered">("newest");
  const [upvotedPosts, setUpvotedPosts] = useState<Set<string>>(new Set());
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const filteredPosts = useMemo(() => {
    let posts = MOCK_POSTS;

    // Filter by category
    if (selectedCategory !== "all") {
      posts = posts.filter(p => p.category === selectedCategory);
    }

    // Filter by search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      posts = posts.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.tags.some(t => t.toLowerCase().includes(q))
      );
    }

    // Sort
    if (sortBy === "popular") {
      posts = [...posts].sort((a, b) => b.upvotes - a.upvotes);
    } else if (sortBy === "unanswered") {
      posts = posts.filter(p => !p.isAnswered);
    } else {
      // newest - pinned posts first, then by creation time
      posts = [...posts].sort((a, b) => {
        if (a.isPinned && !b.isPinned) return -1;
        if (!a.isPinned && b.isPinned) return 1;
        return 0; // In real app, sort by actual timestamp
      });
    }

    return posts;
  }, [selectedCategory, searchQuery, sortBy]);

  function toggleUpvote(postId: string) {
    setUpvotedPosts(prev => {
      const newSet = new Set(prev);
      if (newSet.has(postId)) {
        newSet.delete(postId);
      } else {
        newSet.add(postId);
      }
      return newSet;
    });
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

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-8">
          <Link href="/" className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-emerald-600 transition-colors">
            <ArrowDown size={14} className="rotate-90" /> Back to Home
          </Link>
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-3xl font-bold text-slate-900 md:text-4xl">Community Forum</h1>
              <p className="mt-2 text-sm text-slate-500">Connect, learn, and grow with fellow Python developers.</p>
            </div>
            <Link
              href="/forum/new"
              className="flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-700 transition-colors shadow-sm"
            >
              <Plus size={16} /> New Post
            </Link>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="mb-6 grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            { icon: <MessageSquare size={18} />, value: "247", label: "Total Posts", color: "emerald" },
            { icon: <Users size={18} />, value: "1,234", label: "Active Members", color: "blue" },
            { icon: <CheckCircle2 size={18} />, value: "89%", label: "Answered", color: "violet" },
            { icon: <Flame size={18} />, value: "56", label: "Online Now", color: "amber" },
          ].map((stat, i) => (
            <div key={i} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className={`mb-2 inline-flex h-9 w-9 items-center justify-center rounded-lg ${
                stat.color === "emerald" ? "bg-emerald-100 text-emerald-700" :
                stat.color === "blue" ? "bg-blue-100 text-blue-700" :
                stat.color === "violet" ? "bg-violet-100 text-violet-700" :
                "bg-amber-100 text-amber-700"
              }`}>
                {stat.icon}
              </div>
              <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
              <div className="text-xs font-medium text-slate-500">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-[280px_1fr_280px]">
          
          {/* Left Sidebar - Categories */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <h3 className="mb-3 px-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                Categories
              </h3>
              <nav className="space-y-1">
                {CATEGORIES.map(category => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                      selectedCategory === category.id
                        ? "bg-emerald-50 text-emerald-700 font-semibold"
                        : "text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    <span className={selectedCategory === category.id ? "text-emerald-600" : "text-slate-400"}>
                      {category.icon}
                    </span>
                    <span className="flex-1 text-left">{category.name}</span>
                    <span className="text-xs text-slate-400">{category.count}</span>
                  </button>
                ))}
              </nav>
            </div>
          </aside>

          {/* Main Content */}
          <div className="min-w-0">
            
            {/* Search & Filters */}
            <div className="mb-4 space-y-3">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  type="text"
                  placeholder="Search posts, tags, or users..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 py-3 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 shadow-sm"
                />
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <button
                  onClick={() => setIsMobileMenuOpen(true)}
                  className="lg:hidden flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700"
                >
                  <Menu size={16} /> Categories
                </button>
                <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-white p-1">
                  {[
                    { id: "newest" as const, label: "Newest", icon: <Clock size={14} /> },
                    { id: "popular" as const, label: "Popular", icon: <TrendingUp size={14} /> },
                    { id: "unanswered" as const, label: "Unanswered", icon: <HelpCircle size={14} /> },
                  ].map(sort => (
                    <button
                      key={sort.id}
                      onClick={() => setSortBy(sort.id)}
                      className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                        sortBy === sort.id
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
            </div>

            {/* Posts List */}
            <div className="space-y-3">
              {filteredPosts.length === 0 ? (
                <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
                  <AlertCircle size={32} className="mx-auto text-slate-300" />
                  <p className="mt-4 text-sm text-slate-500">No posts found. Try a different search or category.</p>
                </div>
              ) : (
                filteredPosts.map(post => {
                  const isUpvoted = upvotedPosts.has(post.id);
                  const category = CATEGORIES.find(c => c.id === post.category);
                  
                  return (
                    <article
                      key={post.id}
                      className={`group rounded-2xl border bg-white p-5 shadow-sm transition-all hover:shadow-md ${
                        post.isPinned ? "border-emerald-300 bg-emerald-50/30" : "border-slate-200"
                      }`}
                    >
                      <div className="flex gap-4">
                        
                        {/* Upvote Column */}
                        <div className="flex flex-col items-center gap-1">
                          <button
                            onClick={() => toggleUpvote(post.id)}
                            className={`rounded-lg p-1.5 transition-colors ${
                              isUpvoted
                                ? "bg-emerald-100 text-emerald-600"
                                : "text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                            }`}
                          >
                            <ArrowUp size={18} />
                          </button>
                          <span className={`text-sm font-bold ${isUpvoted ? "text-emerald-600" : "text-slate-700"}`}>
                            {post.upvotes + (isUpvoted ? 1 : 0)}
                          </span>
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-3 mb-2">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1 flex-wrap">
                                {post.isPinned && (
                                  <span className="inline-flex items-center gap-1 rounded bg-emerald-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                                    <Hash size={10} /> Pinned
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
                              <Link
                                href={`/forum/post/${post.id}`}
                                className="text-lg font-bold text-slate-900 hover:text-emerald-600 transition-colors line-clamp-2"
                              >
                                {post.title}
                              </Link>
                            </div>
                          </div>

                          <p className="text-sm text-slate-600 line-clamp-2 mb-3">
                            {post.excerpt}
                          </p>

                          <div className="flex items-center justify-between flex-wrap gap-3">
                            <div className="flex items-center gap-3">
                              <div className="flex items-center gap-2">
                                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-700">
                                  {post.author.avatar}
                                </div>
                                <div>
                                  <div className="flex items-center gap-1.5">
                                    <span className="text-sm font-semibold text-slate-900">{post.author.name}</span>
                                    {post.author.badge && (
                                      <span className="rounded bg-violet-100 px-1.5 py-0.5 text-[9px] font-bold text-violet-700">
                                        {post.author.badge}
                                      </span>
                                    )}
                                  </div>
                                  <div className="text-xs text-slate-500">Lvl {post.author.level}</div>
                                </div>
                              </div>
                              <span className="text-xs text-slate-400">·</span>
                              <span className="text-xs text-slate-500">{post.createdAt}</span>
                            </div>

                            <div className="flex items-center gap-4 text-xs text-slate-500">
                              <span className="flex items-center gap-1">
                                <MessageSquare size={14} />
                                {post.replies}
                              </span>
                              <span className="flex items-center gap-1">
                                <Eye size={14} />
                                {post.views}
                              </span>
                            </div>
                          </div>

                          {/* Tags */}
                          {post.tags.length > 0 && (
                            <div className="mt-3 flex flex-wrap gap-1.5">
                              {post.tags.map(tag => (
                                <span
                                  key={tag}
                                  className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 hover:bg-slate-200 transition-colors cursor-pointer"
                                >
                                  #{tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })
              )}
            </div>

            {/* Pagination */}
            {filteredPosts.length > 0 && (
              <div className="mt-6 flex items-center justify-center gap-2">
                <button className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                  Previous
                </button>
                <span className="px-3 py-2 text-sm text-slate-500">Page 1 of 12</span>
                <button className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                  Next
                </button>
              </div>
            )}
          </div>

          {/* Right Sidebar */}
          <aside className="hidden lg:block space-y-6">
            
            {/* Trending Tags */}
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-900">
                <TrendingUp size={16} className="text-emerald-600" />
                Trending Tags
              </h3>
              <div className="space-y-2">
                {TRENDING_TAGS.slice(0, 6).map((item, i) => (
                  <div key={item.tag} className="flex items-center justify-between">
                    <span className="text-sm font-medium text-slate-700 hover:text-emerald-600 cursor-pointer">
                      #{item.tag}
                    </span>
                    <span className="text-xs text-slate-400">{item.count} posts</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Active Members */}
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-900">
                <Flame size={16} className="text-amber-600" />
                Most Active
              </h3>
              <div className="space-y-3">
                {ACTIVE_USERS.map((user, i) => (
                  <div key={user.name} className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-linear-to-br from-emerald-500 to-emerald-700 text-sm font-bold text-white">
                      {user.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold text-slate-900 truncate">{user.name}</div>
                      <div className="text-xs text-slate-500">Lvl {user.level} · {user.posts} posts</div>
                    </div>
                    {i === 0 && (
                      <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[9px] font-bold text-amber-700">
                        TOP
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Community Guidelines */}
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
              <h3 className="mb-2 flex items-center gap-2 text-sm font-bold text-emerald-900">
                <CheckCircle2 size={16} />
                Community Guidelines
              </h3>
              <ul className="space-y-1.5 text-xs text-emerald-800">
                <li>• Be respectful and constructive</li>
                <li>• Share knowledge generously</li>
                <li>• No spam or self-promotion</li>
                <li>• Mark helpful answers</li>
              </ul>
              <Link href="/forum/guidelines" className="mt-3 inline-block text-xs font-semibold text-emerald-700 hover:underline">
                Read full guidelines →
              </Link>
            </div>
          </aside>
        </div>
      </div>

      {/* Mobile Categories Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)} />
          <div className="absolute left-0 top-0 h-full w-full max-w-sm bg-white shadow-2xl flex flex-col">
            <div className="flex items-center justify-between border-b border-slate-100 p-4">
              <h2 className="font-bold text-lg">Categories</h2>
              <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 hover:bg-slate-100 rounded-full">
                <X size={20} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              <nav className="space-y-1">
                {CATEGORIES.map(category => (
                  <button
                    key={category.id}
                    onClick={() => {
                      setSelectedCategory(category.id);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                      selectedCategory === category.id
                        ? "bg-emerald-50 text-emerald-700 font-semibold"
                        : "text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    <span className={selectedCategory === category.id ? "text-emerald-600" : "text-slate-400"}>
                      {category.icon}
                    </span>
                    <span className="flex-1 text-left">{category.name}</span>
                    <span className="text-xs text-slate-400">{category.count}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}