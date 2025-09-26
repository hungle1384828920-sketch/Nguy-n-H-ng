import React from 'react';
import BookIcon from './icons/BookIcon';

interface SidebarProps {
  onTopicSelect: (topic: string) => void;
}

const suggestedTopics = [
  'Giải thích về quang hợp cho học sinh lớp 6',
  'Tóm tắt nội dung chính của "Truyện Kiều"',
  'Sự khác biệt giữa động cơ xăng và động cơ diesel',
  'Các định luật Newton về chuyển động là gì?',
  'Hướng dẫn giải một bài toán tích phân đơn giản',
  'Làm thế nào để học từ vựng tiếng Anh hiệu quả?',
  'Trình bày các sự kiện chính của Cách mạng Tháng Tám 1945.',
];

const Sidebar: React.FC<SidebarProps> = ({ onTopicSelect }) => {
  return (
    <aside className="w-full md:w-80 bg-slate-800/50 border-b md:border-b-0 md:border-r border-slate-700 p-4 flex flex-col flex-shrink-0 overflow-y-auto">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-slate-700 p-2 rounded-lg">
          <BookIcon />
        </div>
        <h2 className="text-xl font-semibold text-slate-200">Chủ đề gợi ý</h2>
      </div>
      <p className="text-sm text-slate-400 mb-6">
        Chọn một chủ đề bên dưới để bắt đầu, hoặc tự đặt câu hỏi của riêng bạn!
      </p>
      <div className="space-y-3">
        {suggestedTopics.map((topic, index) => (
          <button
            key={index}
            onClick={() => onTopicSelect(topic)}
            className="w-full text-left p-3 rounded-lg bg-slate-700/70 hover:bg-slate-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <span className="text-sm text-slate-300">{topic}</span>
          </button>
        ))}
      </div>
    </aside>
  );
};

export default Sidebar;
