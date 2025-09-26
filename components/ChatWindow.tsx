import React, { useState, useEffect, useRef, useCallback, useImperativeHandle, forwardRef } from 'react';
import type { Chat } from '@google/genai';
import { initializeChat } from '../services/geminiService';
import { Role, Message } from '../types';
import ChatMessage from './ChatMessage';
import ChatInput from './ChatInput';
import LoadingSpinner from './LoadingSpinner';
import BotIcon from './icons/BotIcon';

export interface ChatWindowHandle {
  sendMessage: (message: string) => void;
}

const ChatWindow: React.ForwardRefRenderFunction<ChatWindowHandle, {}> = (props, ref) => {
  const [chat, setChat] = useState<Chat | null>(null);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: Role.MODEL,
      text: 'Xin chào! Tôi là HungBotAI. Bạn cần giúp gì trong học tập hôm nay?',
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const chatSession = initializeChat();
      setChat(chatSession);
    } catch (error) {
      console.error('Lỗi khởi tạo chat:', error);
      setMessages((prev) => [
        ...prev,
        {
          role: Role.MODEL,
          text: 'Rất tiếc, đã có lỗi xảy ra khi kết nối với trợ lý AI. Vui lòng kiểm tra lại API key và làm mới trang.',
        },
      ]);
    }
  }, []);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSendMessage = useCallback(async (userInput: string) => {
    if (!chat || isLoading || !userInput.trim()) return;

    setIsLoading(true);
    const userMessage: Message = { role: Role.USER, text: userInput };
    setMessages((prevMessages) => [...prevMessages, userMessage]);

    try {
      const stream = await chat.sendMessageStream({ message: userInput });
      
      let modelResponse = '';
      setMessages((prev) => [...prev, { role: Role.MODEL, text: '' }]);

      for await (const chunk of stream) {
        modelResponse += chunk.text;
        setMessages((prev) => {
          const newMessages = [...prev];
          newMessages[newMessages.length - 1].text = modelResponse;
          return newMessages;
        });
      }
    } catch (error) {
      console.error('Lỗi gửi tin nhắn:', error);
      const errorMessage: Message = {
        role: Role.MODEL,
        text: 'Ôi, có vẻ đã xảy ra lỗi. Tôi không thể xử lý yêu cầu của bạn lúc này.',
      };
      setMessages((prev) => {
          const newMessages = [...prev];
          newMessages[newMessages.length - 1] = errorMessage;
          return newMessages;
      });
    } finally {
      setIsLoading(false);
    }
  }, [chat, isLoading]);
  
  useImperativeHandle(ref, () => ({
    sendMessage: (message: string) => {
      handleSendMessage(message);
    },
  }));

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <div ref={chatContainerRef} className="flex-1 overflow-y-auto p-6 space-y-6">
        {messages.map((msg, index) => (
          <ChatMessage key={index} message={msg} />
        ))}
        {isLoading && messages[messages.length - 1].role === Role.USER && (
          <div className="flex justify-start items-center space-x-4">
            <div className="w-10 h-10 flex-shrink-0">
               <div className="w-10 h-10 rounded-full bg-slate-600 flex items-center justify-center flex-shrink-0 border-2 border-slate-500">
                  <BotIcon />
               </div>
            </div>
            <div className="flex items-center space-x-2">
               <LoadingSpinner />
               <span className="text-slate-400 text-sm">HungBotAI đang suy nghĩ...</span>
            </div>
          </div>
        )}
      </div>
      <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
    </div>
  );
};

export default forwardRef(ChatWindow);
