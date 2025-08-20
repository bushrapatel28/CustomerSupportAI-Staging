import React from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

type Message = {
  id: string;
  content: string;
  sender: "user" | "ai";
  timestamp: Date;
  attachment?: {
    name: string;
    url: string;
    type: string;
  };
  isLoading?: boolean;
};

type ChatMessageListProps = {
  messages: Message[];
  isTyping?: boolean;
  isAiTyping?: boolean;
};

const ChatMessageList = ({
  messages = [],
  isTyping = false,
  isAiTyping = false,
}: ChatMessageListProps) => {
  const scrollAreaRef = React.useRef<HTMLDivElement>(null);

  // Scroll to bottom when messages change or when AI is typing
  React.useEffect(() => {
    if (scrollAreaRef.current) {
      const scrollContainer = scrollAreaRef.current.querySelector(
        "[data-radix-scroll-area-viewport]",
      );
      if (scrollContainer) {
        scrollContainer.scrollTop = scrollContainer.scrollHeight;
      }
    }
  }, [messages, isTyping]);

  return (
    <div className="flex flex-col h-full bg-background">
      <ScrollArea ref={scrollAreaRef} className="flex-1 p-4">
        <div className="flex flex-col space-y-4">
          {messages.map((message) => (
            <MessageBubble key={message.id} message={message} />
          ))}

          {(isTyping || isAiTyping) && (
            <div className="flex items-start gap-2">
              <Avatar className="h-8 w-8">
                <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=support" />
                <AvatarFallback>AI</AvatarFallback>
              </Avatar>
              <div className="flex items-center bg-secondary text-secondary-foreground rounded-lg px-4 py-2 max-w-[80%]">
                <TypingIndicator />
              </div>
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
};

const MessageBubble = ({ message }: { message: Message }) => {
  const isUser = message.sender === "user";

  return (
    <div
      className={cn("flex items-start gap-2", isUser ? "flex-row-reverse" : "")}
    >
      <Avatar className="h-8 w-8">
        {isUser ? (
          <>
            <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=user" />
            <AvatarFallback>You</AvatarFallback>
          </>
        ) : (
          <>
            <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=support" />
            <AvatarFallback>AI</AvatarFallback>
          </>
        )}
      </Avatar>

      <div className="flex flex-col gap-1 max-w-[80%]">
        <div
          className={cn(
            "rounded-lg px-4 py-2",
            isUser
              ? "bg-primary text-primary-foreground"
              : "bg-secondary text-secondary-foreground",
          )}
        >
          {message.content}

          {message.attachment && (
            <div className="mt-2 p-2 bg-background/20 rounded border border-border/50">
              <div className="flex items-center gap-2">
                <FileIcon className="h-4 w-4" />
                <a
                  href={message.attachment.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm underline"
                >
                  {message.attachment.name}
                </a>
              </div>
            </div>
          )}
        </div>

        <span className="text-xs text-muted-foreground self-end">
          {formatTime(message.timestamp)}
        </span>
      </div>
    </div>
  );
};

const TypingIndicator = () => {
  return (
    <div className="flex items-center space-x-1">
      <div
        className="h-2 w-2 bg-current rounded-full animate-bounce"
        style={{ animationDelay: "0ms" }}
      />
      <div
        className="h-2 w-2 bg-current rounded-full animate-bounce"
        style={{ animationDelay: "150ms" }}
      />
      <div
        className="h-2 w-2 bg-current rounded-full animate-bounce"
        style={{ animationDelay: "300ms" }}
      />
    </div>
  );
};

const FileIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
    <polyline points="14 2 14 8 20 8" />
  </svg>
);

const formatTime = (date: Date) => {
  // Handle invalid dates
  if (!date || !(date instanceof Date) || isNaN(date.getTime())) {
    return "Invalid time";
  }
  
  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "numeric",
    hour12: true,
  }).format(date);
};

export default ChatMessageList;