import type { Server as SocketServer } from "socket.io";

export function setupSocketHandlers(io: SocketServer): void {
  io.on("connection", (socket) => {
    socket.on("disconnect", () => {
      console.log(`Client disconnected: ${socket.id}`);
    });
  });
}
