import { colorFor } from "../utils/helpers";
import { useAuthStore } from "../store/useAuthStore";

export default function ProfileModal({ onClose }) {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);

  // Lấy thông tin user - hỗ trợ nhiều format
  const userData = user?.data ?? user ?? {};
  const name = userData.username || userData.name || "Người dùng";
  const email = userData.email || "";
  const phone = userData.phone || "";
  const avatar = userData.avatar || "";
  const initials = name.charAt(0).toUpperCase();

  const handleLogout = async () => {
    await logout();
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="profile-modal" onClick={(e) => e.stopPropagation()}>
        {/* Avatar lớn */}
        <div className="profile-modal__avatar-wrap">
          {avatar ? (
            <img
              className="profile-modal__avatar-img"
              src={avatar}
              alt={name}
            />
          ) : (
            <div
              className="profile-modal__avatar"
              style={{ background: colorFor(name) }}
            >
              {initials}
            </div>
          )}
          <div className="profile-modal__online-dot" />
        </div>

        {/* Thông tin */}
        <div className="profile-modal__name">{name}</div>

        <div className="profile-modal__info-list">
          {email && (
            <div className="profile-modal__info-row">
              <span className="profile-modal__info-icon">✉️</span>
              <div>
                <div className="profile-modal__info-label">Email</div>
                <div className="profile-modal__info-value">{email}</div>
              </div>
            </div>
          )}
          {phone && (
            <div className="profile-modal__info-row">
              <span className="profile-modal__info-icon">📱</span>
              <div>
                <div className="profile-modal__info-label">Điện thoại</div>
                <div className="profile-modal__info-value">{phone}</div>
              </div>
            </div>
          )}
        </div>

        {/* Nút đăng xuất */}
        <button className="profile-modal__logout" onClick={handleLogout}>
          Đăng xuất
        </button>
        <button className="profile-modal__close" onClick={onClose}>
          Đóng
        </button>
      </div>
    </div>
  );
}
