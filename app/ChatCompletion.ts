"use server";

import { ChatMessageProps } from "./ChatMessageInterface";

const ChatCompletion = async (messages: ChatMessageProps[]) => {
  const response = await fetch(`${process.env.API_URL}/groq/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      messages,
    }),
  });
  return response.json();
};

export default ChatCompletion;
