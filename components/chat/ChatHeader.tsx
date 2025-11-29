import React from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";

interface ChatHeaderProps {
  onEndConversation: () => void;
}

const ChatHeader = ({ onEndConversation }: ChatHeaderProps) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  return (
    <View style={styles(isDark).header}>
      <Text style={styles(isDark).headerTitle}>AI Chatbot</Text>
      <TouchableOpacity
        onPress={onEndConversation}
        style={styles(isDark).endButton}
      >
        <Text style={styles(isDark).endButtonText}>End Chat</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = (isDark: boolean) =>
  StyleSheet.create({
    header: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingHorizontal: 20,
      paddingVertical: 16,
      backgroundColor: isDark ? "#1a1a1a" : "#ffffff",
      borderBottomWidth: 1,
      borderBottomColor: isDark ? "#333333" : "#e0e0e0",
    },
    headerTitle: {
      fontSize: 20,
      fontWeight: "600",
      fontFamily: "Roboto",
      color: isDark ? "#ffffff" : "#000000",
    },
    endButton: {
      backgroundColor: isDark ? "#333333" : "#f0f0f0",
      paddingHorizontal: 16,
      paddingVertical: 8,
      borderRadius: 20,
    },
    endButtonText: {
      color: isDark ? "#ffffff" : "#000000",
      fontSize: 14,
      fontWeight: "500",
      fontFamily: "Roboto",
    },
  });

export default ChatHeader;
