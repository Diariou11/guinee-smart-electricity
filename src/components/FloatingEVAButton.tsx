import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";
import { ChatEVA } from "./ChatEVA";

export const FloatingEVAButton = () => {
  const [isOpen, setIsOpen] = useState(false);
  const chatRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (chatRef.current && !chatRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  return (
    <>
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-2xl z-50 bg-gradient-energy hover:scale-110 transition-transform"
          size="icon"
        >
          <Sparkles className="w-6 h-6 text-white" />
        </Button>
      )}
      {isOpen && (
        <div ref={chatRef}>
          <ChatEVA onClose={() => setIsOpen(false)} isFloating />
        </div>
      )}
    </>
  );
};
