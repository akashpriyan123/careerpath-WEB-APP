import { useState, useRef, useEffect } from 'react';
import { Bot, Send, User } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import LockedFeature from '../../components/common/LockedFeature';

export default function EpAi() {
    const { user } = useAuth();
    const [messages, setMessages] = useState([
        { id: '1', role: 'bot', text: "Hello! I'm EP AI. I'm currently learning and will be ready to help you with your doubts soon. You can still ask me questions, and I'll log them for my training!" }
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMsg = input.trim();
        setInput('');
        setLoading(true);

        // Add user message to UI
        const newMessages = [...messages, { id: Date.now().toString(), role: 'user', text: userMsg }];
        setMessages(newMessages);

        try {
            // Log to Firestore
            if (user?.uid) {
                await addDoc(collection(db, 'chat_logs'), {
                    userId: user.uid,
                    message: userMsg,
                    timestamp: serverTimestamp(),
                    // Context (optional, could be passed via props if integrated in TopicView)
                    subject: 'General',
                    topicId: null
                });
            }

            // Simulate bot delay response
            setTimeout(() => {
                setMessages(prev => [...prev, {
                    id: (Date.now() + 1).toString(),
                    role: 'bot',
                    text: "Thanks for your question! I've noted it down. Once fully active, I'll be able to explain this concept in detail."
                }]);
                setLoading(false);
            }, 1000);

        } catch (error) {
            console.error("Error logging chat:", error);
            setLoading(false);
        }
    };

    return (
        <div className="h-[calc(100vh-140px)] flex flex-col max-w-4xl mx-auto animate-fadeIn">
            {/* Header */}
            <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 to-violet-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200">
                    <Bot size={28} />
                </div>
                <div>
                    <h1 className="text-2xl font-bold text-primary">EP AI Doubt Solver</h1>
                    <p className="text-secondary">Instant answers to your study questions (Coming Soon)</p>
                </div>
            </div>

            {/* Chat Interface */}
            <LockedFeature
                title="EP AI is Training"
                description="Our AI tutor is currently learning from thousands of exam questions to provide you with accurate, instant doubt resolution. Join the waitlist to get early access."
                featureId="ep_ai"
            >
                <div className="flex-1 flex flex-col h-full opacity-60">
                    {/* Fake Chat Preview */}
                    <div className="flex-1 p-6 space-y-6">
                        <div className="flex gap-4 ml-auto flex-row-reverse">
                            <div className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center flex-shrink-0"><User size={16} /></div>
                            <div className="p-4 rounded-2xl bg-indigo-600 text-white rounded-tr-none shadow-sm"><p>How do I solve complex circuit problems?</p></div>
                        </div>
                        <div className="flex gap-4">
                            <div className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center flex-shrink-0"><Bot size={16} /></div>
                            <div className="p-4 rounded-2xl bg-white text-slate-800 border border-slate-100 rounded-tl-none shadow-sm">
                                <p>To solve complex circuits, try using Kirchhoff's Laws. First, identify the loops and junctions...</p>
                            </div>
                        </div>
                        <div className="flex gap-4 ml-auto flex-row-reverse">
                            <div className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center flex-shrink-0"><User size={16} /></div>
                            <div className="p-4 rounded-2xl bg-indigo-600 text-white rounded-tr-none shadow-sm"><p>Can you give me an example?</p></div>
                        </div>
                    </div>
                </div>
            </LockedFeature>
        </div>
    );
}
