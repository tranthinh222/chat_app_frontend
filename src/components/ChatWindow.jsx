import { useAutoScroll } from "../hooks/useAutoScroll";
import MessageBubble from "./MessageBubble";

export default function ChatWindow({ messages = [], conv, loading, currentUserId }) {
  const isGroup = conv?.roomType === "GROUP" || conv?.room_type === "GROUP" || conv?.type === "group";
  const endRef = useAutoScroll([messages]);

  // Xác định prevSame/nextSame dựa vào senderId
  const getSenderId = (msg) =>
    String(msg.senderId ?? msg.sender_id ?? msg.senderid ?? msg.from ?? "");

  return (
    <div className="message-list">
      {loading && messages.length === 0 && (
        <div style={{ textAlign: "center", padding: "2rem", color: "#999" }}>
          Đang tải tin nhắn...
        </div>
      )}

      {!loading && messages.length === 0 && (
        <div style={{ textAlign: "center", padding: "2rem", color: "#999" }}>
          Chưa có tin nhắn. Hãy bắt đầu cuộc trò chuyện!
        </div>
      )}

      {messages.length > 0 && <div className="date-sep">Hôm nay</div>}

      {messages.map((msg, i) => {
        const prevSame = i > 0 && getSenderId(messages[i - 1]) === getSenderId(msg);
        const nextSame = i < messages.length - 1 && getSenderId(messages[i + 1]) === getSenderId(msg);
        return (
          <MessageBubble
            key={msg.id || i}
            msg={msg}
            isGroup={isGroup}
            prevSame={prevSame}
            nextSame={nextSame}
            currentUserId={currentUserId}
          />
        );
      })}

      <div ref={endRef} />
    </div>
  );
}
