import { useState, useRef, useEffect } from "react";

const ChatBot = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState([
    { from: "bot", text: "👋 Hi! How can I help you today with IQPaths?" },
  ]);

  const messagesEndRef = useRef(null);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg = input;

    setMessages((prev) => [...prev, { from: "user", text: userMsg }]);
    setInput("");
    setIsTyping(true);

    try {
      const res = await fetch("http://localhost:8000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMsg }),
      });

      const data = await res.json();
      const aiText = data.reply;

      // Split AI response by line breaks or max 150 chars
      const formatAIText = (aiText) => {
        if (!aiText) return [];

        const blocks = aiText.split(/\n+/);
        const result = [];

        blocks.forEach((block) => {
          const text = block.trim();
          if (!text) return;

          const isBullet = /^(\d+\.|\-|\•|\*)\s+/.test(text);

          if (isBullet) {
            result.push({
              type: "bullet",
              text: text.replace(/^(\d+\.|\-|\•|\*)\s+/, ""),
            });
          } else {
            if (text.length <= 300) {
              result.push({ type: "paragraph", text });
            } else {
              const sentences = text.split(/(?<=[.?!])\s+/);
              let temp = "";

              sentences.forEach((s) => {
                if ((temp + s).length <= 300) {
                  temp += (temp ? " " : "") + s;
                } else {
                  result.push({ type: "paragraph", text: temp });
                  temp = s;
                }
              });

              if (temp) {
                result.push({ type: "paragraph", text: temp });
              }
            }
          }
        });

        return result;
      };

      const formatted = formatAIText(aiText);

      setMessages((prev) => [
        ...prev,
        ...formatted.map((item) => ({
          from: "bot",
          text: item.text,
          type: item.type,
        })),
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { from: "bot", text: "Server error. Please try again." },
      ]);
      console.error(err);
    } finally {
      setIsTyping(false);
    }
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  
  const shouldFixHeight = messages.length > 3;

  useEffect(() => {
  // Open chatbot on page load
  setOpen(true);

  // Auto close after 5 seconds
  const timer = setTimeout(() => {
    setOpen(false);
  }, 5000);

  return () => clearTimeout(timer);
}, []);


  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setOpen(!open)}
        className="
    fixed bottom-6 right-6 w-14 h-14 
    rounded-full bg-blue-900 text-white text-2xl 
    shadow-2xl shadow-white/40 
    ring-2 ring-white-400/50 
    animate-pulse 
    hover:scale-110 hover:shadow-3xl hover:ring-blue-400/70 
    transition-all duration-300 
    z-[9999]
  "
      >
        💬
      </button>

      {/* Chat Window */}
      <div
        className={`fixed bottom-24 right-6 z-[9999] w-80 bg-white rounded-2xl shadow-2xl border flex flex-col overflow-hidden transition-all duration-300 ${
          open
            ? "scale-100 opacity-100"
            : "scale-0 opacity-0 pointer-events-none"
        } ${shouldFixHeight ? "max-h-[70vh]" : "h-auto"}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between bg-blue-700 text-white px-4 py-3">
          <span className="font-semibold">Chat Support</span>
          <button className="bg-blue-700 border-none text-white" onClick={() => setOpen(false)}>✕</button>
        </div>

        {/* Messages */}
        <div
          className={`p-3 space-y-2 bg-gray-50 ${
            shouldFixHeight ? "flex-1 overflow-y-auto" : ""
          }`}
        >
          {messages.map((msg, index) => {
  const isUser = msg.from === "user";

  return (
    <div
      key={index}
      className={`flex ${isUser ? "justify-end" : "justify-start"}`}
    >
      <div
        className={`
          max-w-[75%]
          px-4 py-2
          text-sm leading-relaxed
          rounded-2xl
          shadow-sm
          ${
            isUser
              ? "bg-blue-500 text-white rounded-br-md"
              : "bg-white text-gray-700 border rounded-bl-md"
          }
        `}
      >
        {msg.type === "bullet" ? (
          <ul className="list-disc ml-4 space-y-1">
            <li>{msg.text}</li>
          </ul>
        ) : (
          <p className="whitespace-pre-wrap">{msg.text}</p>
        )}
      </div>
    </div>
  );
})}


          {/* AI Typing Indicator */}
          {isTyping && (
            <div className="max-w-[25%] px-3 py-2 rounded-xl text-sm bg-white text-gray-700 border rounded-bl-none flex items-center space-x-1">
              <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-0"></div>
              <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-150"></div>
              <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-300"></div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>


   {/* Input */}
<div className="flex items-center gap-2 border-t bg-white px-3 py-2">
  <input
    type="text"
    placeholder="Type your message..."
    value={input}
    onChange={(e) => setInput(e.target.value)}
    onKeyDown={(e) => e.key === "Enter" && sendMessage()}
    className="
      flex-1 px-3 py-2
      text-sm
      border border-gray-200
      rounded-xl
      outline-none
      focus:ring-2 focus:ring-blue-400
    "
  />

  <button
    onClick={sendMessage}
    className="
      w-10 h-10
      flex items-center justify-center
      rounded-full
      bg-blue-600
      text-white
      hover:bg-blue-700
      active:scale-95
      transition-all
    "
    title="Send"
  >
    {/* Send Icon (SVG) */}
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="w-5 h-5 rotate-45"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M5 12l14-7-7 14-2-5-5-2z"
      />
    </svg>
  </button>
</div>

      </div>
    </>
  );
};

export default ChatBot;
