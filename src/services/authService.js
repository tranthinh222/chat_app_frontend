import axios from "../configs/axios.config";

const authApi = {
  login: async ({ email, password }) => {
    const backendUrl = import.meta.env.VITE_BACKEND_URL;
    const response = await axios.post(`${backendUrl}/api/v1/auth/login`, {
      email,
      password,
    });
    return response;
  },

  register: async ({ username, email, password, phone, role }) => {
    const backendUrl = import.meta.env.VITE_BACKEND_URL;
    const response = await axios.post(`${backendUrl}/api/v1/auth/register`, {
      username,
      email,
      password,
      phone,
      role,
    });
    return response;
  },

  logout: async () => {
    const backendUrl = import.meta.env.VITE_BACKEND_URL;
    const response = await axios.post(`${backendUrl}/api/v1/auth/logout`);
    return response;
  },

  fetchAccount: async () => {
    const backendUrl = import.meta.env.VITE_BACKEND_URL;
    const response = await axios.get(`${backendUrl}/api/v1/auth/account`);
    return response;
  },

  refreshToken: async () => {
    const backendUrl = import.meta.env.VITE_BACKEND_URL;
    const response = await axios.post(
      `${backendUrl}/api/v1/auth/refresh_token`,
    );
    return response;
  },

  forgotPassword: async ({ email }) => {
    const backendUrl = import.meta.env.VITE_BACKEND_URL;
    const response = await axios.post(
      `${backendUrl}/api/v1/auth/forgot-password`,
      { email },
    );
    return response;
  },

  verifyOtp: async ({ email, otp }) => {
    const backendUrl = import.meta.env.VITE_BACKEND_URL;
    const response = await axios.post(`${backendUrl}/api/v1/auth/verify-otp`, {
      email,
      otp,
    });
    return response;
  },

  resetPassword: async ({ resetToken, newPassword }) => {
    const backendUrl = import.meta.env.VITE_BACKEND_URL;
    const response = await axios.post(
      `${backendUrl}/api/v1/auth/reset-password`,
      {
        resetToken,
        newPassword,
      },
    );
    return response;
  },

  uploadAvatar: async (file, userId) => {
    const backendUrl = import.meta.env.VITE_BACKEND_URL;
    const formData = new FormData();
    formData.append("avatar", file);
    const response = await axios.post(
      `${backendUrl}/api/v1/upload/avatar/${userId}`,
      formData,
      { headers: { "Content-Type": "multipart/form-data" } },
    );
    return response;
  },

  updateAvatarColor: async (color) => {
    const backendUrl = import.meta.env.VITE_BACKEND_URL;
    const response = await axios.put(`${backendUrl}/api/v1/users/avatar`, {
      avatarColor: color,
    });
    return response;
  },
};

export default authApi;
