import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, User, Bot } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card } from './ui/card';
import { t, Language, getDirection } from '../lib/i18n';

interface ChatBotProps {
  language: Language;
}

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

export function ChatBot({ language }: ChatBotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: language === 'ar' 
        ? 'مرحباً! كيف يمكنني مساعدتك اليوم؟' 
        : 'Hello! How can I help you today?',
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const direction = getDirection(language);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const quickReplies = language === 'ar' 
    ? [
        'أريد التسجيل في فعالية',
        'ما هي الباقات المتاحة؟',
        'كيف أحجز اجتماع؟',
        'كيف أكسب نقاط الولاء؟',
      ]
    : [
        'I want to register for an event',
        'What are the available plans?',
        'How do I book a meeting?',
        'How do I earn loyalty points?',
      ];

  const getBotResponse = (userMessage: string): string => {
    const msg = userMessage.toLowerCase();
    
    if (language === 'ar') {
      if (msg.includes('فعالية') || msg.includes('تسجيل')) {
        return 'يمكنك تصفح الفعاليات المتاحة من القائمة الرئيسية، ثم الضغط على "التسجيل" في صفحة تفاصيل الفعالية المطلوبة.';
      } else if (msg.includes('باقة') || msg.includes('اشتراك')) {
        return 'لدينا 4 باقات: مجانية، 3 أشهر ($29)، سنوية ($99)، ومدى الحياة ($299). يمكنك الاطلاع عليها من لوحة التحكم.';
      } else if (msg.includes('اجتماع')) {
        return 'لحجز اجتماع، اذهب إلى صفحة الفعالية واضغط على "طلب اجتماع" مع العارض المطلوب.';
      } else if (msg.includes('نقاط') || msg.includes('ولاء')) {
        return 'اكسب نقاط بمسح رموز QR في الأجنحة، التفاعل مع العارضين، والإجابة على الأسئلة. كل 10 نقاط لكل نشاط!';
      } else if (msg.includes('شكر') || msg.includes('مساعد')) {
        return 'العفو! سعيد بمساعدتك. هل لديك أي استفسار آخر؟';
      }
      return 'عذراً، لم أفهم سؤالك. يمكنك اختيار أحد الخيارات السريعة أدناه أو إعادة صياغة السؤال.';
    } else {
      if (msg.includes('event') || msg.includes('register')) {
        return 'You can browse available events from the main menu, then click "Register" on the event details page.';
      } else if (msg.includes('plan') || msg.includes('subscription')) {
        return 'We have 4 plans: Free, 3 Months ($29), Annual ($99), and Lifetime ($299). Check them out in your dashboard!';
      } else if (msg.includes('meeting') || msg.includes('book')) {
        return 'To book a meeting, go to the event page and click "Request Meeting" with your desired exhibitor.';
      } else if (msg.includes('point') || msg.includes('loyalty')) {
        return 'Earn points by scanning QR codes at booths, engaging with exhibitors, and answering questions. 10 points per activity!';
      } else if (msg.includes('thank') || msg.includes('help')) {
        return 'You\'re welcome! Happy to help. Do you have any other questions?';
      }
      return 'Sorry, I didn\'t understand your question. Please choose a quick reply below or rephrase your question.';
    }
  };

  const handleSendMessage = (text?: string) => {
    const messageText = text || inputValue.trim();
    
    if (!messageText) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      text: messageText,
      sender: 'user',
      timestamp: new Date(),
    };
    
    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate bot typing and response
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getBotResponse(messageText),
        sender: 'bot',
        timestamp: new Date(),
      };
      
      setMessages((prev) => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
 
      {/* Chat Button - Responsive */}
      <motion.div
        className={`fixed  bottom-4 sm:bottom-6 z-[100] ${language === 'ar' ? 'left-4 sm:left-6' : 'right-4 sm:right-6'}`}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1 }}
      >
        <Button
          onClick={() => setIsOpen(!isOpen)}
          className="w-14 h-14 sm:w-16 sm:h-16 rounded-full shadow-lg bg-gradient-to-r from-primary to-primary-light hover:shadow-xl transition-all"
          size="icon"
        >
          <AnimatePresence mode="wait">
            {isOpen ? (
              <motion.div
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
              >
                <X className="w-6 h-6 sm:w-7 sm:h-7" />
              </motion.div>
            ) : (
              <motion.div
                key="open"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
              >
                <MessageCircle className="w-6 h-6 sm:w-7 sm:h-7" />
              </motion.div>
            )}
          </AnimatePresence>
        </Button>
        
        {!isOpen && (
          <motion.div
            className={`absolute top-0 w-3 h-3 bg-accent rounded-full ${language === 'ar' ? 'left-0' : 'right-0'}`}
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        )}
      </motion.div>

      {/* Chat Window - Fully Responsive */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className={`fixed bottom-20 sm:bottom-24 z-[90] w-[calc(100vw-2rem)] sm:w-96 max-w-md ${language === 'ar' ? 'left-4 sm:left-6' : 'right-4 sm:right-6'}`}
            dir="ltr"
          >
            
            <Card className="overflow-hidden shadow-2xl border-primary/20">
              {/* Header */}
              <div className="bg-gradient-to-r from-primary to-primary-light text-white p-2 sm:p-4">
                <div className="flex items-center justify-between flex-row-reverse">
                  <div className="flex items-center gap-2 sm:gap-3 flex-row-reverse">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white/20 rounded-full flex items-center justify-center">
                      <Bot className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <div className="text-right">
                      <h3 className="text-sm sm:text-base">{t(language, 'eventiumAssistant')}</h3>
                      <p className="text-xs opacity-90">{t(language, 'onlineNow')}</p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsOpen(false)}
                    className="text-white hover:bg-white/20 h-8 w-8"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Messages */}
              <div className="h-[50vh] sm:h-96 overflow-y-auto p-3 sm:p-4 space-y-3 sm:space-y-4 bg-secondary/30">
                {messages.map((message) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex items-start gap-2 ${
                      message.sender === 'user' 
                        ? direction === 'rtl' ? 'flex-row' : 'flex-row-reverse'
                        : direction === 'rtl' ? 'flex-row-reverse' : 'flex-row'
                    }`}
                  >
                    <div
                      className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                        message.sender === 'user'
                          ? 'bg-primary text-white'
                          : 'bg-accent text-accent-foreground'
                      }`}
                    >
                      {message.sender === 'user' ? (
                        <User className="w-3 h-3 sm:w-4 sm:h-4" />
                      ) : (
                        <Bot className="w-3 h-3 sm:w-4 sm:h-4" />
                      )}
                    </div>
                    <div
                      className={`flex-1 max-w-[75%] sm:max-w-[80%] p-2 sm:p-3 rounded-lg text-sm sm:text-base ${
                        message.sender === 'user'
                          ? 'bg-primary text-white'
                          : 'bg-white border'
                      }`}
                      dir={direction}
                    >
                      <p className="break-words" dir={direction}>{message.text}</p>
                      <p className={`text-xs opacity-70 mt-1 ${direction === 'rtl' ? 'text-left' : 'text-right'}`}>
                        {message.timestamp.toLocaleTimeString(
                          language === 'ar' ? 'ar-SA' : 'en-US',
                          { hour: '2-digit', minute: '2-digit' }
                        )}
                      </p>
                    </div>
                  </motion.div>
                ))}
                
                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className={`flex items-start gap-2 ${direction === 'rtl' ? 'flex-row-reverse' : 'flex-row'}`}
                  >
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-accent text-accent-foreground flex items-center justify-center">
                      <Bot className="w-3 h-3 sm:w-4 sm:h-4" />
                    </div>
                    <div className="bg-white border p-2 sm:p-3 rounded-lg">
                      <div className="flex gap-1">
                        <motion.div
                          animate={{ y: [0, -5, 0] }}
                          transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                          className="w-2 h-2 bg-muted-foreground rounded-full"
                        />
                        <motion.div
                          animate={{ y: [0, -5, 0] }}
                          transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                          className="w-2 h-2 bg-muted-foreground rounded-full"
                        />
                        <motion.div
                          animate={{ y: [0, -5, 0] }}
                          transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
                          className="w-2 h-2 bg-muted-foreground rounded-full"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}
                
                <div ref={messagesEndRef} />
              </div>

              {/* Quick Replies - Responsive */}
              <div className="p-2 sm:p-3 bg-muted/50 border-t overflow-x-auto" dir='ltr'>
                <div className={`flex gap-2 flex-nowrap sm:flex-wrap pb-1 sm:pb-0 ${direction === 'rtl' ? 'flex-row-reverse' : ''}`}>
                  {quickReplies.map((reply, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      onClick={() => handleSendMessage(reply)}
                      className="text-xs whitespace-nowrap flex-shrink-0 sm:flex-shrink"
                      dir={direction}
                    >
                      {reply}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Input */}
              <div className="p-3 sm:p-4 bg-white border-t">
                <div className="flex gap-2 flex-row-reverse">
                  <Input
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder={t(language, 'askQuestion')}
                    className="flex-1 text-sm sm:text-base"
                    dir={direction}
                  />
                  <Button
                    onClick={() => handleSendMessage()}
                    className="bg-primary hover:bg-primary/90 flex-shrink-0"
                    size="icon"
                    disabled={!inputValue.trim()}
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}