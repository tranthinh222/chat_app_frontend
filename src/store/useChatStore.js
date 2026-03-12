import { create } from "zustand";
import chatApi from "../services/chatService";

export const useChatStore = create((set, get) => ({
  // ── State ──
  conversations: [],
  messages: {}, // { [convId]: Message[] }
  activeId: null,
  loadingConvs: false,
  loadingMsgs: false,
  error: null,

  // ── Conversations ──
  fetchConversations: async () => {
    set({ loadingConvs: true, error: null });
    try {
      const res = await chatApi.getConversations();
      const data = res.data ?? res;
      const list = Array.isArray(data)
        ? data
        : (data.result ?? data.content ?? []);
      set({ conversations: list, loadingConvs: false });
    } catch (e) {
      console.error("fetchConversations error:", e);
      set({ error: "Không thể tải cuộc trò chuyện", loadingConvs: false });
    }
  },

  setActiveId: (id) => {
    set({ activeId: id });
    // Tự động fetch messages khi chọn conversation
    get().fetchMessages(id);
  },

  // ── Messages ──
  fetchMessages: async (convId) => {
    if (!convId) return;
    set({ loadingMsgs: true });
    try {
      const res = await chatApi.getMessages(convId);
      const data = res.data ?? res;
      const list = Array.isArray(data)
        ? data
        : (data.result ?? data.content ?? []);
      set((state) => ({
        messages: { ...state.messages, [convId]: list },
        loadingMsgs: false,
      }));
    } catch (e) {
      console.error("fetchMessages error:", e);
      set({ loadingMsgs: false });
    }
  },

  // ── Send text message ──
  sendMessage: async (text) => {
    const { activeId } = get();
    if (!activeId || !text.trim()) return;
    try {
      const res = await chatApi.sendMessage(activeId, {
        content: text.trim(),
        messageType: "text",
      });
      const newMsg = res.data ?? res;
      set((state) => ({
        messages: {
          ...state.messages,
          [activeId]: [...(state.messages[activeId] || []), newMsg],
        },
      }));
      // Cập nhật preview ở sidebar
      get().fetchConversations();
    } catch (e) {
      console.error("sendMessage error:", e);
    }
  },

  // ── Send file ──
  sendFile: async (file) => {
    const { activeId } = get();
    if (!activeId || !file) return;
    try {
      const res = await chatApi.uploadFile(activeId, file);
      const newMsg = res.data ?? res;
      set((state) => ({
        messages: {
          ...state.messages,
          [activeId]: [...(state.messages[activeId] || []), newMsg],
        },
      }));
      get().fetchConversations();
    } catch (e) {
      console.error("sendFile error:", e);
    }
  },

  // ── Mark as read ──
  markAsRead: async (convId) => {
    try {
      await chatApi.markAsRead(convId);
    } catch (e) {
      console.error("markAsRead error:", e);
    }
  },

  // ── Start conversation (từ add friend) ──
  startConversation: async (targetUser) => {
    try {
      const res = await chatApi.createConversation({
        memberIds: [targetUser.id],
        roomType: "DM",
      });
      const conv = res.data ?? res;
      const newConv = conv.result ?? conv.data ?? conv;

      // Refresh conversations list
      await get().fetchConversations();

      // Set active conversation
      const convId =
        newConv.id ?? newConv.conversationId ?? newConv.conversation_id;
      if (convId) {
        get().setActiveId(convId);
      }

      return newConv;
    } catch (e) {
      console.error("startConversation error:", e);
      throw e;
    }
  },

  // ── Helpers ──
  getActiveConversation: () => {
    const { conversations, activeId } = get();
    return conversations.find((c) => c.id === activeId) ?? null;
  },

  getCurrentMessages: () => {
    const { messages, activeId } = get();
    return messages[activeId] || [];
  },
}));
