import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import uuid from "react-native-uuid";

export const useSession = () => {
  const [userId, setUserId] = useState<string>("");
  const [chatId, setChatId] = useState<string>("");

  useEffect(() => {
    initializeSession();
  }, []);

  const initializeSession = async () => {
    try {
      let storedUserId = await AsyncStorage.getItem("userId");
      let storedChatId = await AsyncStorage.getItem("chatId");

      if (!storedUserId) {
        const newUserId = Math.floor(
          100000 + Math.random() * 900000
        ).toString();
        await AsyncStorage.setItem("userId", newUserId);
        storedUserId = newUserId;
      }

      if (!storedChatId) {
        const newChatId = uuid.v4() as string;
        await AsyncStorage.setItem("chatId", newChatId);
        storedChatId = newChatId;
      }

      setUserId(storedUserId);
      setChatId(storedChatId);
    } catch (error) {
      console.error("Session initialization error:", error);
    }
  };

  const resetSession = async () => {
    try {
      await AsyncStorage.removeItem("chatId");
      const newChatId = uuid.v4() as string;
      await AsyncStorage.setItem("chatId", newChatId);
      setChatId(newChatId);
    } catch (error) {
      console.error("Error resetting session:", error);
    }
  };

  return { userId, chatId, resetSession };
};
