import { useState, useEffect, useMemo } from "react";
import { io } from "socket.io-client"
import { Navigate, useLocation } from "react-router-dom";


const Chatroom = () => {
  const [isPartnerTyping, setIsPartnerTyping] = useState(false);
  const [partnerName, setPartnerName] = useState("");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const location = useLocation();
  const { user } = location.state || {};

  if (!user) {
    return <Navigate to="/" replace/>;
  }

  const userStatus = partnerName || "Waiting for someone…";

  const socket = useMemo(() => {
    if (!user) return null;

    return io("http://localhost:5137", {
      auth: {
        naam: user.naam,
        age: user.age,
      },
    });
  }, [user?.naam, user?.age]);

  useEffect(() => {
    if (!socket) return;

    socket.on("receive-message", (msg) => {
      setMessages((prev) => [...prev, { from: "other", text: msg.text }]);
    });

    socket.on("matched", (data) => {
      setPartnerName(data.partnerName);
    });

    socket.on("partner-left", () => {
      setPartnerName("");
      setMessages([]);
    });

    socket.on("partner-typing", () => {
      setIsPartnerTyping(true);
    });

    socket.on("partner-stop-typing", () => {
      setIsPartnerTyping(false);
    });


    return () => {
      socket.off("receive-message");
      socket.off("matched");
      socket.off("partner-typing");
      socket.off("partner-stop-typing");
      socket.off("partner-left");
      socket.disconnect();
    };
  }, [socket]);


  const sendMessage = (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    socket.emit("send-message", {
      from: "you",
      text: message,
    });

    setMessages((prev) => [...prev, { from: "you", text: message }]);
    setMessage("");
  };

  const handleNext = () => {
    if (!socket) return;

    setMessages([]);
    setPartnerName("");
    socket.emit("next");
  };

  let typingTimeout;

  const handleTyping = (e) => {
    setMessage(e.target.value);

    socket.emit("typing");

    clearTimeout(typingTimeout);
    typingTimeout = setTimeout(() => {
      socket.emit("stop-typing");
    }, 800);
  };



  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 px-4">
      <div className="w-full max-w-2xl">
        <div className="backdrop-blur-xl bg-white/10 border border-white/10 rounded-3xl shadow-2xl flex flex-col h-[95vh]">


          {/* Header */}
          <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
            <div>
              <h1 className="text-lg font-semibold text-white tracking-tight">
                ref
              </h1>
              <p className="text-xs text-slate-300">
                Connected to • {userStatus}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handleNext}
                className="text-xs px-3 py-1 rounded-full
               bg-white/5 text-slate-200
               hover:bg-white/10 transition"
              >
                Next
              </button>

              <span className="text-xs px-3 py-1 rounded-full
                   bg-emerald-500/10 text-emerald-300">
                Online
              </span>
            </div>

          </div>

          {/* Messages area */}
          <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-4 space-y-3">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${m.from === "you" ? "justify-end" : "justify-start"
                  }`}
              >
                <div
                  className={`max-w-[75%] rounded-2xl px-4 py-2 text-sm shadow-md
                    ${m.from === "you"
                      ? "bg-emerald-500 text-slate-900 rounded-br-sm"
                      : "bg-white/10 text-slate-100 rounded-bl-sm border border-white/10"
                    }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>
          {isPartnerTyping && (
            <p className="px-6 pb-2 text-xs text-slate-400 italic">
              {partnerName} is typing…
            </p>
          )}

          {/* Input bar */}
          <form
            onSubmit={sendMessage}
            className="px-4 sm:px-6 py-3 border-t border-white/10 flex items-center gap-3"
          >
            <input
              type="text"
              value={message}
              onChange={handleTyping}
              placeholder="Type a message..."
              className="flex-1 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white placeholder-slate-400 outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent transition"
            />
            <button
              type="submit"
              className="rounded-xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-900 shadow-lg shadow-emerald-500/30 hover:bg-emerald-400 active:scale-[0.97] transition"
            >
              Send
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Chatroom;
