import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import { Message } from "../components/chat/types";

export const useChatHistory = () => {
  const [messages, setMessages] = useState<Message[]>([]);

  useEffect(() => {
    loadChatHistory();
  }, []);

  const loadChatHistory = async () => {
    try {
      const storedMessages = await AsyncStorage.getItem("chatHistory");
      if (storedMessages) {
        const parsedMessages = JSON.parse(storedMessages);
        setMessages(
          parsedMessages.map((msg: any) => ({
            ...msg,
            timestamp: new Date(msg.timestamp),
          }))
        );
      }
    } catch (error) {
      console.error("Error loading chat history:", error);
    }
  };

  const saveChatHistory = async (newMessages: Message[]) => {
    try {
      await AsyncStorage.setItem("chatHistory", JSON.stringify(newMessages));
    } catch (error) {
      console.error("Error saving chat history:", error);
    }
  };

  const clearHistory = async () => {
    try {
      await AsyncStorage.removeItem("chatHistory");
      setMessages([]);
    } catch (error) {
      console.error("Error clearing history:", error);
    }
  };

  return { messages, setMessages, saveChatHistory, clearHistory };
};
