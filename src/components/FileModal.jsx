import { useRef } from "react";

const OPTIONS = [
  { type: "image", icon: "🖼️", label: "Ảnh / Video", sub: "Từ thư viện hoặc camera", accept: "image/*,video/*" },
  { type: "file",  icon: "📄", label: "Tài liệu",     sub: "PDF, Word, Excel, ZIP…",  accept: "*/*" },
];

export default function FileModal({ onSelectFile, onClose }) {
  const inputRef = useRef(null);

  const handleClick = (accept) => {
    if (inputRef.current) {
      inputRef.current.accept = accept;
      inputRef.current.click();
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      onSelectFile(file);
    }
    // Reset input để có thể chọn lại cùng 1 file
    e.target.value = "";
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal__title">Đính kèm</div>
        {OPTIONS.map((opt) => (
          <button
            key={opt.type}
            className="modal__option"
            onClick={() => handleClick(opt.accept)}
          >
            <span className="modal__option-icon">{opt.icon}</span>
            <div>
              <div className="modal__option-label">{opt.label}</div>
              <div className="modal__option-sub">{opt.sub}</div>
            </div>
          </button>
        ))}
        <button className="modal__cancel" onClick={onClose}>Hủy</button>
      </div>

      {/* Hidden file input */}
      <input
        ref={inputRef}
        type="file"
        style={{ display: "none" }}
        onChange={handleFileChange}
      />
    </div>
  );
}
