import axios from "../configs/axios.config";

const backendUrl = import.meta.env.VITE_BACKEND_URL;

const chatApi = {
  // Lấy danh sách conversations của user đang đăng nhập
  getConversations: async () => {
    const response = await axios.get(`${backendUrl}/api/v1/conversations`);
    return response;
  },

  // Lấy messages của 1 conversation
  getMessages: async (conversationId, params = {}) => {
    const response = await axios.get(
      `${backendUrl}/api/v1/conversations/${conversationId}/messages`,
      { params },
    );
    return response;
  },

  // Gửi tin nhắn text
  sendMessage: async (conversationId, { content, messageType = "text" }) => {
    const response = await axios.post(
      `${backendUrl}/api/v1/conversations/${conversationId}/messages`,
      { content, messageType },
    );
    return response;
  },

  // Upload file đính kèm
  uploadFile: async (conversationId, file) => {
    const formData = new FormData();
    formData.append("file", file);
    const response = await axios.post(
      `${backendUrl}/api/v1/conversations/${conversationId}/messages/file`,
      formData,
      { headers: { "Content-Type": "multipart/form-data" } },
    );
    return response;
  },

  // Tạo conversation mới (DM hoặc group)
  createConversation: async ({ memberIds, roomType = "DM" }) => {
    const response = await axios.post(`${backendUrl}/api/v1/conversations`, {
      memberIds,
      roomType,
    });
    return response;
  },

  // Lấy thông tin chi tiết 1 conversation (members, etc.)
  getConversationDetail: async (conversationId) => {
    const response = await axios.get(
      `${backendUrl}/api/v1/conversations/${conversationId}`,
    );
    return response;
  },

  // Đánh dấu đã đọc
  markAsRead: async (conversationId) => {
    const response = await axios.post(
      `${backendUrl}/api/v1/conversations/${conversationId}/read`,
    );
    return response;
  },

  // Tìm user theo số điện thoại
  searchUserByPhone: async (phone) => {
    const response = await axios.get(`${backendUrl}/api/v1/users/search`, {
      params: { phone },
    });
    return response;
  },
};

export default chatApi;
