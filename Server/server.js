import express from "express";
import cors from "cors";
import { createServer } from "node:http";
import { Server } from "socket.io";

const port = 5137;
const app = express();

app.use(cors());
app.use(express.json());

const server = createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
  },
});

// REST API (age check)
app.post("/", (req, res) => {
  const { naam, age } = req.body;

  if (!naam || !age) {
    return res.status(400).json({ msg: "Name and age required" });
  }

  if (Number(age) >= 18) {
    return res.status(200).json({
      msg: "Verified Successfully",
      to: "/chatroom",
    });
  }

  return res.status(403).json({
    msg: "Not Eligible To Use This Web Child",
  });
});

// ---------------- SOCKET.IO ----------------

let waitingQueue = [];

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);
  socket.naam = socket.handshake.auth.naam || "Stranger";
  socket.partner = null;

  // Add user to queue and try matching
  addToQueue(socket);
  tryMatch();

  // Messages
  socket.on("send-message", (msg) => {
    if (socket.partner) {
      socket.partner.emit("receive-message", { text: msg.text });
    }
  });

  // NEXT button
  socket.on("next", () => {
  if (socket.partner) {
    const partner = socket.partner;
    partner.partner = null;
    partner.emit("partner-left");
    addToQueue(partner);
  }

  socket.partner = null;
  addToQueue(socket);
  tryMatch();
});

socket.on("typing", () => {
  if (socket.partner) {
    socket.partner.emit("partner-typing", {
      name: socket.naam,
    });
  }
});

socket.on("stop-typing", () => {
  if (socket.partner) {
    socket.partner.emit("partner-stop-typing");
  }
});



  // Disconnect
  socket.on("disconnect", () => {
    // Remove from queue if waiting
    waitingQueue = waitingQueue.filter(s => s !== socket);

    if (socket.partner) {
      const partner = socket.partner;
      partner.partner = null;
      partner.emit("partner-left");

      addToQueue(socket);
      tryMatch();
    }
  });

});

// Add to Queue 
function addToQueue(socket) {
  if (!waitingQueue.includes(socket)) {
    waitingQueue.push(socket);
  }
}


// Match users in pairs
function tryMatch() {
  while (waitingQueue.length >= 2) {
    const user1 = waitingQueue.shift();
    const user2 = waitingQueue.shift();

    // User Check initilized here
    if (user1 === user2) {
      addToQueue(user1);
      continue;
    }

    // Skip dead sockets
    if (!user1.connected || !user2.connected) continue;

    user1.partner = user2;
    user2.partner = user1;

    user1.emit("matched", { partnerName: user2.naam });
    user2.emit("matched", { partnerName: user1.naam });
  }
}

server.listen(port, () => {
  console.log(`App is listening on http://localhost:${port}`);
});