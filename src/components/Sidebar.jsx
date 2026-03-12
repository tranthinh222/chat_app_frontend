import { useState } from "react";
import { colorFor } from "../utils/helpers";
import { GROUP_AVATAR_BG } from "../configs/chat.config";
import { useAuthStore } from "../store/useAuthStore";
import { useChatStore } from "../store/useChatStore";
import ProfileModal from "./ProfileModal";
import AddFriendBar from "./AddFriendBar";

function ConvAvatar({ conv }) {
  const isGroup = conv.roomType === "GROUP" || conv.room_type === "GROUP";
  const name = conv.name || conv.conversationName || "?";
  const initials = name.charAt(0).toUpperCase();
  const avatar = conv.avatar || conv.avatarUrl || conv.avatar_url || "";

  return (
    <div className="avatar-wrap">
      {avatar && !isGroup ? (
        <img className="avatar avatar--img" src={avatar} alt={name} />
      ) : (
        <div
          className={`avatar ${isGroup ? "avatar--group" : ""}`}
          style={{ background: isGroup ? GROUP_AVATAR_BG : colorFor(name) }}
        >
          {isGroup ? "👥" : initials}
        </div>
      )}
      {!isGroup && conv.status && (
        <div className={`status-dot status-dot--${conv.status}`} />
      )}
    </div>
  );
}

function formatTime(dateStr) {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return dateStr;
  const now = new Date();
  const diff = now - d;
  const oneDay = 86400000;
  if (diff < oneDay && d.getDate() === now.getDate()) {
    return d.toLocaleTimeString("vi-VN", {
      hour: "2-digit",
      minute: "2-digit",
    });
  }
  if (diff < 2 * oneDay) return "Hôm qua";
  return d.toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit" });
}

export default function Sidebar({
  conversations = [],
  activeId,
  onSelect,
  loading,
  currentUserId,
}) {
  const [search, setSearch] = useState("");
  const [showProfile, setShowProfile] = useState(false);
  const [showAddFriend, setShowAddFriend] = useState(false);

  const user = useAuthStore((s) => s.user);
  const startConversation = useChatStore((s) => s.startConversation);

  // Lấy thông tin user
  const userData = user?.data ?? user ?? {};
  const userName = userData.username || userData.name || "U";
  const userAvatar = userData.avatar || "";

  const list = conversations.map((c) => {
    const isGroup = c.roomType === "GROUP" || c.room_type === "GROUP";
    let name = c.name || c.conversationName || "";
    let avatar = c.avatar || c.avatarUrl || c.avatar_url || "";
    if (!isGroup && c.members) {
      const other = c.members.find(
        (m) => m.userId !== currentUserId && m.user_id !== currentUserId,
      );
      if (!name) name = other?.username || other?.name || "Cuộc trò chuyện";
      if (!avatar)
        avatar = other?.avatar || other?.avatarUrl || other?.avatar_url || "";
    }
    if (!name) name = isGroup ? "Nhóm chat" : "Cuộc trò chuyện";

    return {
      ...c,
      _name: name,
      _time: formatTime(
        c.lastMessageAt || c.last_message_at || c.updatedAt || c.updated_at,
      ),
      _preview: c.lastMessage || c.last_message || c.preview || "",
      _unread: c.unreadCount ?? c.unread_count ?? 0,
      _type: isGroup ? "group" : "dm",
      avatar,
    };
  });

  const filtered = list.filter((c) =>
    c._name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <aside className="sidebar">
      <div className="sidebar__top">
        {/* ═══ Header row: Avatar + Title + Add Friend ═══ */}
        <div className="sidebar__header-row">
          <div className="sidebar__header-left">
            <button
              className="sidebar__user-avatar"
              onClick={() => setShowProfile(true)}
              style={{ background: userAvatar ? "none" : colorFor(userName) }}
            >
              {userAvatar ? (
                <img src={userAvatar} alt={userName} />
              ) : (
                userName.charAt(0).toUpperCase()
              )}
              <span className="sidebar__user-online" />
            </button>
            <span className="sidebar__title">Tin nhắn</span>
          </div>
          <div className="sidebar__header-actions">
            <button
              className={`icon-btn ${showAddFriend ? "icon-btn--active" : ""}`}
              title="Thêm bạn"
              onClick={() => setShowAddFriend((v) => !v)}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <line x1="19" y1="8" x2="19" y2="14" />
                <line x1="22" y1="11" x2="16" y2="11" />
              </svg>
            </button>
          </div>
        </div>

        {/* ═══ Add Friend Bar (toggle) ═══ */}
        {showAddFriend && (
          <AddFriendBar
            onStartChat={startConversation}
            onClose={() => setShowAddFriend(false)}
          />
        )}

        {/* ═══ Search bar ═══ */}
        {!showAddFriend && (
          <div className="search">
            <span>🔍</span>
            <input
              placeholder="Tìm kiếm"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        )}
      </div>

      {loading && conversations.length === 0 && (
        <div style={{ textAlign: "center", padding: "2rem", color: "#999" }}>
          Đang tải...
        </div>
      )}

      <div className="conv-list">
        {filtered.map((conv) => (
          <div
            key={conv.id}
            className={`conv-item ${conv.id === activeId ? "conv-item--active" : ""}`}
            onClick={() => onSelect(conv.id)}
          >
            <ConvAvatar conv={{ ...conv, name: conv._name }} />
            <div className="conv-body">
              <div className="conv-row">
                <span className="conv-name">{conv._name}</span>
                <span className="conv-time">{conv._time}</span>
              </div>
              <div className="conv-preview">
                {conv._preview}
                {conv._unread > 0 && (
                  <span className="unread-badge">{conv._unread}</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ═══ Profile Modal ═══ */}
      {showProfile && <ProfileModal onClose={() => setShowProfile(false)} />}
    </aside>
  );
}
