"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  ArrowLeft, Search, Clock, BookOpen, Tag, TrendingUp, Mail,
  ArrowRight, Calendar, User, Eye, Heart, MessageSquare,
  ChevronRight, Filter, Loader2, Sparkles, Code2, Zap,
  Trophy, Lightbulb, Newspaper, GraduationCap,
} from "lucide-react";

type Article = {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: {
    name: string;
    avatar: string;
    role: string;
  };
  category: string;
  tags: string[];
  readTime: number;
  views: number;
  likes: number;
  comments: number;
  publishedAt: string;
  isFeatured?: boolean;
  isPremium?: boolean;
  thumbnail?: string;
};

const CATEGORIES = [
  { id: "all", name: "All Posts", icon: <Newspaper size={16} />, count: 48 },
  { id: "tutorials", name: "Tutorials", icon: <BookOpen size={16} />, count: 24 },
  { id: "tips", name: "Tips & Tricks", icon: <Lightbulb size={16} />, count: 12 },
  { id: "advanced", name: "Advanced Topics", icon: <Zap size={16} />, count: 8 },
  { id: "projects", name: "Project Guides", icon: <Trophy size={16} />, count: 6 },
  { id: "news", name: "Platform News", icon: <Sparkles size={16} />, count: 4 },
];

const MOCK_ARTICLES: Article[] = [
  {
    id: "mastering-asyncio",
    title: "Mastering Asyncio: A Complete Guide to Asynchronous Python",
    excerpt: "Dive deep into Python's asyncio library. Learn how to write concurrent code that's both efficient and readable, with real-world examples and best practices.",
    content: "",
    author: { name: "Dr. Sarah Chen", avatar: "S", role: "Senior Python Engineer" },
    category: "advanced",
    tags: ["asyncio", "concurrency", "performance"],
    readTime: 15,
    views: 12450,
    likes: 342,
    comments: 67,
    publishedAt: "2026-12-08",
    isFeatured: true,
    isPremium: false,
  },
  {
    id: "python-decorators",
    title: "Python Decorators Demystified: From Basics to Advanced Patterns",
    excerpt: "Unlock the power of decorators in Python. This comprehensive guide covers everything from simple function decorators to class-based decorators with arguments.",
    content: "",
    author: { name: "Marcus Johnson", avatar: "M", role: "Python Instructor" },
    category: "tutorials",
    tags: ["decorators", "metaprogramming", "intermediate"],
    readTime: 12,
    views: 8920,
    likes: 234,
    comments: 45,
    publishedAt: "2026-12-05",
  },
  {
    id: "web-scraping-beautifulsoup",
    title: "Web Scraping with BeautifulSoup: Build Your First Scraper",
    excerpt: "Learn how to extract data from websites using Python and BeautifulSoup. We'll build a real-world scraper that collects job listings from multiple sources.",
    content: "",
    author: { name: "Emma Watson", avatar: "E", role: "Data Engineer" },
    category: "projects",
    tags: ["web-scraping", "beautifulsoup", "automation"],
    readTime: 18,
    views: 15670,
    likes: 456,
    comments: 89,
    publishedAt: "2026-12-03",
    isPremium: true,
  },
  {
    id: "type-hinting-best-practices",
    title: "Type Hinting in Python: Best Practices for Production Code",
    excerpt: "Learn how to use Python's type system effectively. This guide covers typing module features, Protocol classes, and how to integrate mypy into your workflow.",
    content: "",
    author: { name: "Alex Rivera", avatar: "A", role: "Staff Engineer" },
    category: "advanced",
    tags: ["type-hinting", "mypy", "best-practices"],
    readTime: 10,
    views: 6780,
    likes: 189,
    comments: 34,
    publishedAt: "2026-11-30",
  },
  {
    id: "10-python-one-liners",
    title: "10 Python One-Liners That Will Make You a Better Developer",
    excerpt: "Discover elegant, Pythonic one-liners that can simplify your code and make it more readable. From list comprehensions to the walrus operator.",
    content: "",
    author: { name: "Lisa Park", avatar: "L", role: "Python Evangelist" },
    category: "tips",
    tags: ["one-liners", "pythonic", "best-practices"],
    readTime: 6,
    views: 23450,
    likes: 678,
    comments: 123,
    publishedAt: "2026-11-28",
  },
  {
    id: "build-rest-api-fastapi",
    title: "Build a REST API with FastAPI: A Step-by-Step Tutorial",
    excerpt: "Create a modern, high-performance REST API using FastAPI. We'll cover routing, validation, authentication, and deployment to production.",
    content: "",
    author: { name: "David Kim", avatar: "D", role: "Backend Developer" },
    category: "tutorials",
    tags: ["fastapi", "rest-api", "web-development"],
    readTime: 20,
    views: 18920,
    likes: 523,
    comments: 98,
    publishedAt: "2026-11-25",
    isPremium: true,
  },
  {
    id: "python-memory-management",
    title: "Understanding Python's Memory Management: Garbage Collection Deep Dive",
    excerpt: "Explore how Python manages memory under the hood. Learn about reference counting, generational garbage collection, and how to optimize memory usage.",
    content: "",
    author: { name: "Dr. Sarah Chen", avatar: "S", role: "Senior Python Engineer" },
    category: "advanced",
    tags: ["memory", "garbage-collection", "performance"],
    readTime: 14,
    views: 5430,
    likes: 156,
    comments: 28,
    publishedAt: "2026-11-22",
  },
  {
    id: "platform-update-december",
    title: "December Platform Update: New Features & Improvements",
    excerpt: "We've been busy! Check out the latest features we've added to PyLearn, including collaborative coding, new assessment types, and performance improvements.",
    content: "",
    author: { name: "PyLearn Team", avatar: "P", role: "Platform Team" },
    category: "news",
    tags: ["update", "features", "announcement"],
    readTime: 5,
    views: 3450,
    likes: 89,
    comments: 12,
    publishedAt: "2026-11-20",
  },
  {
    id: "data-analysis-pandas",
    title: "Data Analysis with Pandas: From Zero to Hero",
    excerpt: "Master data analysis with Pandas. This tutorial covers DataFrames, filtering, grouping, and visualization with real-world datasets.",
    content: "",
    author: { name: "James Wilson", avatar: "J", role: "Data Scientist" },
    category: "tutorials",
    tags: ["pandas", "data-analysis", "data-science"],
    readTime: 22,
    views: 21340,
    likes: 567,
    comments: 134,
    publishedAt: "2026-11-18",
  },
];

