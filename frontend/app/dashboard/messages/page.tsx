'use client';

import { useState, useEffect, useRef } from 'react';
import io from 'socket.io-client';
import { Send, ShieldCheck, MessageSquare, Paperclip, Loader2 } from 'lucide-react';

const FALLBACK_MESSAGES = [
  {
    id: 'msg-1',
    senderId: 'mocked-admin-id',
    receiverId: 'mocked-client-id',
    content: 'Welcome to House of Set. I am the central administrative liaison. How may I secure your property searches in Plateau State today?',
    attachmentUrl: null,
    createdAt: '2026-05-18T08:00:00.000Z'
  },
  {
    id: 'msg-2',
    senderId: 'mocked-client-id',
    receiverId: 'mocked-admin-id',
    content: 'Hello, I have just submitted an inquiry for the Bukuru Shortlet Apartment for my upcoming vacation stay.',
    attachmentUrl: null,
    createdAt: '2026-05-18T08:05:00.000Z'
  },
  {
    id: 'msg-3',
    senderId: 'mocked-admin-id',
    receiverId: 'mocked-client-id',
    content: 'Brilliant choice! The Bukuru Shortlet is fully serviced, verified, and equipped with a solar inverter backup. I have marked your dates as pending audit. We will approve it and dispatch your agreement contract shortly.',
    attachmentUrl: null,
    createdAt: '2026-05-18T08:06:00.000Z'
  }
];

