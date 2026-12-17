import { Presence } from "./presence.js";
import { Server } from "socket.io";
import http from "http";
import express from "express";
import { socketAuthMiddleware } from "../middleware/socket.auth.middleware.js";
import { corsOriginHandler } from "./cors.js";

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: corsOriginHandler,
    credentials: true,
  },
});

// apply authentication middleware to all socket connections
io.use(socketAuthMiddleware);

const presence = new Presence();
export const getReceiverSocketIds = (userId) => presence.sockets(userId);

io.on("connection", (socket) => {
  presence.connect(socket.userId, socket.id);
  io.emit("getOnlineUsers", presence.users());
  socket.on("disconnect", () => {
    presence.disconnect(socket.userId, socket.id);
    io.emit("getOnlineUsers", presence.users());
  });
});

export { io, app, server };
