"use client";

import { useState, useEffect, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowUp, MessageSquare, Eye, Flag, CheckCircle2, Clock,
  Trophy, Send, Loader2, ExternalLink, Copy, Check } from "lucide-react";
import { useSocket } from "@/hooks/use-socket";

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

export default function PostPage() {
  const params = useParams();
  const router = useRouter();
  const postId = params.id as string;

  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [upvotedPost, setUpvotedPost] = useState(false);
  const [upvotedComments, setUpvotedComments] = useState<Set<string>>(new Set());
  const [commentSort, setCommentSort] = useState<"newest" | "oldest" | "top">("top");
  const [newComment, setNewComment] = useState("");
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyContent, setReplyContent] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  // --- Real-time Socket Features ---
  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [isTyping, setIsTyping] = useState(false);
  const [typingUsers, setTypingUsers] = useState<string[]>([]);
  const { on, joinRoom, leaveRoom, isConnected, emit } = useSocket();

  // 1. Join the post room when component mounts
  useEffect(() => {
    if (isConnected && postId) {
      joinRoom(`post:${postId}`);
    }
    return () => {
      if (postId) {
        leaveRoom(`post:${postId}`);
      }
    };
  }, [isConnected, postId, joinRoom, leaveRoom]);

  // 2. Listen for new comments broadcasted by the server
  useEffect(() => {
    if (!isConnected || !post) return;

    const unsubscribe = on("comment:new", (newComment: Comment) => {
      setPost(prev => {
        if (!prev) return prev;
        return {
          ...prev,
          comments: [...prev.comments, newComment],
          replies: prev.replies + 1,
        };
      });
    });

    return unsubscribe;
  }, [isConnected, on, post]);

  // 3. Listen for typing indicators
  useEffect(() => {
    if (!isConnected) return;

    const unsubStart = on("typing:start", ({ userId }: { userId: string }) => {
      setTypingUsers(prev => prev.includes(userId) ? prev : [...prev, userId]);
    });

    const unsubStop = on("typing:stop", ({ userId }: { userId: string }) => {
      setTypingUsers(prev => prev.filter(id => id !== userId));
    });

    return () => {
      unsubStart();
      unsubStop();
    };
  }, [isConnected, on]);

  // 4. Fetch initial post data
  useEffect(() => {
    if (postId) {
      setLoading(true);
      fetch(`/api/forum/posts/${postId}`)
        .then(res => {
          if (!res.ok) throw new Error("Failed to fetch post");
          return res.json();
        })
        .then(data => {
          setPost(data);
          setLoading(false);
        })
        .catch(err => {
          console.error("Failed to load post:", err);
          setLoading(false);
        });
    }
  }, [postId]);

  function handleCommentChange(e: React.ChangeEvent<HTMLTextAreaElement>) {
    setNewComment(e.target.value);
    
    if (!isTyping && e.target.value.length > 0) {
      setIsTyping(true);
      emit("typing:start", `post:${postId}`);
    }
    
    // Clear typing indicator after 3 seconds of inactivity
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }
    typingTimeoutRef.current = setTimeout(() => {
      if (isTyping) {
        setIsTyping(false);
        emit("typing:stop", `post:${postId}`);
      }
    }, 3000);
  }

  async function handleSubmitComment(e: React.FormEvent) {
    e.preventDefault();
    if (!newComment.trim()) return;

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/forum/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ postId, content: newComment }),
      });

      if (!res.ok) throw new Error("Failed to post comment");
      
      // Note: The UI will update automatically via the "comment:new" socket event
      // triggered by the server after successful creation.
      setNewComment("");
      setIsTyping(false);
      emit("typing:stop", `post:${postId}`);
    } catch (err) {
      console.error("Error posting comment:", err);
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleSubmitReply(commentId: string, e: React.FormEvent) {
    e.preventDefault();
    if (!replyContent.trim()) return;

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/forum/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ postId, content: replyContent, parentId: commentId }),
      });

      if (!res.ok) throw new Error("Failed to post reply");
      
      setReplyContent("");
      setReplyingTo(null);
    } catch (err) {
      console.error("Error posting reply:", err);
    } finally {
      setIsSubmitting(false);
    }
  }

  async function toggleUpvotePost() {
    const res = await fetch(`/api/forum/posts/${postId}/upvote`, { method: "POST" });
    const data = await res.json();
    setPost(prev => prev ? { ...prev, upvotes: data.upvotes } : prev);
    setUpvotedPost(!upvotedPost);
  }

  async function toggleUpvoteComment(commentId: string) {
    const res = await fetch(`/api/forum/comments/${commentId}/upvote`, { method: "POST" });
    const data = await res.json();
    
    setUpvotedComments(prev => {
      const newSet = new Set(prev);
      if (newSet.has(commentId)) {
        newSet.delete(commentId);
      } else {
        newSet.add(commentId);
      }
      return newSet;
    });

    // Update local state optimistically
    setPost(prev => {
      if (!prev) return prev;
      const updateComments = (comments: Comment[]): Comment[] => {
        return comments.map(c => {
          if (c.id === commentId) return { ...c, upvotes: data.upvotes };
          if (c.replies) return { ...c, replies: updateComments(c.replies) };
          return c;
        });
      };
      return { ...prev, comments: updateComments(prev.comments) };
    });
  }

  function copyLink() {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <Loader2 size={32} className="animate-spin text-emerald-600" />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-900">Post not found</h1>
          <Link href="/community" className="mt-4 inline-block text-emerald-600 hover:underline">
            Back to forum
          </Link>
        </div>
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
                  <span className="rounded bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-700">
                    {post.category}
                  </span>
                </div>

                <h1 className="text-2xl font-bold text-slate-900 md:text-3xl mb-4">
                  {post.title}
                </h1>

                {/* Author Info */}
                <div className="flex items-center gap-3 pb-4 border-b border-slate-200">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-linear-to-br from-emerald-500 to-emerald-700 text-sm font-bold text-white">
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
                      <span>{new Date(post.createdAt).toLocaleDateString()}</span>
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
                {post.comments.map(comment => {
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
                              <span className="text-xs text-slate-500">{new Date(comment.createdAt).toLocaleDateString()}</span>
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
                                      <span className="text-[10px] text-slate-500">{new Date(reply.createdAt).toLocaleDateString()}</span>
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
                
                {/* Typing Indicator */}
                {typingUsers.length > 0 && (
                  <div className="mb-3 flex items-center gap-2 text-xs text-slate-500">
                    <div className="flex gap-0.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: "0ms" }} />
                      <span className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: "150ms" }} />
                      <span className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: "300ms" }} />
                    </div>
                    {typingUsers.length} {typingUsers.length === 1 ? "person is" : "people are"} typing...
                  </div>
                )}

                <textarea
                  value={newComment}
                  onChange={handleCommentChange}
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
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-linear-to-br from-emerald-500 to-emerald-700 text-lg font-bold text-white">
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
                  <span className="font-semibold">{new Date(post.author.joinedAt).toLocaleDateString()}</span>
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