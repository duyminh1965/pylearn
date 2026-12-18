// Add to the existing PostPage component

import { useSocket } from "@/hooks/use-socket";
import { useEffect } from "react";

const { on, joinRoom, leaveRoom, isConnected } = useSocket();

// Join the post room when component mounts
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

// Listen for new comments
useEffect(() => {
  if (!isConnected) return;

  const unsubscribe = on("comment:new", (newComment: Comment) => {
    setPost(prev => ({
      ...prev,
      comments: [...prev.comments, newComment],
      replies: prev.replies + 1,
    }));
  });

  return unsubscribe;
}, [isConnected, on]);

// Emit typing indicator
const [isTyping, setIsTyping] = useState(false);

function handleCommentChange(e: React.ChangeEvent<HTMLTextAreaElement>) {
  setNewComment(e.target.value);
  
  if (!isTyping && e.target.value.length > 0) {
    setIsTyping(true);
    emit("typing:start", `post:${postId}`);
  }
  
  // Clear typing indicator after 3 seconds of inactivity
  clearTimeout(typingTimeoutRef.current);
  typingTimeoutRef.current = setTimeout(() => {
    if (isTyping) {
      setIsTyping(false);
      emit("typing:stop", `post:${postId}`);
    }
  }, 3000);
}

// Show typing indicators
const [typingUsers, setTypingUsers] = useState<string[]>([]);

useEffect(() => {
  if (!isConnected) return;

  const unsubStart = on("typing:start", ({ userId }) => {
    setTypingUsers(prev => prev.includes(userId) ? prev : [...prev, userId]);
  });

  const unsubStop = on("typing:stop", ({ userId }) => {
    setTypingUsers(prev => prev.filter(id => id !== userId));
  });

  return () => {
    unsubStart();
    unsubStop();
  };
}, [isConnected, on]);

// In the JSX, add typing indicator before the comment form:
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