
import React from 'react';
import { Message, Role } from '../types';
import BotIcon from './icons/BotIcon';
import UserIcon from './icons/UserIcon';

interface ChatMessageProps {
  message: Message;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isUser = message.role === Role.USER;

  const wrapperClasses = isUser ? 'justify-end' : 'justify-start';
  const messageClasses = isUser
    ? 'bg-blue-600 text-white rounded-br-none'
    : 'bg-slate-700 text-slate-200 rounded-bl-none';

  return (
    <div className={`flex items-start gap-4 ${wrapperClasses}`}>
      {!isUser && (
        <div className="w-10 h-10 rounded-full bg-slate-600 flex items-center justify-center flex-shrink-0 border-2 border-slate-500">
          <BotIcon />
        </div>
      )}
      <div
        className={`max-w-xl p-4 rounded-2xl shadow-md whitespace-pre-wrap ${messageClasses}`}
        style={{ overflowWrap: 'break-word', wordWrap: 'break-word' }}
      >
        {message.text}
      </div>
       {isUser && (
        <div className="w-10 h-10 rounded-full bg-slate-600 flex items-center justify-center flex-shrink-0 border-2 border-slate-500">
          <UserIcon />
        </div>
      )}
    </div>
  );
};

export default ChatMessage;
