"use client";

import { Input } from "@/components/ui/input";
import { useState } from "react";
import { ChatMessageProps } from "./ChatMessageInterface";
import ChatCompletion from "./ChatCompletion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Send } from "lucide-react";

export default function Home() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<ChatMessageProps[]>([]);

  const handleMessage = async () => {
    if (!message.trim()) return;

    // Add user message
    const updatedMessages = [
      ...messages,
      {
        role: "user",
        content: message,
      },
    ];
    setMessages(updatedMessages);
    setMessage("");

    // Call backend (your NestJS Groq API)
    const res = await ChatCompletion(updatedMessages);

    const reply = res?.choices?.[0]?.message ?? {
      role: "assistant",
      content: "No response",
    };

    setMessages([...updatedMessages, reply]);
  };

  return (
    <div className="h-screen flex flex-col items-center justify-center gap-10 container mx-auto pl-4 pr-4">
      <div className="flex flex-col gap-3 h-[75%] overflow-y-auto scrollbar-none w-full">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex w-full mb-3 ${
              msg.role === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <Card
              className={`max-w-2xl p-3 m-3 rounded-2xl shadow ${
                msg.role === "user"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 text-black"
              }`}
            >
              {msg.content}
            </Card>
          </div>
        ))}
      </div>
      <div className="flex w-full items-center pb-6">
        <Input
          type="text"
          placeholder="Message"
          className="input input-boarded w-full ml-10 mr-4 border-2"
          value={message}
          onChange={(msg) => setMessage(msg.target.value)}
          onKeyDown={async (e) => {
            if (e.key === "Enter") {
              await handleMessage();
            }
          }}
        />
        <Button onClick={handleMessage} className="rounded-full p-3">
          <Send size={20} />
        </Button>
      </div>
    </div>
  );
}
