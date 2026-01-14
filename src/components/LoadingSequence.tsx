import React, { useState, useEffect } from "react";

interface LoadingSequenceProps {
  isVisible: boolean;
  onComplete: () => void;
}

const loadingMessages = [
  "Loading…",
  "Consulting the stars…",
  "Venus is slightly tilted…",
  "Mercury retrograde check…",
  "Error 404: Tomorrow not found ",
];

export default function LoadingSequence({
  isVisible,
  onComplete,
}: LoadingSequenceProps) {
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
  const [showMessages, setShowMessages] = useState(false);

  useEffect(() => {
    if (isVisible) {
      setCurrentMessageIndex(0);
      setShowMessages(true);

      const timer = setInterval(() => {
        setCurrentMessageIndex((prev) => {
          if (prev < loadingMessages.length - 1) {
            return prev + 1;
          } else {
            clearInterval(timer);
            setTimeout(() => {
              setShowMessages(false);
              onComplete();
            }, 2000);
            return prev;
          }
        });
      }, 1200);

      return () => clearInterval(timer);
    }
  }, [isVisible, onComplete]);

  if (!isVisible || !showMessages) return null;

  return (
    <div className="space-y-4 text-center">
      {loadingMessages
        .slice(0, currentMessageIndex + 1)
        .map((message, index) => (
          <div
            key={index}
            className={`text-lg font-medium transition-all duration-500 ${
              index === currentMessageIndex
                ? "text-blue-600 animate-pulse"
                : "text-gray-600"
            }`}
          >
            {message}
          </div>
        ))}
    </div>
  );
}