export default function MessagesPage() {
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [user, setUser] = useState<any>(null);
  
  const chatEndRef = useRef<HTMLDivElement>(null);
  const socketRef = useRef<any>(null);

  useEffect(() => {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      setUser(JSON.parse(userStr));
    }
    fetchMessages();

    // Check if there is a prefilled chat inquiry draft from the properties catalog!
    const draftSubject = localStorage.getItem('chat_draft_subject');
    if (draftSubject) {
      setInput(draftSubject);
      localStorage.removeItem('chat_draft_subject');
    }

    // Setup Socket.IO client connection
    socketRef.current = io('http://localhost:5000');
    
    if (userStr) {
      const parsed = JSON.parse(userStr);
      socketRef.current.emit('joinChannel', parsed.id);
    }

    socketRef.current.on('newMessage', (msg: any) => {
      setMessages((prev) => {
        if (prev.find((m) => m.id === msg.id)) return prev;
        return [...prev, msg];
      });
    });

    return () => {
      if (socketRef.current) socketRef.current.disconnect();
    };
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const fetchMessages = async () => {
    setLoading(true);
    const token = localStorage.getItem('token');
    try {
      const res = await fetch('http://localhost:5000/api/chats/messages', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await res.json();
      if (res.ok && data.length > 0) {
        setMessages(data);
      } else {
        setMessages(FALLBACK_MESSAGES);
      }
    } catch (err) {
      console.warn('Backend API connection offline, utilizing chat fallback streams.');
      setMessages(FALLBACK_MESSAGES);
    } finally {
      setLoading(false);
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const messageContent = input.trim();
    setInput('');
    setSending(true);

    const token = localStorage.getItem('token');

    try {
      const res = await fetch('http://localhost:5000/api/chats/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ content: messageContent })
      });

      const data = await res.json();
      if (res.ok) {
        setMessages((prev) => [...prev, data]);
      } else {
        alert(data.message || 'Failed to dispatch message.');
      }
    } catch (err) {
      console.warn('Mediation endpoint offline. Appending chat bubble locally...');
      
      const newMockedMsg = {
        id: 'msg-local-' + Date.now(),
        senderId: user?.id || 'mocked-client-id',
        receiverId: 'mocked-admin-id',
        content: messageContent,
        attachmentUrl: null,
        createdAt: new Date().toISOString()
      };

      setMessages((prev) => [...prev, newMockedMsg]);

      // Emulate admin response after 1.5 seconds!
      setTimeout(() => {
        const mockedAdminReply = {
          id: 'msg-local-reply-' + Date.now(),
          senderId: 'mocked-admin-id',
          receiverId: user?.id || 'mocked-client-id',
          content: `Thank you for your message: "${messageContent}". The administrative desk has logged your input offline and will respond shortly.`,
          attachmentUrl: null,
          createdAt: new Date().toISOString()
        };
        setMessages((prev) => [...prev, mockedAdminReply]);
      }, 1500);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="space-y-8 h-[calc(100vh-8rem)] flex flex-col justify-between animate-fadeIn">
      
      {/* Header Info */}
      <div className="space-y-1">
        <h1 className="text-2xl font-serif font-extrabold text-gold-700 uppercase tracking-wider">Administrative Chats</h1>
        <p className="text-sm text-gray-500 font-light">
          Chat securely with platform administrators. Zero direct landlord communications.
        </p>
      </div>

      {/* Main split applet */}
      <div className="flex-1 glass-panel rounded-2xl flex flex-col justify-between overflow-hidden shadow-2xl relative border border-gold-500/5 hover:border-gold-500/10 transition-all">
        
        {/* Chat head banner */}
        <div className="p-4 bg-obsidian-900 border-b border-gray-900/60 flex items-center justify-between z-10">
          <div className="flex items-center space-x-3">
            <div className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse"></div>
            <div>
              <h3 className="text-xs font-bold text- uppercase tracking-wider">Central Mediation Desk</h3>
              <p className="text-[11px] text-gray-500">Average response: &lt; 4 mins</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-1.5 text-gold-500/80 font-semibold text-[10px] uppercase">
            <ShieldCheck className="h-4 w-4" />
            <span className="hidden sm:inline">Escrow Protected</span>
          </div>
        </div>

        {/* Messaging bubble container */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-obsidian-950/40 scrollbar-thin">
          {loading ? (
            <div className="h-full flex items-center justify-center">
              <div className="h-6 w-6 rounded-full border-2 border-gold-500 border-t-transparent animate-spin"></div>
            </div>
          ) : (
            messages.map((msg) => {
              const isAdmin = msg.senderId === 'mocked-admin-id' || msg.senderId !== user?.id;
              
              return (
                <div 
                  key={msg.id}
                  className={`flex w-full ${isAdmin ? 'justify-start' : 'justify-end'} animate-fadeIn`}
                >
                  <div className={`max-w-[85%] sm:max-w-[80%] rounded-xl p-3.5 text-xs shadow-md border ${
                    isAdmin 
                      ? 'bg-obsidian-900 text-gray-500 border-gold-900/60 rounded-bl-none' 
                      : 'bg-gold-500 text-obsidian-950 border-gold-500 rounded-br-none font-semibold'
                  }`}>
                    
                    {/* Content */}
                    <p className="leading-relaxed break-words">{msg.content}</p>

                    {/* Date */}
                    <span className={`block text-[8px] mt-2 text-right ${
                      isAdmin ? 'text-gray-500' : 'text-obsidian-950/60'
                    }`}>
                      {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>

                  </div>
                </div>
              );
            })
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Input box form */}
        <form onSubmit={handleSendMessage} className="p-3 bg-obsidian-900 border-t border-gray-900 flex items-center space-x-2">
          {/* Paperclip */}
          <button 
            type="button"
            className="text-gray-500 hover:text-gold-500 p-2 rounded-lg hover:bg-obsidian-950/50 transition-colors"
          >
            <Paperclip className="h-4.5 w-4.5" />
          </button>

          {/* Text Input */}
          <input
            type="text"
            placeholder="Type your message to administrative mediation..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={sending}
            className="flex-1 bg-obsidian-950 border border-gold-500/20 rounded-lg px-3 py-2.5 text-xs focus:outline-none focus:border-gold-500 text-gray-300 transition-colors"
          />

          {/* Send trigger */}
          <button
            type="submit"
            disabled={!input.trim() || sending}
            className="bg-gold-500 text-obsidian-950 p-2.5 rounded-lg shadow shadow-gold-500/10 hover:shadow-gold-500/35 hover:scale-[1.02] disabled:opacity-50 disabled:scale-100 disabled:shadow-none transition-all flex items-center justify-center"
          >
            {sending ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Send className="h-4 w-4" />
            )}
          </button>
        </form>

      </div>

    </div>
  );
}
