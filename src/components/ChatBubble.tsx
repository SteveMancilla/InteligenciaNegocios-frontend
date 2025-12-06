import React from "react";

interface ChatBubbleProps {
  onClick: () => void;
}

export const ChatBubble: React.FC<ChatBubbleProps> = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="
        fixed bottom-6 right-6 z-50
        w-16 h-16 rounded-full
        bg-gradient-to-br from-blue-500 to-indigo-600
        shadow-xl shadow-indigo-900/40
        flex items-center justify-center
        text-white text-3xl
        
        hover:scale-110 transition-all
        animate-pulse
      "
    >
      💬
    </button>
  );
};