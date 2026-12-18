import { Server as HTTPServer } from "http";
import { Server as SocketServer } from "socket.io";
import { createAdapter } from "@socket.io/redis-adapter";
import { createClient } from "redis";
import { jwtVerify } from "jose";

let io: SocketServer | null = null;

export function getSocketServer(httpServer: HTTPServer): SocketServer {
  if (io) return io;

  io = new SocketServer(httpServer, {
    cors: {
      origin: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
      credentials: true,
    },
    transports: ["websocket", "polling"],
  });

  // Redis adapter for scaling across multiple instances
  if (process.env.REDIS_URL) {
    const pubClient = createClient({ url: process.env.REDIS_URL });
    const subClient = pubClient.duplicate();
    
    Promise.all([pubClient.connect(), subClient.connect()]).then(() => {
      io!.adapter(createAdapter(pubClient, subClient));
      console.log("✅ Socket.IO connected to Redis adapter");
    }).catch(err => {
      console.error("❌ Redis adapter connection failed:", err);
    });
  }

  // Authentication middleware
  io.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth.token;
      if (!token) {
        return next(new Error("Authentication required"));
      }

      const secret = new TextEncoder().encode(process.env.AUTH_SECRET!);
      const { payload } = await jwtVerify(token, secret);
      
      if (typeof payload.sub !== "string") {
        return next(new Error("Invalid token"));
      }

      socket.data.userId = payload.sub;
      next();
    } catch (err) {
      next(new Error("Authentication failed"));
    }
  });

  // Connection handling
  io.on("connection", (socket) => {
    const userId = socket.data.userId;
    console.log(`✅ User connected: ${userId}`);

    // Join user's personal room for notifications
    socket.join(`user:${userId}`);

    // Track active users
    socket.broadcast.emit("user:online", { userId });

    // Handle disconnection
    socket.on("disconnect", () => {
      console.log(`❌ User disconnected: ${userId}`);
      socket.broadcast.emit("user:offline", { userId });
    });

    // Join specific rooms (forum posts, courses, etc.)
    socket.on("room:join", (roomId: string) => {
      socket.join(roomId);
      console.log(`User ${userId} joined room: ${roomId}`);
    });

    socket.on("room:leave", (roomId: string) => {
      socket.leave(roomId);
      console.log(`User ${userId} left room: ${roomId}`);
    });

    // Handle typing indicators
    socket.on("typing:start", (roomId: string) => {
      socket.to(roomId).emit("typing:start", { userId });
    });

    socket.on("typing:stop", (roomId: string) => {
      socket.to(roomId).emit("typing:stop", { userId });
    });
  });

  return io;
}

// Helper functions to emit events from anywhere in the app
export function emitToUser(userId: string, event: string, data: any) {
  if (!io) return;
  io.to(`user:${userId}`).emit(event, data);
}

export function emitToRoom(roomId: string, event: string, data: any) {
  if (!io) return;
  io.to(roomId).emit(event, data);
}

export function emitToAll(event: string, data: any) {
  if (!io) return;
  io.emit(event, data);
}