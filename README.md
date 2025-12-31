# ref 💬
A minimal random chat app built for learning real-time systems.

## ✨ Overview
**ref** is a side project that pairs random users for one-to-one conversations in real time.  
The goal of this project was not production scale, but to deeply understand **Socket.IO, real-time matchmaking, and React lifecycle behavior**.

---

## 🚀 Features
- 🔀 Random 1-to-1 user matching
- 👤 Name sharing (anonymous, user-provided)
- 💬 Real-time text chat
- ✍️ Typing indicator
- ⏭️ “Next” button to switch partners
- 🔁 Safe handling of disconnects (no deadlocks)
- 🧠 Queue-based matchmaking logic

---

## 🛠️ Tech Stack
- **Frontend:** React, Tailwind CSS
- **Backend:** Node.js, Express
- **Real-time:** Socket.IO

---

## 🧩 Key Learnings
- Why a **queue** is necessary for correct matchmaking
- Handling edge cases like disconnects and re-matching
- React 18 lifecycle pitfalls with real-time connections
- Designing safe, state-driven real-time systems

---

## ⚠️ Note
This is a **learning / side project**, not intended for production use.  
Video/voice chat and authentication were intentionally is in the scope in future maybe.

---

## 📌 Status
✅ Completed  
🧪 Side project / experimental
