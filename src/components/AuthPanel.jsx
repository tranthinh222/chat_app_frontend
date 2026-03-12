export default function AuthPanel() {
  return (
    <div className="auth-panel">
      <div className="auth-panel__logo">
        ✦ <span>Nexus</span>
      </div>

      <div className="auth-bubbles">
        <div className="auth-bubble">
          <div className="auth-bubble__avatar" style={{ background: "#007aff" }}>L</div>
          Thiết kế mới trông rất đẹp! 🎨
        </div>
        <div className="auth-bubble">
          Cảm ơn! Mình gửi file ngay nhé
          <div className="auth-bubble__avatar" style={{ background: "#34c759" }}>T</div>
        </div>
        <div className="auth-bubble">
          <div className="auth-bubble__avatar" style={{ background: "#af52de" }}>H</div>
          PR đã merge rồi! Cảm ơn team 🎉
        </div>
      </div>

      <div className="auth-panel__content">
        <div className="auth-panel__title">
          Kết nối &amp; <em>cộng tác</em> mọi lúc mọi nơi
        </div>
        <div className="auth-panel__sub">
          Nhắn tin, chia sẻ file, và làm việc nhóm hiệu quả hơn với Nexus Chat.
        </div>
      </div>
    </div>
  );
}
