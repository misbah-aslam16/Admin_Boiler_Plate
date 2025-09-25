const { createServer } = require("http");
const { Server } = require("socket.io");

const httpServer = createServer();
const io = new Server(httpServer, {
  cors: { origin: "*" }
});

io.on("connection", (socket) => {
  console.log("🔗 Client connected:", socket.id);

  socket.on("message", (msg) => {
    console.log("📩 Received:", msg);
    io.emit("message", msg);
  });

  socket.on("disconnect", () => {
    console.log("❌ Client disconnected:", socket.id);
  });
});

httpServer.listen(5000, () => {
  console.log("✅ WebSocket server running on http://localhost:5000");
});
