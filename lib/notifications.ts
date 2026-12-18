import { emitToUser } from "./socket-server";
import { prisma } from "./prisma";

export async function createNotification(
  userId: string,
  type: "reply" | "upvote" | "mention" | "achievement" | "system",
  title: string,
  message: string,
  link?: string,
  data?: any
) {
  // Save to database
  const notification = await prisma.notification.create({
    data: {
      userId,
      type,
      title,
      message,
      link,
      data: data ? JSON.stringify(data) : null,
    },
  });

  // Emit real-time event
  emitToUser(userId, "notification:new", {
    id: notification.id,
    type,
    title,
    message,
    link,
    createdAt: notification.createdAt.toISOString(),
    read: false,
    data,
  });

  return notification;
}

// Usage examples:
export async function notifyReply(postAuthorId: string, replierName: string, postTitle: string, postId: string) {
  return createNotification(
    postAuthorId,
    "reply",
    `${replierName} replied to your post`,
    `"${postTitle}"`,
    `/forum/post/${postId}`
  );
}

export async function notifyUpvote(postAuthorId: string, upvoterName: string, postTitle: string, postId: string) {
  return createNotification(
    postAuthorId,
    "upvote",
    `${upvoterName} upvoted your post`,
    `"${postTitle}"`,
    `/forum/post/${postId}`
  );
}

export async function notifyAchievement(userId: string, achievementName: string) {
  return createNotification(
    userId,
    "achievement",
    "Achievement Unlocked!",
    `You earned the "${achievementName}" badge`,
    "/dashboard"
  );
}