import { MessageCircle, X, Send, User, Bot, ExternalLink } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

const botQuestions = [
  "Hello! Welcome to Ghouri Health Services. How can we help you today?",
  "Thanks for reaching out! Could you please tell us which specific service you are looking for? (e.g., Nursing Staff, Physiotherapist, Baby-Care, Equipment)",
  "Got it. And what is your current location or city in Pakistan?",
  "Thank you. Could you also briefly describe the patient's condition or any special requirements you have?",
  "Perfect, I have noted all your details. Our representative will contact you shortly to arrange the best care. Please click the button below to send these details securely to our WhatsApp team!"
];

const WhatsAppWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [chatHistory, setChatHistory] = useState([
    { sender: 'bot', text: botQuestions[0] }
  ]);
  const [step, setStep] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  const companyWhatsApp = "923415231400";

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatHistory, isTyping]);

  const handleSend = () => {
    if (!message.trim() || isTyping) return;

    // Add user message to chat
    const userMsg = message;
    setChatHistory(prev => [...prev, { sender: 'user', text: userMsg }]);
    setMessage('');
    
    // Simulate bot typing
    setIsTyping(true);
    
    setTimeout(() => {
      setIsTyping(false);
      const nextStep = step + 1;
      
      if (nextStep < botQuestions.length) {
        setChatHistory(prev => [
          ...prev, 
          { sender: 'bot', text: botQuestions[nextStep] }
        ]);
        setStep(nextStep);
      }
    }, 1500);
  };

  const redirectToWhatsApp = () => {
    // Collect all user messages to send as context
    const userMessages = chatHistory.filter(msg => msg.sender === 'user').map(msg => msg.text);
    
    let formattedContext = "Hello Ghouri Health Services, I need assistance.\n\n*Details:*";
    if (userMessages.length > 0) formattedContext += `\n- Inquiry: ${userMessages[0]}`;
    if (userMessages.length > 1) formattedContext += `\n- Service needed: ${userMessages[1]}`;
    if (userMessages.length > 2) formattedContext += `\n- Location: ${userMessages[2]}`;
    if (userMessages.length > 3) formattedContext += `\n- Condition/Requirements: ${userMessages[3]}`;

    const url = `https://wa.me/${companyWhatsApp}?text=${encodeURIComponent(formattedContext)}`;
    window.open(url, '_blank');
  };

  const showWhatsAppButton = step === botQuestions.length - 1;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      
      {/* Chat Window */}
      {isOpen && (
        <div className="mb-4 w-[350px] bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100 transform origin-bottom-right transition-all animate-in slide-in-from-bottom-5">
          {/* Header */}
          <div className="bg-brand-blue p-4 flex justify-between items-center text-white">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
                <Bot className="text-brand-blue w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold">Ghouri Support Bot</h4>
                <p className="text-xs text-blue-100 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-green-400 inline-block animate-pulse"></span>
                  Online
                </p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-white hover:text-gray-200 focus:outline-none">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Chat Body */}
          <div className="p-4 bg-gray-50 h-80 overflow-y-auto flex flex-col gap-3">
            {chatHistory.map((msg, index) => (
              <div key={index} className={`flex gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                {msg.sender === 'bot' && (
                  <div className="w-6 h-6 rounded-full bg-brand-blue flex-shrink-0 flex items-center justify-center mt-1">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                )}
                
                <div className={`p-3 text-sm shadow-sm max-w-[85%] ${
                  msg.sender === 'user' 
                    ? 'bg-brand-blue text-white rounded-2xl rounded-tr-sm' 
                    : 'bg-white text-gray-700 rounded-2xl rounded-tl-sm border border-gray-200'
                }`}>
                  {msg.text}
                </div>

                {msg.sender === 'user' && (
                  <div className="w-6 h-6 rounded-full bg-gray-200 flex-shrink-0 flex items-center justify-center mt-1">
                    <User className="w-4 h-4 text-gray-500" />
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-2 justify-start">
                <div className="w-6 h-6 rounded-full bg-brand-blue flex-shrink-0 flex items-center justify-center mt-1">
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <div className="bg-white p-3 rounded-2xl rounded-tl-sm shadow-sm flex items-center gap-1 border border-gray-200 max-w-[85%]">
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-75"></span>
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-150"></span>
                </div>
              </div>
            )}

            {showWhatsAppButton && !isTyping && (
              <div className="flex justify-center mt-4 mb-2">
                <button 
                  onClick={redirectToWhatsApp}
                  className="bg-green-500 hover:bg-green-600 text-white text-sm font-semibold py-3 px-5 rounded-full shadow-lg flex items-center gap-2 transition-all transform hover:scale-105 w-full justify-center"
                >
                  <MessageCircle className="w-5 h-5" />
                  Continue on WhatsApp
                  <ExternalLink className="w-4 h-4 ml-1" />
                </button>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-3 bg-white border-t border-gray-100 flex items-center gap-2">
            <input 
              type="text" 
              placeholder={showWhatsAppButton ? "Chat ended. Please use the button above." : "Type your message..."} 
              className="flex-1 bg-gray-100 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue disabled:opacity-50"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && !showWhatsAppButton && handleSend()}
              disabled={showWhatsAppButton || isTyping}
            />
            <button 
              onClick={handleSend}
              disabled={showWhatsAppButton || isTyping || !message.trim()}
              className="w-10 h-10 rounded-full bg-brand-blue text-white flex items-center justify-center hover:bg-blue-800 transition-colors shadow-md disabled:bg-gray-300 disabled:cursor-not-allowed flex-shrink-0"
            >
              <Send className="w-4 h-4 ml-1" />
            </button>
          </div>
        </div>
      )}

      {/* Floating Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 rounded-full bg-green-500 text-white flex items-center justify-center shadow-2xl hover:bg-green-600 hover:scale-110 transition-all focus:outline-none z-50 group"
      >
        {isOpen ? <X className="w-8 h-8" /> : <MessageCircle className="w-8 h-8 group-hover:animate-pulse" />}
      </button>

    </div>
  );
};

export default WhatsAppWidget;
