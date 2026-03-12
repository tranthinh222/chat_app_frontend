import { useState } from "react";
import AuthPanel from "../components/AuthPanel";
import "../styles/auth.css";

function Field({
  id,
  label,
  value,
  onChange,
  onBlur,
  error,
  type = "text",
  placeholder,
  icon,
  toggle,
  showToggle,
  onToggle,
}) {
  return (
    <div className="auth-field">
      <label htmlFor={id}>{label}</label>

      <div className="auth-field__input-wrap">
        <span className="auth-field__icon">{icon}</span>

        <input
          id={id}
          type={toggle ? (showToggle ? "text" : "password") : type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          className={error ? "error" : ""}
        />

        {toggle && (
          <button
            type="button"
            className="auth-field__toggle"
            onClick={onToggle}
          >
            {showToggle ? "🙈" : "👁️"}
          </button>
        )}
      </div>

      {error && <div className="auth-field__error">⚠ {error}</div>}
    </div>
  );
}

export default function LoginPage({
  onLogin,
  onGoRegister,
  loading,
  error,
  clearError,
}) {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [showPass, setShowPass] = useState(false);

  const [touched, setTouched] = useState({
    email: false,
    password: false,
  });

  const emailErr =
    touched.email && !form.email.includes("@")
      ? "Email không hợp lệ"
      : "";

  const passwordErr =
    touched.password && form.password.length < 6
      ? "Mật khẩu ít nhất 6 ký tự"
      : "";

  const canSubmit =
    !loading &&
    form.email.includes("@") &&
    form.password.length >= 6;

  const set = (key) => (e) => {
    setForm((p) => ({
      ...p,
      [key]: e.target.value,
    }));
    clearError();
  };

  const blur = (key) => () =>
    setTouched((p) => ({
      ...p,
      [key]: true,
    }));

  const handleSubmit = async (e) => {
    e.preventDefault();

    setTouched({
      email: true,
      password: true,
    });

    if (!canSubmit) return;

    await onLogin(form);
  };

  return (
    <div className="auth-page">
      <AuthPanel />

      <div className="auth-form-wrap">
        <div className="auth-form-box">

          <div className="auth-form-box__title">
            Chào mừng trở lại 👋
          </div>

          <div className="auth-form-box__sub">
            Chưa có tài khoản?{" "}
            <button onClick={onGoRegister}>
              Đăng ký ngay
            </button>
          </div>

          {error && (
            <div className="auth-alert auth-alert--error">
              ⚠️ {error}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>

            <Field
              id="login-email"
              label="Email"
              type="email"
              value={form.email}
              onChange={set("email")}
              onBlur={blur("email")}
              error={emailErr}
              placeholder="ten@email.com"
              icon="✉️"
            />

            <Field
              id="login-password"
              label="Mật khẩu"
              value={form.password}
              onChange={set("password")}
              onBlur={blur("password")}
              error={passwordErr}
              placeholder="••••••••"
              icon="🔒"
              toggle
              showToggle={showPass}
              onToggle={() => setShowPass((p) => !p)}
            />

            <div className="auth-forgot">
              <button type="button">
                Quên mật khẩu?
              </button>
            </div>

            <button
              type="submit"
              className="auth-submit"
              disabled={!canSubmit}
            >
              {loading ? (
                <span className="auth-spinner" />
              ) : (
                "Đăng nhập →"
              )}
            </button>

          </form>
        </div>
      </div>
    </div>
  );
}