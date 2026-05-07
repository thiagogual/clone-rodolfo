import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Bot, User } from 'lucide-react';

const WEBHOOK_URL = "https://n8n-webhook.sako8u.easypanel.host/webhook/a56dc56c-84c6-401a-b64a-3bb38c41380a";

const ChatBox = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'ai',
      text: 'E aí, meu sócio! Beleza? Sou o Rodolfo Mori IA, sua assistente DevClub. Me conta aí, como posso ajudar você hoje?'
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      text: inputValue
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      const response = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: inputValue,
          timestamp: new Date().toISOString()
        })
      });

      const data = await response.json();

      // Extrai a resposta do formato do webhook
      let responseText = 'Desculpe, não consegui processar sua mensagem.';

      if (Array.isArray(data) && data.length > 0 && data[0].output) {
        responseText = data[0].output;
      } else if (data.output) {
        responseText = data.output;
      } else if (data.response) {
        responseText = data.response;
      } else if (data.message) {
        responseText = data.message;
      }

      const aiMessage = {
        id: Date.now() + 1,
        type: 'ai',
        text: responseText
      };

      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error('Erro ao enviar mensagem:', error);
      const errorMessage = {
        id: Date.now() + 1,
        type: 'ai',
        text: 'Desculpe, ocorreu um erro ao processar sua mensagem. Tente novamente.'
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="w-full max-w-4xl mx-auto bg-white dark:bg-dark-card rounded-3xl shadow-2xl overflow-hidden border-2 border-gray-200 dark:border-gray-800 hover:border-primary-green/30 transition-colors duration-300"
    >
      {/* Avatar Header */}
      <div className="relative bg-gradient-to-br from-primary-green/10 to-dark-green/10 p-8 text-center overflow-hidden border-b border-gray-200 dark:border-gray-800">
        {/* Padrão de fundo */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-32 h-32 bg-primary-green rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-32 h-32 bg-dark-green rounded-full blur-3xl"></div>
        </div>

        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', delay: 0.3 }}
          className="relative w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary-green to-dark-green p-1 shadow-xl"
        >
          <div className="w-full h-full rounded-full overflow-hidden bg-white dark:bg-dark-bg">
            <img
              src="/rodolfo-mori-avatar.jpg"
              alt="Rodolfo Mori"
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>
        <h3 className="relative text-2xl font-bold text-gray-900 dark:text-white">
          Rodolfo Mori <span className="text-primary-green">IA</span>
        </h3>
        <p className="relative text-sm text-gray-text dark:text-gray-400 mt-1 font-semibold">
          💻 Mentor DevClub
        </p>
      </div>

      {/* Messages Area */}
      <div className="h-96 overflow-y-auto p-6 space-y-4 chat-scroll bg-gray-50 dark:bg-dark-bg/50">
        <AnimatePresence>
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className={`flex gap-3 ${message.type === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
            >
              <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                message.type === 'ai'
                  ? 'bg-primary-green/20 text-primary-green'
                  : 'bg-gray-400/20 text-gray-600 dark:text-gray-400'
              }`}>
                {message.type === 'ai' ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
              </div>
              <div className={`max-w-[70%] rounded-2xl px-4 py-3 ${
                message.type === 'ai'
                  ? 'bg-white dark:bg-dark-card border border-gray-200 dark:border-gray-800'
                  : 'bg-primary-green text-white'
              }`}>
                <p className={`text-sm ${message.type === 'ai' ? 'text-gray-800 dark:text-gray-200' : 'text-white'}`}>
                  {message.text}
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex gap-3"
          >
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary-green/20 text-primary-green flex items-center justify-center">
              <Bot className="w-4 h-4" />
            </div>
            <div className="bg-white dark:bg-dark-card border border-gray-200 dark:border-gray-800 rounded-2xl px-4 py-3">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-primary-green rounded-full typing-dot"></div>
                <div className="w-2 h-2 bg-primary-green rounded-full typing-dot"></div>
                <div className="w-2 h-2 bg-primary-green rounded-full typing-dot"></div>
              </div>
            </div>
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <form onSubmit={handleSubmit} className="p-4 bg-white dark:bg-dark-card border-t border-gray-200 dark:border-gray-800">
        <div className="flex gap-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Digite sua mensagem..."
            disabled={isLoading}
            className="flex-1 px-4 py-3 rounded-xl bg-gray-100 dark:bg-dark-bg border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-primary-green dark:text-white placeholder-gray-500 disabled:opacity-50"
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            disabled={isLoading || !inputValue.trim()}
            className="px-6 py-3 rounded-xl bg-primary-green hover:bg-dark-green text-white font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Send className="w-5 h-5" />
          </motion.button>
        </div>
      </form>
    </motion.div>
  );
};

export default ChatBox;
