import { useState } from "react";
import chatApi from "../services/chatService";
import { colorFor } from "../utils/helpers";

export default function AddFriendBar({ onStartChat, onClose }) {
  const [phone, setPhone] = useState("");
  const [foundUser, setFoundUser] = useState(null);
  const [searching, setSearching] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    const trimmed = phone.trim();
    if (!trimmed) return;

    setSearching(true);
    setError("");
    setFoundUser(null);

    try {
      const res = await chatApi.searchUserByPhone(trimmed);
      const data = res?.data ?? res;
      const user = data?.result ?? data?.data ?? data;

      if (user && user.id) {
        setFoundUser(user);
      } else {
        setError("Không tìm thấy người dùng với số này");
      }
    } catch (e) {
      console.error("searchUserByPhone error:", e);
      setError("Không tìm thấy người dùng với số này");
    } finally {
      setSearching(false);
    }
  };

  const handleStartChat = async () => {
    if (!foundUser) return;
    try {
      await onStartChat(foundUser);
      onClose();
    } catch {
      setError("Không thể tạo cuộc trò chuyện");
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSearch();
    if (e.key === "Escape") onClose();
  };

  return (
    <div className="add-friend">
      {/* Thanh search SĐT */}
      <div className="add-friend__bar">
        <span className="add-friend__icon">📱</span>
        <input
          className="add-friend__input"
          placeholder="Nhập số điện thoại..."
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          onKeyDown={handleKeyDown}
          autoFocus
        />
        {phone ? (
          <button
            className="add-friend__search-btn"
            onClick={handleSearch}
            disabled={searching}
          >
            {searching ? "..." : "🔍"}
          </button>
        ) : (
          <button className="add-friend__close-btn" onClick={onClose}>
            ✕
          </button>
        )}
      </div>

      {/* Kết quả tìm kiếm */}
      {foundUser && (
        <div className="add-friend__result">
          <div
            className="add-friend__result-avatar"
            style={{
              background: colorFor(foundUser.username || foundUser.name || "?"),
            }}
          >
            {foundUser.avatar ? (
              <img
                src={foundUser.avatar}
                alt=""
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: "50%",
                  objectFit: "cover",
                }}
              />
            ) : (
              (foundUser.username || foundUser.name || "?")
                .charAt(0)
                .toUpperCase()
            )}
          </div>
          <div className="add-friend__result-info">
            <div className="add-friend__result-name">
              {foundUser.username || foundUser.name}
            </div>
            <div className="add-friend__result-phone">
              {foundUser.phone || phone}
            </div>
          </div>
          <button className="add-friend__chat-btn" onClick={handleStartChat}>
            Nhắn tin
          </button>
        </div>
      )}

      {/* Lỗi */}
      {error && <div className="add-friend__error">{error}</div>}
    </div>
  );
}
