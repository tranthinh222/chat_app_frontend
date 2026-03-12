import { useState, useEffect } from "react";
import { useAuthStore } from "./store/useAuthStore";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import AvatarSetupPage from "./pages/AvatarSetupPage";
import ChatPage from "./pages/ChatPage";
import "./styles/global.css";
import "./styles/components.css";

export default function App() {
  const [authPage, setAuthPage] = useState("login");
  const {
    user,
    loading,
    error,
    clearError,
    login,
    register,
    checkAuth,
    needAvatarSetup,
    skipAvatarSetup,
  } = useAuthStore();

  useEffect(() => {
    checkAuth();
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (user && needAvatarSetup) {
    return <AvatarSetupPage onSkip={skipAvatarSetup} />;
  }

  if (user) return <ChatPage />;

  if (authPage === "login") {
    return (
      <LoginPage
        onLogin={login}
        onGoRegister={() => {
          clearError();
          setAuthPage("register");
        }}
        loading={loading}
        error={error}
        clearError={clearError}
      />
    );
  }

  return (
    <RegisterPage
      onRegister={register}
      onGoLogin={() => {
        clearError();
        setAuthPage("login");
      }}
      loading={loading}
      error={error}
      clearError={clearError}
    />
  );
}