const POPULAR_TAGS = [
  { tag: "asyncio", count: 23 },
  { tag: "decorators", count: 19 },
  { tag: "web-scraping", count: 16 },
  { tag: "fastapi", count: 14 },
  { tag: "pandas", count: 12 },
  { tag: "type-hinting", count: 11 },
  { tag: "best-practices", count: 9 },
  { tag: "performance", count: 8 },
];

function formatNumber(num: number): string {
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + "k";
  }
  return num.toString();
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
  
  if (diffDays === 0) return "Today";
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"newest" | "popular" | "trending">("newest");
  const [visibleCount, setVisibleCount] = useState(6);
  const [isLoading, setIsLoading] = useState(false);

  const filteredArticles = useMemo(() => {
    let articles = MOCK_ARTICLES;

    // Filter by category
    if (selectedCategory !== "all") {
      articles = articles.filter(a => a.category === selectedCategory);
    }

    // Filter by search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      articles = articles.filter(a =>
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.tags.some(t => t.toLowerCase().includes(q)) ||
        a.author.name.toLowerCase().includes(q)
      );
    }

    // Sort
    if (sortBy === "popular") {
      articles = [...articles].sort((a, b) => b.views - a.views);
    } else if (sortBy === "trending") {
      articles = [...articles].sort((a, b) => b.likes - a.likes);
    } else {
      articles = [...articles].sort((a, b) => 
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
      );
    }

    return articles;
  }, [selectedCategory, searchQuery, sortBy]);

  const featuredArticle = filteredArticles.find(a => a.isFeatured) || filteredArticles[0];
  const regularArticles = filteredArticles.filter(a => a.id !== featuredArticle?.id);
  const visibleArticles = regularArticles.slice(0, visibleCount);

  async function loadMore() {
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));
    setVisibleCount(prev => prev + 6);
    setIsLoading(false);
  }

  return (
    <div className="min-h-screen bg-slate-50">
      
      {/* ================= HERO SECTION ================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-900 pt-20 pb-16 md:pt-24 md:pb-20">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[400px] bg-violet-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative mx-auto max-w-7xl px-5">
          <Link href="/" className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 hover:text-white transition-colors">
            <ArrowLeft size={14} className="rotate-180" /> Back to Home
          </Link>
          
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300 mb-4">
              <BookOpen size={14} />
              <span>Blog & Tutorials</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-white mb-4">
              Learn Python Through <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
                Expert-Written Content
              </span>
            </h1>
            <p className="text-lg text-slate-300 leading-relaxed max-w-2xl">
              In-depth tutorials, practical tips, and advanced guides from experienced Python developers. Level up your skills with content crafted by the PyLearn team.
            </p>
          </div>

          {/* Search Bar */}
          <div className="mt-8 max-w-2xl">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
              <input
                type="text"
                placeholder="Search articles, tutorials, or topics..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full rounded-xl border border-slate-700 bg-slate-800/50 pl-12 pr-4 py-4 text-white placeholder-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 backdrop-blur-sm"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ================= MAIN CONTENT ================= */}
      <div className="mx-auto max-w-7xl px-5 py-12">
        
        {/* Category Filters & Sort */}
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map(cat => (
              <button
                key={cat.id}
                onClick={() => {
                  setSelectedCategory(cat.id);
                  setVisibleCount(6);
                }}
                className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                  selectedCategory === cat.id
                    ? "bg-emerald-600 text-white shadow-md shadow-emerald-200"
                    : "bg-white text-slate-700 border border-slate-200 hover:border-emerald-300 hover:text-emerald-700"
                }`}
              >
                {cat.icon}
                {cat.name}
                <span className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                  selectedCategory === cat.id ? "bg-white/20 text-white" : "bg-slate-100 text-slate-500"
                }`}>
                  {cat.count}
                </span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <Filter size={16} className="text-slate-400" />
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value as any)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 outline-none focus:border-emerald-500 cursor-pointer"
            >
              <option value="newest">Newest First</option>
              <option value="popular">Most Popular</option>
              <option value="trending">Trending</option>
            </select>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
          
          {/* ================= LEFT COLUMN ================= */}
          <div className="space-y-8">
            
            {/* Featured Article */}
            {featuredArticle && (
              <Link
                href={`/blog/${featuredArticle.id}`}
                className="group block rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-lg transition-all"
              >
                <div className="grid md:grid-cols-2 gap-0">
                  <div className="relative aspect-video md:aspect-auto bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center overflow-hidden">
                    <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRoLTJ2LTRoMnYyaDR2MmgtdnptMC0xMGgydjJoLTR2LTJoMnptLTEwIDEwaDJ2LTRoMnYyaDR2MmgtdnptMC0xMGgydjJoLTR2LTJoMnoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-20" />
                    <Code2 size={80} className="text-white/80 relative z-10" />
                    {featuredArticle.isPremium && (
                      <div className="absolute top-4 right-4 rounded-full bg-amber-500 px-3 py-1 text-xs font-bold text-white shadow-lg flex items-center gap-1">
                        <Sparkles size={12} /> Premium
                      </div>
                    )}
                  </div>
                  <div className="p-6 md:p-8 flex flex-col">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                        Featured
                      </span>
                      <span className="text-xs text-slate-500 flex items-center gap-1">
                        <Calendar size={12} />
                        {formatDate(featuredArticle.publishedAt)}
                      </span>
                    </div>
                    <h2 className="text-2xl font-bold text-slate-900 group-hover:text-emerald-600 transition-colors mb-3 line-clamp-2">
                      {featuredArticle.title}
                    </h2>
                    <p className="text-slate-600 mb-4 line-clamp-3 flex-1">
                      {featuredArticle.excerpt}
                    </p>
                    <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                      <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-emerald-700 text-xs font-bold text-white">
                          {featuredArticle.author.avatar}
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-slate-900">{featuredArticle.author.name}</div>
                          <div className="text-[10px] text-slate-500">{featuredArticle.author.role}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-slate-500">
                        <span className="flex items-center gap-1">
                          <Clock size={12} /> {featuredArticle.readTime} min
                        </span>
                        <span className="flex items-center gap-1">
                          <Eye size={12} /> {formatNumber(featuredArticle.views)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            )}

            {/* Articles Grid */}
            {visibleArticles.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
                <Search size={32} className="mx-auto text-slate-300 mb-3" />
                <p className="text-slate-500">No articles found. Try a different search or category.</p>
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2">
                {visibleArticles.map(article => (
                  <Link
                    key={article.id}
                    href={`/blog/${article.id}`}
                    className="group rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-md transition-all"
                  >
                    <div className="aspect-video bg-gradient-to-br from-slate-100 to-slate-200 relative overflow-hidden">
                      <div className="absolute inset-0 flex items-center justify-center">
                        {article.category === "advanced" && <Zap size={48} className="text-violet-400" />}
                        {article.category === "tutorials" && <BookOpen size={48} className="text-blue-400" />}
                        {article.category === "tips" && <Lightbulb size={48} className="text-amber-400" />}
                        {article.category === "projects" && <Trophy size={48} className="text-emerald-400" />}
                        {article.category === "news" && <Sparkles size={48} className="text-rose-400" />}
                      </div>
                      {article.isPremium && (
                        <div className="absolute top-3 right-3 rounded-full bg-amber-500 px-2.5 py-0.5 text-[10px] font-bold text-white shadow flex items-center gap-1">
                          <Sparkles size={10} /> Premium
                        </div>
                      )}
                    </div>
                    <div className="p-5">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                          {CATEGORIES.find(c => c.id === article.category)?.name}
                        </span>
                        <span className="text-[10px] text-slate-400">·</span>
                        <span className="text-[10px] text-slate-500 flex items-center gap-1">
                          <Clock size={10} /> {article.readTime} min read
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-600 transition-colors mb-2 line-clamp-2">
                        {article.title}
                      </h3>
                      <p className="text-sm text-slate-600 line-clamp-2 mb-4">
                        {article.excerpt}
                      </p>
                      <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                        <div className="flex items-center gap-2">
                          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-200 text-[10px] font-bold text-slate-700">
                            {article.author.avatar}
                          </div>
                          <span className="text-xs font-medium text-slate-700">{article.author.name}</span>
                        </div>
                        <div className="flex items-center gap-2 text-[10px] text-slate-500">
                          <span className="flex items-center gap-0.5">
                            <Heart size={10} /> {article.likes}
                          </span>
                          <span className="flex items-center gap-0.5">
                            <MessageSquare size={10} /> {article.comments}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}

            {/* Load More */}
            {visibleCount < regularArticles.length && (
              <div className="flex justify-center pt-4">
                <button
                  onClick={loadMore}
                  disabled={isLoading}
                  className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50 hover:border-emerald-300 hover:text-emerald-700 transition-all disabled:opacity-50"
                >
                  {isLoading ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Loading...
                    </>
                  ) : (
                    <>
                      Load More Articles
                      <ChevronRight size={16} />
                    </>
                  )}
                </button>
              </div>
            )}
          </div>

          {/* ================= RIGHT SIDEBAR ================= */}
          <aside className="space-y-6">
            
            {/* Newsletter Signup */}
            <div className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-white p-6">
              <div className="flex items-center gap-2 mb-3">
                <Mail size={20} className="text-emerald-600" />
                <h3 className="font-bold text-slate-900">Weekly Python Tips</h3>
              </div>
              <p className="text-sm text-slate-600 mb-4">
                Get the latest tutorials, tips, and platform updates delivered to your inbox every week.
              </p>
              <input
                type="email"
                placeholder="your@email.com"
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 mb-3"
              />
              <button className="w-full flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-emerald-700 transition-colors">
                Subscribe <ArrowRight size={14} />
              </button>
              <p className="mt-2 text-[10px] text-slate-500 text-center">
                Join 10,000+ developers. Unsubscribe anytime.
              </p>
            </div>

            {/* Popular Articles */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 mb-4">
                <TrendingUp size={16} className="text-emerald-600" />
                Most Popular
              </h3>
              <div className="space-y-3">
                {[...MOCK_ARTICLES]
                  .sort((a, b) => b.views - a.views)
                  .slice(0, 5)
                  .map((article, i) => (
                    <Link
                      key={article.id}
                      href={`/blog/${article.id}`}
                      className="group flex items-start gap-3"
                    >
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-xs font-bold text-slate-500 group-hover:bg-emerald-100 group-hover:text-emerald-700 transition-colors">
                        {i + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-semibold text-slate-900 group-hover:text-emerald-600 transition-colors line-clamp-2">
                          {article.title}
                        </div>
                        <div className="mt-1 flex items-center gap-2 text-[10px] text-slate-500">
                          <span className="flex items-center gap-0.5">
                            <Eye size={10} /> {formatNumber(article.views)}
                          </span>
                          <span>·</span>
                          <span>{article.readTime} min</span>
                        </div>
                      </div>
                    </Link>
                  ))}
              </div>
            </div>

            {/* Popular Tags */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 mb-4">
                <Tag size={16} className="text-emerald-600" />
                Popular Tags
              </h3>
              <div className="flex flex-wrap gap-2">
                {POPULAR_TAGS.map(item => (
                  <button
                    key={item.tag}
                    onClick={() => setSearchQuery(item.tag)}
                    className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700 transition-colors"
                  >
                    #{item.tag}
                    <span className="ml-1 text-[10px] text-slate-400">{item.count}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Author Spotlight */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 mb-4">
                <GraduationCap size={16} className="text-emerald-600" />
                Featured Author
              </h3>
              <div className="text-center">
                <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-emerald-700 text-xl font-bold text-white shadow-lg">
                  S
                </div>
                <h4 className="font-bold text-slate-900">Dr. Sarah Chen</h4>
                <p className="text-xs text-slate-500 mb-3">Senior Python Engineer</p>
                <p className="text-sm text-slate-600 mb-4">
                  Specializes in asynchronous programming, performance optimization, and system architecture.
                </p>
                <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-100">
                  <div>
                    <div className="text-lg font-bold text-slate-900">24</div>
                    <div className="text-[10px] text-slate-500">Articles</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-slate-900">12k</div>
                    <div className="text-[10px] text-slate-500">Readers</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-slate-900">4.9</div>
                    <div className="text-[10px] text-slate-500">Rating</div>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}