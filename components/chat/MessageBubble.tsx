import React from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";
import { Product } from "./types";

interface MessageBubbleProps {
  message: {
    id: string;
    text: string;
    isUser: boolean;
    timestamp: Date;
    products?: Product[];
  };
  onProductPress: (productLink: string) => void;
}

const MessageBubble = ({ message, onProductPress }: MessageBubbleProps) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  return (
    <View
      style={[
        styles(isDark).messageContainer,
        message.isUser ? styles(isDark).userMessage : styles(isDark).aiMessage,
      ]}
    >
      <Text
        style={[
          styles(isDark).messageText,
          message.isUser
            ? styles(isDark).userMessageText
            : styles(isDark).aiMessageText,
        ]}
      >
        {message.text}
      </Text>
      <Text style={styles(isDark).timestamp}>
        {message.timestamp.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        })}
      </Text>

      {message.products && message.products.length > 0 && (
        <View style={styles(isDark).productsContainer}>
          {message.products.map((product, index) => (
            <TouchableOpacity
              key={index}
              style={styles(isDark).productButton}
              onPress={() => onProductPress(product.link)}
            >
              <Text style={styles(isDark).productButtonText}>
                {product.title}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
};

const styles = (isDark: boolean) =>
  StyleSheet.create({
    messageContainer: {
      marginBottom: 16,
      maxWidth: "85%",
    },
    userMessage: {
      alignSelf: "flex-end",
      backgroundColor: isDark ? "#0066cc" : "#007AFF",
      borderRadius: 20,
      borderBottomRightRadius: 6,
      paddingHorizontal: 16,
      paddingVertical: 12,
    },
    aiMessage: {
      alignSelf: "flex-start",
      backgroundColor: isDark ? "#1a1a1a" : "#f8f9fa",
      borderRadius: 20,
      borderBottomLeftRadius: 6,
      paddingHorizontal: 16,
      paddingVertical: 12,
      borderWidth: 1,
      borderColor: isDark ? "#333333" : "#e9ecef",
    },
    messageText: {
      fontSize: 16,
      lineHeight: 22,
      fontFamily: "Roboto",
    },
    userMessageText: {
      color: "#ffffff",
    },
    aiMessageText: {
      color: isDark ? "#ffffff" : "#212529",
    },
    timestamp: {
      fontSize: 11,
      opacity: 0.7,
      marginTop: 6,
      fontFamily: "Roboto",
      color: isDark ? "#ffffff" : "#6c757d",
    },
    productsContainer: {
      marginTop: 12,
    },
    productButton: {
      backgroundColor: isDark ? "#dc3545" : "#fd3545",
      paddingHorizontal: 20,
      paddingVertical: 12,
      borderRadius: 24,
      marginBottom: 8,
    },
    productButtonText: {
      color: "#ffffff",
      fontSize: 14,
      fontWeight: "500",
      fontFamily: "Roboto",
      textAlign: "center",
    },
  });

export default MessageBubble;
