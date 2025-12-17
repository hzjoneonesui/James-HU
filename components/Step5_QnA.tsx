
import React, { useState, useRef, useEffect } from 'react';
import { Bot, User, Send, BrainCircuit, Settings2, BookOpen, Info, ArrowRight, Loader2, Sparkles, MessageSquare } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

interface Props {
  onNext: () => void;
}

interface Message {
  id: number;
  sender: 'ai' | 'user';
  text: string;
  type?: 'suggestion' | 'update';
}

// Simple Markdown Renderer to handle bold, headers, and lists
const SimpleMarkdown = ({ content }: { content: string }) => {
  const lines = content.split('\n');
  return (
    <div className="space-y-1">
      {lines.map((line, idx) => {
        // Headers (### )
        if (line.startsWith('### ')) {
          return <h3 key={idx} className="text-sm font-bold text-gray-800 mt-2 mb-1">{line.replace('### ', '')}</h3>;
        }
        // Bold (** **) logic is handled within normal lines
        
        // List items (- )
        if (line.trim().startsWith('- ')) {
           const text = line.trim().replace('- ', '');
           return (
             <div key={idx} className="flex items-start gap-2 ml-1">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-2 shrink-0"></span>
                <span dangerouslySetInnerHTML={{ __html: parseBold(text) }} />
             </div>
           );
        }

        // Standard line
        if (line.trim() === '') return <br key={idx} />;

        return <div key={idx} dangerouslySetInnerHTML={{ __html: parseBold(line) }} />;
      })}
    </div>
  );
};

// Helper to replace **text** with <strong>text</strong>
const parseBold = (text: string) => {
    return text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
};

