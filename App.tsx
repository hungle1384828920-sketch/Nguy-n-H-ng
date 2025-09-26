import React, { useRef } from 'react';
import ChatWindow, { ChatWindowHandle } from './components/ChatWindow';
import Sidebar from './components/Sidebar';

const App: React.FC = () => {
  const chatWindowRef = useRef<ChatWindowHandle>(null);

  const handleTopicSelect = (topic: string) => {
    chatWindowRef.current?.sendMessage(topic);
  };

  return (
    <div className="bg-slate-900 h-screen flex flex-col items-center justify-center text-white font-sans p-2 sm:p-4">
      <div className="w-full max-w-7xl h-full flex flex-col md:flex-row bg-slate-800 rounded-2xl shadow-2xl border border-slate-700 overflow-hidden">
        <Sidebar onTopicSelect={handleTopicSelect} />

        <main className="flex-1 flex flex-col overflow-hidden">
          <header className="flex items-center justify-center p-4 border-b border-slate-700 shadow-md flex-shrink-0">
            <h1 className="text-xl md:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-300">
              HungBotAI - Không gian học tập
            </h1>
          </header>
          <ChatWindow ref={chatWindowRef} />
           <footer className="text-center p-2 text-xs text-slate-500 border-t border-slate-700 flex-shrink-0">
            <p>Cung cấp bởi Google Gemini. Được thiết kế để chia sẻ và khám phá kiến thức.</p>
          </footer>
        </main>
      </div>
    </div>
  );
};

export default App;
