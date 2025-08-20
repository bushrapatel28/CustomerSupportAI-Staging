import React, { useState, useEffect } from "react";
import ChatWidget from "../components/chat/ChatWidget";

interface Message {
  id: string;
  content: string;
  sender: "user" | "ai";
  timestamp: Date;
  attachments?: string[];
  isTyping?: boolean;
}

const ChatInterface = () => {
  const [messages, setMessages] = useState<Message[]>(() => {
    // Try to load messages from localStorage
    const savedMessages = localStorage.getItem("chatHistory");
    return savedMessages
      ? JSON.parse(savedMessages)
      : [
          {
            id: "1",
            content: "Hello! How can I help you today?",
            sender: "ai",
            timestamp: new Date(),
          },
        ];
  });

  const [isMinimized, setIsMinimized] = useState(false);

  // Save messages to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("chatHistory", JSON.stringify(messages));
  }, [messages]);

  const handleSendMessage = (content: string, attachments?: string[]) => {
    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      content,
      sender: "user",
      timestamp: new Date(),
      attachments,
    };

    setMessages((prev) => [...prev, userMessage]);

    // Show AI typing indicator
    const typingIndicatorId = `typing-${Date.now()}`;
    setMessages((prev) => [
      ...prev,
      {
        id: typingIndicatorId,
        content: "",
        sender: "ai",
        timestamp: new Date(),
        isTyping: true,
      },
    ]);

    // Simulate AI response after a delay
    setTimeout(() => {
      // Remove typing indicator and add AI response
      setMessages((prev) => {
        const filtered = prev.filter((msg) => msg.id !== typingIndicatorId);
        return [
          ...filtered,
          {
            id: `ai-${Date.now()}`,
            content: getAIResponse(content),
            sender: "ai",
            timestamp: new Date(),
          },
        ];
      });
    }, 1500);
  };

  const getAIResponse = (userMessage: string): string => {
    // Simple mock AI response logic
    const lowerCaseMessage = userMessage.toLowerCase();

    if (lowerCaseMessage.includes("hello") || lowerCaseMessage.includes("hi")) {
      return "Hello! How can I assist you today?";
    } else if (lowerCaseMessage.includes("help")) {
      return "I'm here to help! What do you need assistance with?";
    } else if (
      lowerCaseMessage.includes("pricing") ||
      lowerCaseMessage.includes("cost")
    ) {
      return "Our pricing plans start at $9.99/month for the basic plan. Would you like more details about our pricing options?";
    } else if (
      lowerCaseMessage.includes("refund") ||
      lowerCaseMessage.includes("return")
    ) {
      return "Our refund policy allows returns within 30 days of purchase. Would you like me to guide you through the refund process?";
    } else if (lowerCaseMessage.includes("thank")) {
      return "You're welcome! Is there anything else I can help you with?";
    } else {
      return (
        "I understand you're asking about \"" +
        userMessage +
        '". Could you provide more details so I can better assist you?'
      );
    }
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: "1",
        content: "Hello! How can I help you today?",
        sender: "ai",
        timestamp: new Date(),
      },
    ]);
  };

  const toggleMinimized = () => {
    setIsMinimized(!isMinimized);
  };

  return (
    <div className="bg-background min-h-screen flex items-center justify-center p-4">
      <div className="max-w-4xl w-full mx-auto text-center">
        <h1 className="text-3xl font-bold mb-6">Customer Support</h1>
        <p className="text-muted-foreground mb-8">
          Welcome to our customer support page. Our AI assistant is ready to
          help you with any questions you might have.
        </p>

        <div className="flex justify-center mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl">
            <div className="bg-card rounded-lg p-6 shadow-sm">
              <h3 className="font-medium mb-2">Quick Support</h3>
              <p className="text-sm text-muted-foreground">
                Get instant answers from our AI assistant
              </p>
            </div>
            <div className="bg-card rounded-lg p-6 shadow-sm">
              <h3 className="font-medium mb-2">24/7 Availability</h3>
              <p className="text-sm text-muted-foreground">
                Our AI is always ready to help you
              </p>
            </div>
            <div className="bg-card rounded-lg p-6 shadow-sm">
              <h3 className="font-medium mb-2">Personalized Help</h3>
              <p className="text-sm text-muted-foreground">
                Get solutions tailored to your needs
              </p>
            </div>
          </div>
        </div>

        <ChatWidget
          messages={messages}
          onSendMessage={handleSendMessage}
          onClearChat={handleClearChat}
          isMinimized={isMinimized}
          onToggleMinimize={toggleMinimized}
        />
      </div>
    </div>
  );
};

export default ChatInterface;
