export const CHAT_CONFIG = {
  typingDelayMin:    1200,
  typingDelayMax:    700,
  maxTextareaHeight: 100,
  reactionPickerSize: 7,
  groupMemberCount:  12,
};

export const AVATAR_PALETTE = [
  "#007aff", "#34c759", "#ff9f0a",
  "#ff3b30", "#af52de", "#5ac8fa", "#ff6b35",
];

export const GROUP_AVATAR_BG = "linear-gradient(135deg, #667eea, #764ba2)";

export const FAKE_ATTACHMENTS = {
  image: {
    type:   "image",
    imgUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80",
  },
  file: {
    type:     "file",
    fileName: "document.pdf",
    fileSize: "1.8 MB",
  },
};
