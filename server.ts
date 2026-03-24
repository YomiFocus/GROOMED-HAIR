import express from "express";
import { createServer as createViteServer } from "vite";
import { WebSocketServer, WebSocket } from "ws";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Mock Database State
  let bookings = [];
  let queue = [];
  const barbers = [
    { id: 1, name: "Marcus 'The Blade' Chen", experience: "12 years", specialties: ["Skin Fades", "Scissor Cuts"], rating: 4.9, reviews: 128, image: "https://picsum.photos/seed/barber1/400/400", portfolio: ["https://picsum.photos/seed/cut1/300/300", "https://picsum.photos/seed/cut2/300/300"] },
    { id: 2, name: "Elena Rodriguez", experience: "8 years", specialties: ["Beard Shaping", "Modern Styling"], rating: 4.8, reviews: 95, image: "https://picsum.photos/seed/barber2/400/400", portfolio: ["https://picsum.photos/seed/cut3/300/300"] },
    { id: 3, name: "David 'Dread' Okafor", experience: "15 years", specialties: ["Dreadlocks", "Intricate Designs"], rating: 5.0, reviews: 210, image: "https://picsum.photos/seed/barber3/400/400", portfolio: ["https://picsum.photos/seed/cut4/300/300"] },
  ];

  // API Routes
  app.get("/api/barbers", (req, res) => {
    res.json(barbers);
  });

  app.get("/api/bookings", (req, res) => {
    res.json(bookings);
  });

  app.post("/api/bookings", (req, res) => {
    const newBooking = { ...req.body, id: Date.now(), status: 'confirmed' };
    bookings.push(newBooking);
    // Add to queue if it's for today
    queue.push({ ...newBooking, waitTime: queue.length * 20 });
    broadcastQueueUpdate();
    res.status(201).json(newBooking);
  });

  app.get("/api/queue", (req, res) => {
    res.json(queue);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  const server = app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });

  // WebSocket for Real-time Queue
  const wss = new WebSocketServer({ server });
  const clients = new Set<WebSocket>();

  wss.on("connection", (ws) => {
    clients.add(ws);
    ws.send(JSON.stringify({ type: 'QUEUE_UPDATE', data: queue }));
    ws.on("close", () => clients.delete(ws));
  });

  function broadcastQueueUpdate() {
    const message = JSON.stringify({ type: 'QUEUE_UPDATE', data: queue });
    clients.forEach(client => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(message);
      }
    });
  }
}

startServer();
