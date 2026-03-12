import { useState } from "react";
import { QUICK_EMOJIS } from "../configs/mockData";
import { useAutoResize } from "../hooks/useAutoResize";

export default function InputArea({ onSend, onAttach }) {
  const [text,      setText]      = useState("");
  const [showEmoji, setShowEmoji] = useState(false);
  const { ref, resize, reset } = useAutoResize();

  const handleSend = () => {
    if (!text.trim()) return;
    onSend(text);
    setText("");
    setShowEmoji(false);
    reset();
  };

  return (
    <div className="input-area">
      {showEmoji && (
        <div className="emoji-tray">
          {QUICK_EMOJIS.map((e) => (
            <button key={e} className="emoji-tray__btn" onClick={() => setText((p) => p + e)}>
              {e}
            </button>
          ))}
        </div>
      )}

      <div className="input-row">
        <button className="attach-btn" onClick={onAttach}>＋</button>

        <div className="input-box">
          <textarea
            ref={ref}
            rows={1}
            placeholder="Nhắn tin..."
            value={text}
            onChange={(e) => { setText(e.target.value); resize(); }}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSend(); }
            }}
          />
          <button className="emoji-toggle-btn" onClick={() => setShowEmoji((p) => !p)}>
            😊
          </button>
        </div>

        <button className="send-btn" disabled={!text.trim()} onClick={handleSend}>▶</button>
      </div>
    </div>
  );
}