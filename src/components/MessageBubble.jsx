import { useState } from "react";
import { QUICK_EMOJIS } from "../configs/mockData";
import { CHAT_CONFIG } from "../configs/chat.config";
import { colorFor } from "../utils/helpers";

function formatMsgTime(dateStr) {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return dateStr;
  return d.toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" });
}

export default function MessageBubble({
  msg,
  isGroup,
  prevSame,
  nextSame,
  currentUserId,
}) {
  // Xác định tin nhắn gửi đi hay nhận
  const senderId = msg.senderId ?? msg.sender_id ?? msg.senderid;
  const isOut =
    senderId != null
      ? String(senderId) === String(currentUserId)
      : msg.from === "out";

  const [showPicker, setShowPicker] = useState(false);

  const handleDoubleClick = (e) => {
    e.stopPropagation();
    setShowPicker((v) => !v);
  };

  // Lấy thông tin tin nhắn - hỗ trợ cả format cũ lẫn backend
  const content = msg.content || msg.text || "";
  const senderName = msg.senderName || msg.sender_name || msg.name || "?";
  const senderAvatar =
    msg.senderAvatar || msg.sender_avatar || msg.avatar || "";
  const time = formatMsgTime(msg.createdAt || msg.created_at) || msg.time || "";
  const messageType = msg.messageType || msg.message_type || msg.type || "text";
  const messageStatus = msg.messageStatus || msg.message_status || "";
  const isRead = messageStatus === "Seen" || msg.read === true;

  // File info từ backend
  const file = msg.messageFile || msg.message_file || msg.file || null;
  const fileUrl = file?.fileUrl || file?.file_url || msg.imgUrl || "";
  const fileName = file?.fileName || file?.file_name || msg.fileName || "";
  const fileSize = file?.fileSize || file?.file_size || msg.fileSize || "";
  const fileType = file?.fileType || file?.file_type || "";

  // Reactions (nếu backend hỗ trợ)
  const reactions = msg.reactions || [];

  const wrapClass = [
    "msg",
    isOut ? "msg--out" : "msg--in",
    prevSame ? "msg--chain" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const isImage = messageType === "image" || fileType.startsWith("image");
  const isFile = messageType === "file" || (file && !isImage);

  return (
    <div className={wrapClass}>
      {!isOut && isGroup && !prevSame && (
        <div className="msg__sender-name">{senderName}</div>
      )}

      <div className="msg__row">
        {!isOut && isGroup && (
          <div
            className={`msg__mini-avatar ${prevSame ? "msg__mini-avatar--hidden" : ""}`}
            style={{
              background: senderAvatar ? "none" : colorFor(senderName),
              overflow: "hidden",
            }}
          >
            {senderAvatar ? (
              <img
                src={senderAvatar}
                alt={senderName}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  borderRadius: "50%",
                }}
              />
            ) : (
              senderName[0]
            )}
          </div>
        )}

        <div>
          {isImage ? (
            <div
              className="bubble bubble--image"
              onDoubleClick={handleDoubleClick}
            >
              <img src={fileUrl} alt="Ảnh" />
            </div>
          ) : isFile ? (
            <div
              className="bubble bubble--file"
              onDoubleClick={handleDoubleClick}
            >
              <span className="bubble__file-icon">📄</span>
              <div>
                <div className="bubble__file-name">
                  {fileName || "Tệp đính kèm"}
                </div>
                <div className="bubble__file-size">{fileSize}</div>
              </div>
            </div>
          ) : (
            <div className="bubble" onDoubleClick={handleDoubleClick}>
              {content}
            </div>
          )}

          {showPicker && (
            <div
              className="reaction-picker"
              onClick={(e) => e.stopPropagation()}
            >
              {QUICK_EMOJIS.slice(0, CHAT_CONFIG.reactionPickerSize).map(
                (e) => (
                  <button
                    key={e}
                    className="reaction-picker__btn"
                    onClick={() => setShowPicker(false)}
                  >
                    {e}
                  </button>
                ),
              )}
            </div>
          )}

          {reactions.length > 0 && (
            <div className="reactions">
              {reactions.map((r, i) => (
                <button
                  key={i}
                  className={`reaction-pill ${r.mine ? "reaction-pill--mine" : ""}`}
                >
                  {r.e || r.emoji}
                  <span className="reaction-pill__count">
                    {(r.c || r.count) > 1 ? r.c || r.count : ""}
                  </span>
                </button>
              ))}
            </div>
          )}

          {(!nextSame || reactions.length > 0) && (
            <div className="msg__time">
              {time}
              {isOut && (
                <span
                  className={`read-check ${isRead ? "read-check--done" : ""}`}
                >
                  ✓✓
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
