import { AVATAR_PALETTE } from "../configs/chat.config";

export const colorFor = (name) =>
  AVATAR_PALETTE[name.charCodeAt(0) % AVATAR_PALETTE.length];

export const getCurrentTime = () =>
  new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" });

export const cx = (...classes) => classes.filter(Boolean).join(" ");
