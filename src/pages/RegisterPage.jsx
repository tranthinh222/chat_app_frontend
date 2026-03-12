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

export default function RegisterPage({
  onRegister,
  onGoLogin,
  loading,
  error,
  clearError,
}) {
  const [form, setForm] = useState({
    username: "",
    gender: "",
    phone: "",
    email: "",
    password: "",
    confirm: "",
  });

  const [showPass, setShowPass] = useState(false);
  const [showConf, setShowConf] = useState(false);
  const [touched, setTouched] = useState({});

  const errs = {
    username:
      touched.username && !form.username.trim() ? "Không được để trống" : "",

    gender: touched.gender && !form.gender ? "Chọn giới tính" : "",

    phone:
      touched.phone && !/^0\d{9}$/.test(form.phone.replace(/\s/g, ""))
        ? "Số điện thoại không hợp lệ"
        : "",

    email:
      touched.email && !form.email.includes("@") ? "Email không hợp lệ" : "",

    password:
      touched.password && form.password.length < 6 ? "Ít nhất 6 ký tự" : "",

    confirm:
      touched.confirm && form.confirm !== form.password ? "Không khớp" : "",
  };

  const canSubmit =
    !loading &&
    form.username.trim() &&
    form.gender &&
    /^0\d{9}$/.test(form.phone.replace(/\s/g, "")) &&
    form.email.includes("@") &&
    form.password.length >= 6 &&
    form.confirm === form.password;

  const set = (key) => (e) => {
    setForm((p) => ({ ...p, [key]: e.target.value }));
    clearError();
  };

  const blur = (key) => () => setTouched((p) => ({ ...p, [key]: true }));

  const handleSubmit = async (e) => {
    e.preventDefault();

    const allTouched = Object.fromEntries(
      Object.keys(form).map((k) => [k, true]),
    );

    setTouched(allTouched);

    if (!canSubmit) return;

    await onRegister(form);
  };

  return (
    <div className="auth-page">
      <AuthPanel />

      <div className="auth-form-wrap">
        <div className="auth-form-box">
          <div className="auth-form-box__title">Tạo tài khoản ✨</div>

          <div className="auth-form-box__sub">
            Đã có tài khoản? <button onClick={onGoLogin}>Đăng nhập</button>
          </div>

          {error && (
            <div className="auth-alert auth-alert--error">⚠️ {error}</div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <Field
              id="reg-username"
              label="Tên người dùng"
              value={form.username}
              onChange={set("username")}
              onBlur={blur("username")}
              error={errs.username}
              placeholder="thinhtran"
              icon="👤"
            />

            <div className="auth-field-row">
              <div className="auth-field">
                <label>Giới tính</label>
                <div className="auth-field__input-wrap">
                  <span className="auth-field__icon">👫</span>
                  <select
                    value={form.gender}
                    onChange={set("gender")}
                    onBlur={blur("gender")}
                    className={errs.gender ? "error" : ""}
                  >
                    <option value="">Chọn giới tính</option>
                    <option value="MALE">♂️ Nam</option>
                    <option value="FEMALE">♀️ Nữ</option>
                  </select>
                </div>

                {errs.gender && (
                  <div className="auth-field__error">⚠ {errs.gender}</div>
                )}
              </div>

              <Field
                id="reg-phone"
                label="Số điện thoại"
                type="tel"
                value={form.phone}
                onChange={set("phone")}
                onBlur={blur("phone")}
                error={errs.phone}
                placeholder="0912 345 678"
                icon="📱"
              />
            </div>

            <Field
              id="reg-email"
              label="Email"
              type="email"
              value={form.email}
              onChange={set("email")}
              onBlur={blur("email")}
              error={errs.email}
              placeholder="ten@email.com"
              icon="✉️"
            />

            <Field
              id="reg-pass"
              label="Mật khẩu"
              value={form.password}
              onChange={set("password")}
              onBlur={blur("password")}
              error={errs.password}
              placeholder="••••••••"
              icon="🔒"
              toggle
              showToggle={showPass}
              onToggle={() => setShowPass((p) => !p)}
            />

            <Field
              id="reg-conf"
              label="Xác nhận mật khẩu"
              value={form.confirm}
              onChange={set("confirm")}
              onBlur={blur("confirm")}
              error={errs.confirm}
              placeholder="••••••••"
              icon="🔒"
              toggle
              showToggle={showConf}
              onToggle={() => setShowConf((p) => !p)}
            />

            <button type="submit" className="auth-submit" disabled={!canSubmit}>
              {loading ? <span className="auth-spinner" /> : "Tạo tài khoản →"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
