import { colorFor } from "../utils/helpers";
import { GROUP_AVATAR_BG } from "../configs/chat.config";

export default function ChatHeader({ conv, currentUserId }) {
  const isGroup =
    conv?.roomType === "GROUP" ||
    conv?.room_type === "GROUP" ||
    conv?.type === "group";

  // Tên + initials linh hoạt
  const name = conv?.name || conv?.conversationName || "Cuộc trò chuyện";
  const initials = name.charAt(0).toUpperCase();

  // Avatar - lấy từ conv hoặc từ member đối phương (DM)
  let avatar = conv?.avatar || conv?.avatarUrl || conv?.avatar_url || "";
  if (!avatar && !isGroup && conv?.members) {
    const other = conv.members.find(
      (m) => String(m.userId ?? m.user_id) !== String(currentUserId),
    );
    avatar = other?.avatar || other?.avatarUrl || other?.avatar_url || "";
  }

  // Số thành viên nếu backend trả members
  const memberCount =
    conv?.members?.length || conv?.memberCount || conv?.member_count || 0;

  const statusLabel = isGroup
    ? `Nhóm · ${memberCount > 0 ? memberCount + " thành viên" : ""}`
    : conv?.status === "online"
      ? "Đang hoạt động"
      : conv?.status === "away"
        ? "Vừa hoạt động"
        : "Ngoại tuyến";

  const statusClass =
    !isGroup && conv?.status ? `chat-header__status--${conv.status}` : "";

  return (
    <header className="chat-header">
      <button className="icon-btn" style={{ fontSize: 22 }}>
        ‹
      </button>

      <div className="chat-header__center">
        <div
          className={`chat-header__avatar ${isGroup ? "chat-header__avatar--group" : ""}`}
          style={{
            background: avatar
              ? "none"
              : isGroup
                ? GROUP_AVATAR_BG
                : colorFor(name),
            overflow: "hidden",
          }}
        >
          {avatar ? (
            <img
              src={avatar}
              alt={name}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                borderRadius: "50%",
              }}
            />
          ) : isGroup ? (
            "👥"
          ) : (
            initials
          )}
        </div>
        <div className="chat-header__info">
          <span className="chat-header__name">{name}</span>
          <span className={`chat-header__status ${statusClass}`}>
            {statusLabel}
          </span>
        </div>
      </div>

      <div className="chat-header__actions">
        <button className="icon-btn">📞</button>
        <button className="icon-btn">🎥</button>
      </div>
    </header>
  );
}
