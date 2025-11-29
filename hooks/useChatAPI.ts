import { API_CONFIG } from "@/config/api";
import { useState } from "react";
import { Alert } from "react-native";
import uuid from "react-native-uuid";
import { ApiResponse, Message } from "../components/chat/types";

export const useChatAPI = (userId: string, chatId: string) => {
  const [loading, setLoading] = useState(false);

  const sendMessage = async (
    inputText: string,
    messages: Message[],
    onSuccess: (messages: Message[]) => void
  ) => {
    if (!inputText.trim() || loading) return;

    const userMessage: Message = {
      id: uuid.v4() as string,
      text: inputText.trim(),
      isUser: true,
      timestamp: new Date(),
    };

    const newMessages = [...messages, userMessage];
    onSuccess(newMessages);
    setLoading(true);

    try {
      const response = await fetch(API_CONFIG.ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          access_key: API_CONFIG.ACCESS_KEY,
          question: userMessage.text,
          user_id: userId,
          chat_id: chatId,
          json: "on",
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const responseText = await response.text();
      console.log("API Response:", responseText);

      let data: ApiResponse;
      try {
        data = JSON.parse(responseText);
      } catch (jsonError) {
        console.error("JSON Parse Error. Response was:", responseText);
        throw new Error("Invalid JSON response from API");
      }

      const aiMessage: Message = {
        id: uuid.v4() as string,
        text: data.message,
        isUser: false,
        timestamp: new Date(),
        products: data.items || [],
      };

      const updatedMessages = [...newMessages, aiMessage];
      onSuccess(updatedMessages);
    } catch (error) {
      console.error("API Error:", error);
      const errorMessage: Message = {
        id: uuid.v4() as string,
        text: "Connection error. Please try again.",
        isUser: false,
        timestamp: new Date(),
      };
      const updatedMessages = [...newMessages, errorMessage];
      onSuccess(updatedMessages);
      Alert.alert("Error", "Message failed to send.");
    } finally {
      setLoading(false);
    }
  };

  return { loading, sendMessage };
};
