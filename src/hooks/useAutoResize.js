import { useRef } from "react";
import { CHAT_CONFIG } from "../configs/chat.config";

export function useAutoResize() {
  const ref = useRef(null);

  const resize = () => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, CHAT_CONFIG.maxTextareaHeight) + "px";
  };

  const reset = () => {
    if (ref.current) ref.current.style.height = "auto";
  };

  return { ref, resize, reset };
}
