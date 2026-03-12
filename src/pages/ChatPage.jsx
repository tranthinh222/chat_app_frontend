import { useState, useEffect } from "react";
import { useChatStore } from "../store/useChatStore";
import { useAuthStore } from "../store/useAuthStore";
import Sidebar    from "../components/Sidebar";
import ChatHeader from "../components/ChatHeader";
import ChatWindow from "../components/ChatWindow";
import InputArea  from "../components/InputArea";
import FileModal  from "../components/FileModal";

export default function ChatPage() {
  const [showFileModal, setShowFileModal] = useState(false);

  const {
    conversations,
    activeId,
    messages,
    loadingConvs,
    loadingMsgs,
    setActiveId,
    fetchConversations,
    sendMessage,
    sendFile,
  } = useChatStore();

  const user = useAuthStore((s) => s.user);

  // Fetch conversations khi mount
  useEffect(() => {
    fetchConversations();
  }, [fetchConversations]);

  const conv = conversations.find((c) => c.id === activeId) ?? null;
  const currentMsgs = messages[activeId] || [];

  const handleSendFile = async (file) => {
    if (file) {
      await sendFile(file);
    }
    setShowFileModal(false);
  };

  return (
    <div className="app">
      <Sidebar
        conversations={conversations}
        activeId={activeId}
        onSelect={setActiveId}
        loading={loadingConvs}
        currentUserId={user?.id}
      />

      <main className="main">
        {conv ? (
          <>
            <ChatHeader conv={conv} currentUserId={user?.id} />
            <ChatWindow
              messages={currentMsgs}
              conv={conv}
              loading={loadingMsgs}
              currentUserId={user?.id}
            />
            <InputArea
              onSend={sendMessage}
              onAttach={() => setShowFileModal(true)}
            />
          </>
        ) : (
          <div className="empty">
            <span className="empty__icon">💬</span>
            <span className="empty__title">Tin nhắn</span>
            <span className="empty__sub">
              {loadingConvs ? "Đang tải..." : "Chọn cuộc trò chuyện để bắt đầu"}
            </span>
          </div>
        )}
      </main>

      {showFileModal && (
        <FileModal
          onSelectFile={handleSendFile}
          onClose={() => setShowFileModal(false)}
        />
      )}
    </div>
  );
}
