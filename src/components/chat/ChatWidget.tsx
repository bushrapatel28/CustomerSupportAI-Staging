import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, X, Minimize2, Maximize2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import ChatMessageList from "./ChatMessageList";
import ChatInput from "./ChatInput";

export interface Message {
  id: string;
  content: string;
  sender: "user" | "ai";
  timestamp: Date;
  attachment?: {
    name: string;
    url: string;
    type: string;
  };
  isTyping?: boolean;
}

interface ChatWidgetProps {
  initialMessages?: Message[];
  companyName?: string;
  companyLogo?: string;
  messages?: Message[];
  onSendMessage?: (content: string, attachments?: string[]) => void;
  onClearChat?: () => void;
  isMinimized?: boolean;
  onToggleMinimize?: () => void;
}

const ChatWidget = ({
  initialMessages = [],
  companyName = "Customer Support",
  companyLogo = "https://api.dicebear.com/7.x/avataaars/svg?seed=support",
  messages: externalMessages,
  onSendMessage: externalOnSendMessage,
  onClearChat: externalOnClearChat,
  isMinimized: externalIsMinimized,
  onToggleMinimize: externalOnToggleMinimize,
}: ChatWidgetProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(
    externalMessages || initialMessages,
  );
  const [isAiTyping, setIsAiTyping] = useState(false);

  // Use external state if provided
  const actualMessages = externalMessages || messages;
  const actualIsMinimized =
    externalIsMinimized !== undefined ? externalIsMinimized : !isOpen;

  // Load conversation history from localStorage on component mount (only if not using external state)
  useEffect(() => {
    if (!externalMessages) {
      const savedMessages = localStorage.getItem("chatHistory");
      if (savedMessages) {
        try {
          const parsedMessages = JSON.parse(savedMessages).map((msg: any) => ({
            ...msg,
            timestamp: new Date(msg.timestamp),
          }));
          setMessages(parsedMessages);
        } catch (error) {
          console.error("Failed to parse saved messages:", error);
        }
      } else if (initialMessages.length === 0) {
        // Add welcome message if no history and no initial messages
        const welcomeMessage: Message = {
          id: "welcome-msg",
          content: `Hello! Welcome to ${companyName}. How can I help you today?`,
          sender: "ai",
          timestamp: new Date(),
        };
        setMessages([welcomeMessage]);
      }
    }
  }, [companyName, initialMessages, externalMessages]);

  // Save conversation history to localStorage whenever messages change (only if not using external state)
  useEffect(() => {
    if (!externalMessages && messages.length > 0) {
      localStorage.setItem("chatHistory", JSON.stringify(messages));
    }
  }, [messages, externalMessages]);

  const handleSendMessage = (content: string, attachment?: File) => {
    // Use external handler if provided
    if (externalOnSendMessage) {
      const attachments = attachment ? [attachment.name] : undefined;
      externalOnSendMessage(content, attachments);
      return;
    }

    // Create and add user message
    const userMessage: Message = {
      id: `user-${Date.now()}`,
      content,
      sender: "user",
      timestamp: new Date(),
      ...(attachment && {
        attachment: {
          name: attachment.name,
          url: URL.createObjectURL(attachment),
          type: attachment.type,
        },
      }),
    };

    setMessages((prev) => [...prev, userMessage]);

    // Simulate AI typing
    setIsAiTyping(true);

    // Simulate AI response after a delay
    setTimeout(() => {
      const aiResponse: Message = {
        id: `ai-${Date.now()}`,
        content: generateAiResponse(content),
        sender: "ai",
        timestamp: new Date(),
      };

      setIsAiTyping(false);
      setMessages((prev) => [...prev, aiResponse]);
    }, 1500);
  };

  const generateAiResponse = (userMessage: string): string => {
    // Simple response generation logic - in a real app, this would call an AI service
    const lowerCaseMessage = userMessage.toLowerCase();

    if (lowerCaseMessage.includes("hello") || lowerCaseMessage.includes("hi")) {
      return "Hello! How can I assist you today?";
    } else if (lowerCaseMessage.includes("help")) {
      return "I'm here to help! What do you need assistance with?";
    } else if (
      lowerCaseMessage.includes("bye") ||
      lowerCaseMessage.includes("goodbye")
    ) {
      return "Thank you for chatting with us. Have a great day!";
    } else if (lowerCaseMessage.includes("thank")) {
      return "You're welcome! Is there anything else I can help you with?";
    } else {
      return "Thank you for your message. I'll do my best to assist you. Could you provide more details about your question?";
    }
  };

  const clearConversation = () => {
    // Use external handler if provided
    if (externalOnClearChat) {
      externalOnClearChat();
      return;
    }

    setMessages([]);
    localStorage.removeItem("chatHistory");

    // Add a new welcome message
    const welcomeMessage: Message = {
      id: "welcome-msg-new",
      content: `Hello! Welcome to ${companyName}. How can I help you today?`,
      sender: "ai",
      timestamp: new Date(),
    };
    setMessages([welcomeMessage]);
  };

  const toggleChat = () => {
    // Use external handler if provided
    if (externalOnToggleMinimize) {
      externalOnToggleMinimize();
      return;
    }
    setIsOpen(!isOpen);
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <AnimatePresence>
        {(externalIsMinimized !== undefined ? !externalIsMinimized : isOpen) ? (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            transition={{ duration: 0.2 }}
            className="w-[380px] h-[600px] flex flex-col bg-background"
          >
            <Card className="w-full h-full flex flex-col shadow-lg border rounded-lg overflow-hidden">
              <CardHeader className="p-4 border-b bg-primary/10 flex flex-row items-center justify-between">
                <div className="flex items-center space-x-2">
                  <img
                    src={companyLogo}
                    alt="Company Logo"
                    className="w-8 h-8 rounded-full"
                  />
                  <h3 className="font-semibold">{companyName}</h3>
                </div>
                <div className="flex space-x-1">
                  <Button variant="ghost" size="icon" onClick={toggleChat}>
                    <Minimize2 className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={clearConversation}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>

              <CardContent className="flex-grow p-0 overflow-hidden">
                <ChatMessageList
                  messages={actualMessages}
                  isAiTyping={isAiTyping}
                />
              </CardContent>

              <CardFooter className="p-2 border-t">
                <ChatInput onSendMessage={handleSendMessage} />
              </CardFooter>
            </Card>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.2 }}
            className="relative"
          >
            <Button
              onClick={toggleChat}
              size="lg"
              className="h-14 w-14 rounded-full shadow-lg flex items-center justify-center"
            >
              <MessageCircle className="h-6 w-6" />
              {actualMessages.length > 0 && (
                <span className="absolute top-0 right-0 bg-destructive text-destructive-foreground rounded-full w-5 h-5 flex items-center justify-center text-xs">
                  {
                    actualMessages.filter(
                      (m) => m.sender === "ai" && !m.id.includes("welcome-msg"),
                    ).length
                  }
                </span>
              )}
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ChatWidget;
