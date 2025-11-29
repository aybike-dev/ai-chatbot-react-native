import { UI_CONFIG } from "@/config/ui";
import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";

interface MessageInputProps {
  onSendMessage: (text: string) => void;
  loading: boolean;
}

const MessageInput = ({ onSendMessage, loading }: MessageInputProps) => {
  const [inputText, setInputText] = useState("");
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const handleSend = () => {
    if (inputText.trim() && !loading) {
      onSendMessage(inputText);
      setInputText("");
    }
  };

  return (
    <View style={styles(isDark).inputContainer}>
      <TextInput
        style={styles(isDark).textInput}
        value={inputText}
        onChangeText={setInputText}
        placeholder="Type your message..."
        placeholderTextColor={isDark ? "#888888" : "#666666"}
        multiline
        maxLength={UI_CONFIG.MAX_MESSAGE_LENGTH}
        editable={!loading}
      />
      <TouchableOpacity
        style={[
          styles(isDark).sendButton,
          (!inputText.trim() || loading) && styles(isDark).sendButtonDisabled,
        ]}
        onPress={handleSend}
        disabled={!inputText.trim() || loading}
      >
        <Text style={styles(isDark).sendButtonText}>Send</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = (isDark: boolean) =>
  StyleSheet.create({
    inputContainer: {
      flexDirection: "row",
      padding: 20,
      backgroundColor: isDark ? "#1a1a1a" : "#ffffff",
      alignItems: "flex-end",
      borderTopWidth: 1,
      borderTopColor: isDark ? "#333333" : "#e9ecef",
    },
    textInput: {
      flex: 1,
      backgroundColor: isDark ? "#333333" : "#f8f9fa",
      borderWidth: 1,
      borderColor: isDark ? "#555555" : "#dee2e6",
      borderRadius: 24,
      paddingHorizontal: 20,
      paddingVertical: 12,
      marginRight: 12,
      maxHeight: 120,
      fontSize: 16,
      fontFamily: "Roboto",
      color: isDark ? "#ffffff" : "#212529",
    },
    sendButton: {
      backgroundColor: isDark ? "#0066cc" : "#007AFF",
      paddingHorizontal: 24,
      paddingVertical: 12,
      borderRadius: 24,
      minWidth: 60,
      alignItems: "center",
    },
    sendButtonDisabled: {
      backgroundColor: isDark ? "#555555" : "#adb5bd",
    },
    sendButtonText: {
      color: "#ffffff",
      fontSize: 16,
      fontWeight: "500",
      fontFamily: "Roboto",
    },
  });

export default MessageInput;
