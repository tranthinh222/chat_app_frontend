import { useState, useRef } from "react";
import AuthPanel from "../components/AuthPanel";
import { useAuthStore } from "../store/useAuthStore";
import "../styles/auth.css";

const AVATAR_COLORS = [
  "#5b7fff",
  "#a78bfa",
  "#34c759",
  "#ff9500",
  "#ff3b30",
  "#007aff",
  "#af52de",
  "#ff6482",
  "#30b0c7",
  "#636366",
];

export default function AvatarSetupPage({ onSkip }) {
  const { user, updateAvatar } = useAuthStore();
  const username = user?.data?.username || user?.username || "U";
  const initial = username.charAt(0).toUpperCase();

  const [selectedColor, setSelectedColor] = useState(AVATAR_COLORS[0]);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState(null);
  const fileRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Chỉ chấp nhận file ảnh (PNG, JPG)");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError("Ảnh tối đa 5MB");
      return;
    }

    setError(null);
    setUploadedFile(file);
    setSelectedColor(null);

    const reader = new FileReader();
    reader.onload = (ev) => setPreview(ev.target.result);
    reader.readAsDataURL(file);
  };

  const handleSelectColor = (color) => {
    setSelectedColor(color);
    setUploadedFile(null);
    setPreview(null);
    setError(null);
  };

  const handleContinue = async () => {
    setUploading(true);
    setError(null);

    try {
      if (uploadedFile) {
        await updateAvatar(uploadedFile);
      } else {
        await updateAvatar(null, selectedColor);
      }
    } catch {
      setError("Cập nhật avatar thất bại. Thử lại sau.");
      setUploading(false);
      return;
    }

    setUploading(false);
    onSkip();
  };

  return (
    <div className="auth-page">
      <AuthPanel />

      <div className="auth-form-wrap">
        <div className="auth-form-box avatar-setup">
          <div className="avatar-setup__icon">📸</div>
          <div className="auth-form-box__title">Thiết lập ảnh đại diện</div>
          <div className="auth-form-box__sub">
            Chọn avatar mặc định hoặc tải ảnh của bạn lên
          </div>

          {error && (
            <div className="auth-alert auth-alert--error">⚠️ {error}</div>
          )}

          {/* Avatar preview */}
          <div
            className="avatar-setup__preview"
            onClick={() => fileRef.current?.click()}
          >
            {preview ? (
              <img src={preview} alt="avatar" />
            ) : (
              <span
                className="avatar-setup__initial"
                style={{ background: selectedColor || AVATAR_COLORS[0] }}
              >
                {initial}
              </span>
            )}
            <div className="avatar-setup__camera">📷</div>
          </div>

          {/* Default avatars */}
          <div className="avatar-setup__section-label">🎨 Avatar mặc định</div>
          <div className="avatar-setup__grid">
            {AVATAR_COLORS.map((color) => (
              <button
                key={color}
                type="button"
                className={`avatar-setup__color${selectedColor === color ? " selected" : ""}`}
                style={{ background: color }}
                onClick={() => handleSelectColor(color)}
              >
                {initial}
              </button>
            ))}
          </div>

          {/* Divider */}
          <div className="auth-divider">hoặc</div>

          {/* Upload area */}
          <div
            className="avatar-setup__upload"
            onClick={() => fileRef.current?.click()}
          >
            <input
              type="file"
              ref={fileRef}
              accept="image/*"
              onChange={handleFileChange}
              hidden
            />
            <div className="avatar-setup__upload-icon">☁️</div>
            <div className="avatar-setup__upload-text">
              <strong>Bấm để tải ảnh lên</strong>
              <br />
              PNG, JPG tối đa 5MB
            </div>
          </div>

          {/* Buttons */}
          <button
            className="auth-submit"
            onClick={handleContinue}
            disabled={uploading}
          >
            {uploading ? <span className="auth-spinner" /> : "Tiếp tục →"}
          </button>

          <button
            type="button"
            className="avatar-setup__skip"
            onClick={onSkip}
            disabled={uploading}
          >
            Bỏ qua, để sau →
          </button>
        </div>
      </div>
    </div>
  );
}