const Step5_QnA: React.FC<Props> = ({ onNext }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
        id: 0,
        sender: 'ai',
        text: "蒋医生，基于当前已锁定的“可摘式颌垫修复+全冠固定修复”方案，我注意到患者存在较长的**夜磨牙病史**。这一点可能会对远期修复体的留存率产生干扰。\n\n在我们进入下一步之前，是否需要针对**前牙区材料选择**做一次风险复核？",
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatSessionRef = useRef<any>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  // Initialize Chat Session with Patient Context
  useEffect(() => {
    const initChat = () => {
        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
            chatSessionRef.current = ai.chats.create({
                model: 'gemini-2.5-flash',
                config: {
                    systemInstruction: `You are RestoGenius, an advanced Dental AI Copilot assisting Dr. Jiang (蒋医生). 
                    
                    Current Patient Case:
                    - ID: P-2023001
                    - Subject: Female, 34 years old.
                    - Chief Complaint: Decreased chewing efficiency.
                    - Key Findings: Generalized Grade III tooth wear, history of bruxism (night grinding), loss of Vertical Dimension of Occlusion (VDO).
                    - Diagnosis: Pulp necrosis (25,26,34,46), Missing teeth (37,47).
                    - Proposed Plan: Sequential Occlusal Reconstruction (Splint therapy -> VDO elevation -> Crowns/Veneers).

                    Your Role:
                    Act as a senior specialist consultant. Discuss risks, material choices (Zirconia vs E.max), and prognosis. 
                    You must be professional, concise, and evidence-based. 
                    ALWAYS address the user as "蒋医生" (Dr. Jiang).
                    Since the patient has bruxism, prioritize mechanical durability discussions.
                    Output format: Use bolding (**text**) for emphasis. Use lists (- item) for clear structure. Do not use complex tables.`,
                }
            });
        } catch (e) {
            console.error("Failed to initialize AI", e);
        }
    };
    initChat();
  }, []);

  const handleSuggestionClick = (suggestion: string) => {
      // Trigger the send immediately
      sendMessageToAI(suggestion);
  };

  const handleSend = () => {
      if (!input.trim() || isLoading) return;
      sendMessageToAI(input);
  };

  const sendMessageToAI = async (userText: string) => {
      setInput('');
      setIsLoading(true);
      addMessage('user', userText);

      try {
          if (!chatSessionRef.current) {
               // Re-init if missing (fallback)
               const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
               chatSessionRef.current = ai.chats.create({ model: 'gemini-2.5-flash' });
          }

          const result = await chatSessionRef.current.sendMessage({ message: userText });
          const responseText = result.text;
          
          addMessage('ai', responseText);
      } catch (error) {
          console.error("GenAI Error:", error);
          addMessage('ai', "**网络连接异常**，无法连接到智能体大脑。请检查 API Key 配置。");
      } finally {
          setIsLoading(false);
      }
  };

  const addMessage = (sender: 'ai' | 'user', text: string, type?: 'suggestion' | 'update') => {
      setMessages(prev => [...prev, { id: prev.length, sender, text, type }]);
  };

  return (
    // Updated height to h-[calc(100vh-100px)]
    <div className="max-w-6xl mx-auto p-4 md:p-6 fade-in h-[calc(100vh-100px)] flex flex-col gap-4">
      
      {/* 1. Page Header: Collaborative Peer Tone */}
      <div className="shrink-0 mb-2 pl-1">
          <h1 className="text-2xl font-normal text-gray-800 flex items-center gap-3">
             <BrainCircuit className="text-blue-600 stroke-1" size={28} />
             方案协作与风险复核
          </h1>
          <p className="text-gray-500 text-sm mt-1 ml-10">
              与智能体共同审视已锁定方案，排查潜在盲点
          </p>
      </div>

      {/* 2. Main Workspace */}
      <div className="flex-1 bg-white rounded-3xl shadow-2xl shadow-gray-200/50 border border-gray-100 overflow-hidden flex flex-col min-h-0 relative">
          
          {/* Subtle Context Bar */}
          <div className="px-6 py-3 border-b border-gray-50 bg-slate-50/50 flex items-center justify-between text-xs sm:text-sm backdrop-blur-sm z-10">
              <div className="flex items-center gap-2 text-gray-500">
                  <div className="p-1 bg-white rounded shadow-sm border border-gray-100">
                      <Settings2 size={12} className="text-blue-500" />
                  </div>
                  <span>当前讨论基础：</span>
                  <span className="font-bold text-gray-800 bg-white/50 px-2 py-0.5 rounded border border-gray-100 shadow-sm">方案一：可摘式颌垫修复 + 全冠固定修复</span>
              </div>
              <div className="hidden sm:flex items-center gap-2 text-orange-600/80 font-medium bg-orange-50 px-2 py-1 rounded-lg border border-orange-100 text-xs">
                  <Sparkles size={10} fill="currentColor" />
                  <span>焦点：夜磨牙背景下的材料安全性</span>
              </div>
          </div>

          {/* Chat Area */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/30 scroll-smooth">
              {messages.map((msg) => (
                  <div key={msg.id} className={`flex gap-4 ${msg.sender === 'user' ? 'flex-row-reverse' : ''} animate-in fade-in slide-in-from-bottom-4 duration-500`}>
                      {/* Avatar */}
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 shadow-sm border-2 ${
                          msg.sender === 'ai' 
                          ? 'bg-white border-white text-blue-600 shadow-blue-100' 
                          : 'bg-blue-600 border-blue-600 text-white'
                      }`}>
                          {msg.sender === 'ai' ? <Bot size={20} /> : <User size={20} />}
                      </div>

                      {/* Message Bubble - Removed name headers */}
                      <div className={`max-w-[85%] md:max-w-[75%] flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                          <div className={`px-6 py-4 text-[15px] leading-relaxed shadow-sm relative group transition-all duration-300 ${
                              msg.sender === 'ai' 
                                ? 'bg-white text-gray-800 rounded-2xl rounded-tl-sm border border-gray-100 hover:shadow-md' 
                                : 'bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-2xl rounded-tr-sm shadow-blue-200'
                          }`}>
                              {msg.sender === 'ai' ? <SimpleMarkdown content={msg.text} /> : msg.text}
                          </div>
                      </div>
                  </div>
              ))}
              
              {isLoading && (
                  <div className="flex gap-4 animate-in fade-in slide-in-from-bottom-2">
                      <div className="w-10 h-10 rounded-full bg-white border-2 border-white text-blue-600 flex items-center justify-center shrink-0 shadow-sm shadow-blue-100">
                          <Bot size={20} />
                      </div>
                      <div className="px-5 py-4 bg-white border border-gray-100 rounded-2xl rounded-tl-sm shadow-sm flex items-center gap-3">
                          <Loader2 size={18} className="animate-spin text-blue-600" />
                          <span className="text-sm text-gray-500 font-medium">正在分析临床数据...</span>
                      </div>
                  </div>
              )}
              
              <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-5 bg-white border-t border-gray-100 z-10 shrink-0 relative">
             {/* Gradient fade at top of input area */}
             <div className="absolute top-0 left-0 right-0 h-6 -mt-6 bg-gradient-to-t from-white to-transparent pointer-events-none"></div>

             {/* Suggestions: Clinical Scenarios */}
             {messages.length < 3 && !isLoading && (
                 <div className="flex gap-2 mb-4 overflow-x-auto pb-1 no-scrollbar pl-1">
                     {[
                        '高美观要求下，如何平衡前牙崩瓷风险？', 
                        '查看同类磨牙症病例的5年成功率数据', 
                        '当前的夜磨牙垫设计是否足够安全？'
                     ].map((q, i) => (
                         <button 
                            key={i}
                            onClick={() => handleSuggestionClick(q)}
                            className="whitespace-nowrap flex items-center gap-2 bg-blue-50 text-blue-700 hover:bg-blue-100 hover:text-blue-800 border border-blue-100 text-xs px-4 py-2.5 rounded-full transition-all duration-200 font-medium active:scale-95"
                         >
                             <MessageSquare size={12} className="opacity-50"/>
                             {q}
                         </button>
                     ))}
                 </div>
             )}
             
             <div className="relative group">
                 <input
                    type="text"
                    value={input}
                    disabled={isLoading}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    placeholder={isLoading ? "AI 正在回复中..." : "输入您的临床顾虑，我们共同推演..."}
                    className="w-full bg-gray-50 border-transparent focus:bg-white border focus:border-blue-200 rounded-2xl pl-6 pr-16 py-4 focus:outline-none focus:ring-4 focus:ring-blue-50/50 transition-all shadow-inner text-gray-900 placeholder:text-gray-400 font-medium"
                 />
                 <button 
                    onClick={handleSend}
                    disabled={isLoading || !input.trim()}
                    className="absolute right-2 top-2 bottom-2 aspect-square bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all flex items-center justify-center shadow-md shadow-blue-200 disabled:shadow-none disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed transform hover:scale-105 active:scale-95"
                 >
                     <Send size={18} />
                 </button>
             </div>
          </div>
      </div>

      {/* 3. Bottom Action: Standard System CTA */}
      <div className="shrink-0 flex flex-col items-center justify-center pt-2 pb-1 gap-3">
         <button
            onClick={onNext}
            className="group bg-blue-600 hover:bg-blue-700 text-white font-medium px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition-all flex items-center gap-3 transform hover:-translate-y-0.5"
          >
             <BookOpen size={18} className="text-blue-100 group-hover:text-white transition-colors" />
             <span className="text-base tracking-wide">病例检索</span>
             <ArrowRight size={18} className="text-blue-200 group-hover:text-white group-hover:translate-x-1 transition-all" />
          </button>
          
          <div className="flex items-center gap-1.5 text-[11px] text-gray-400 bg-gray-100/50 px-3 py-1 rounded-full">
              <Info size={12} className="text-gray-400"/>
              <span>仅补充文献与随访证据，<span className="font-medium text-gray-500">不会修改当前已锁定的方案内容</span></span>
          </div>
      </div>

    </div>
  );
};

export default Step5_QnA;
