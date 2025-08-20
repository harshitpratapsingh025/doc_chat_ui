import React, { useState, useRef, useEffect } from 'react';
import styled from '@emotion/styled';
import { Send, Bot, User, Expand, Minimize2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import type { ChatMessage } from '@/types';

const ChatContainer = styled.div<{ isFullscreen?: boolean }>`
  display: flex;
  flex-direction: column;
  height: ${props => props.isFullscreen ? '100vh' : '600px'};
  background: var(--gradient-card);
  backdrop-filter: blur(16px);
  border: 1px solid hsl(var(--border));
  border-radius: ${props => props.isFullscreen ? '0' : 'var(--radius-lg)'};
  overflow: hidden;

  @media (min-width: 1024px) {
    height: ${props => props.isFullscreen ? '100vh' : '600px'};
    border-radius: var(--radius-lg);
  }
`;

const MessagesArea = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;

  /* Custom scrollbar */
  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-track {
    background: hsl(var(--muted));
    border-radius: 3px;
  }

  &::-webkit-scrollbar-thumb {
    background: hsl(var(--primary));
    border-radius: 3px;
  }
`;

const MessageBubble = styled.div<{ isUser: boolean }>`
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  animation: slide-up 0.3s ease-out;
  justify-content: ${props => props.isUser ? 'flex-end' : 'flex-start'};
`;

const MessageContent = styled.div<{ isUser: boolean }>`
  max-width: 70%;
  padding: 0.75rem 1rem;
  border-radius: 1rem;
  background: ${props => 
    props.isUser 
      ? 'hsl(var(--chat-user))' 
      : 'hsl(var(--chat-bot))'
  };
  color: ${props => 
    props.isUser 
      ? 'hsl(var(--chat-user-foreground))' 
      : 'hsl(var(--chat-bot-foreground))'
  };
  ${props => props.isUser ? 'border-bottom-right-radius: 0.25rem;' : 'border-bottom-left-radius: 0.25rem;'}
  word-wrap: break-word;
  line-height: 1.5;
`;

const Avatar = styled.div<{ isUser: boolean }>`
  width: 2rem;
  height: 2rem;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${props => 
    props.isUser 
      ? 'hsl(var(--primary))' 
      : 'hsl(var(--secondary))'
  };
  color: ${props => 
    props.isUser 
      ? 'hsl(var(--primary-foreground))' 
      : 'hsl(var(--secondary-foreground))'
  };
  flex-shrink: 0;
`;

const InputArea = styled.div`
  padding: 1rem 1.5rem;
  border-top: 1px solid hsl(var(--border));
  background: hsl(var(--background) / 0.8);
  backdrop-filter: blur(8px);
`;

const TypingIndicator = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  margin-bottom: 1rem;
`;

const TypingDots = styled.div`
  display: flex;
  gap: 0.25rem;

  span {
    width: 0.5rem;
    height: 0.5rem;
    border-radius: 50%;
    background: hsl(var(--muted-foreground));
    animation: typing 1.4s infinite;

    &:nth-of-type(2) {
      animation-delay: 0.2s;
    }

    &:nth-of-type(3) {
      animation-delay: 0.4s;
    }
  }

  @keyframes typing {
    0%, 60%, 100% {
      transform: translateY(0);
      opacity: 0.4;
    }
    30% {
      transform: translateY(-10px);
      opacity: 1;
    }
  }
`;

interface ChatInterfaceProps {
  className?: string;
  isFullscreen?: boolean;
  onToggleFullscreen?: () => void;
}

export const ChatInterface: React.FC<ChatInterfaceProps> = ({ className, isFullscreen = false, onToggleFullscreen }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      content: "Hello! I'm here to help you with any questions about the uploaded documents or website. How can I assist you today?",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const simulateBotResponse = async (userMessage: string) => {
    setIsTyping(true);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));
    
    const responses = [
      "Thank you for your question! Based on the uploaded documents, I can help you with that information.",
      "That's an interesting point. Let me analyze the content and provide you with relevant details.",
      "I understand what you're looking for. Here's what I found in the documents that might be helpful.",
      "Great question! I've reviewed the available information and here's my response.",
      "I can certainly help with that. From what I've analyzed in the uploaded content, here are the key points."
    ];
    
    const randomResponse = responses[Math.floor(Math.random() * responses.length)];
    
    const botMessage: ChatMessage = {
      id: crypto.randomUUID(),
      content: randomResponse,
      sender: 'bot',
      timestamp: new Date()
    };
    
    setIsTyping(false);
    setMessages(prev => [...prev, botMessage]);
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      content: inputValue,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    
    // Simulate bot response
    await simulateBotResponse(inputValue);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <ChatContainer isFullscreen={isFullscreen} className={className}>
      <div className="p-4 border-b border-border bg-background/50 backdrop-blur-sm flex justify-between items-center">
        <div>
          <h3 className="font-semibold text-lg">AI Assistant</h3>
          <p className="text-sm text-muted-foreground">Ask questions about your uploaded documents</p>
        </div>
        {onToggleFullscreen && (
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleFullscreen}
            className="text-muted-foreground hover:text-foreground"
          >
            {isFullscreen ? (
              <Minimize2 className="w-4 h-4" />
            ) : (
              <Expand className="w-4 h-4" />
            )}
          </Button>
        )}
      </div>
      
      
      <MessagesArea>
        {messages.map((message) => (
          <MessageBubble key={message.id} isUser={message.sender === 'user'}>
            {message.sender === 'bot' && (
              <Avatar isUser={false}>
                <Bot className="w-4 h-4" />
              </Avatar>
            )}
            
            <MessageContent isUser={message.sender === 'user'}>
              {message.content}
            </MessageContent>
            
            {message.sender === 'user' && (
              <Avatar isUser={true}>
                <User className="w-4 h-4" />
              </Avatar>
            )}
          </MessageBubble>
        ))}
        
        {isTyping && (
          <TypingIndicator>
            <Avatar isUser={false}>
              <Bot className="w-4 h-4" />
            </Avatar>
            <TypingDots>
              <span />
              <span />
              <span />
            </TypingDots>
          </TypingIndicator>
        )}
        
        <div ref={messagesEndRef} />
      </MessagesArea>
      
      <InputArea>
        <div className="flex gap-2">
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message..."
            disabled={isTyping}
            className="flex-1 border-muted focus:border-primary transition-colors"
          />
          <Button
            onClick={handleSendMessage}
            disabled={!inputValue.trim() || isTyping}
            size="icon"
            className="hover:shadow-glow transition-all duration-200"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </InputArea>
    </ChatContainer>
  );
};