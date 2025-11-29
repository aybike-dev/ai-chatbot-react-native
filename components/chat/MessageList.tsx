import React from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from "react-native";
import MessageBubble from "./MessageBubble";
import { Message } from "./types";

interface MessageListProps {
  messages: Message[];
  loading: boolean;
  scrollViewRef: React.RefObject<ScrollView | null>;
  onProductPress: (productLink: string) => void;
}

const MessageList = ({
  messages,
  loading,
  scrollViewRef,
  onProductPress,
}: MessageListProps) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  return (
    <ScrollView
      ref={scrollViewRef}
      style={styles(isDark).messagesContainer}
      contentContainerStyle={styles(isDark).messagesContent}
    >
      {messages.length === 0 && (
        <View style={styles(isDark).welcomeContainer}>
          <Text style={styles(isDark).welcomeText}>
            Welcome! Ask me about Istanbul travel.
          </Text>
        </View>
      )}

      {messages.map((message) => (
        <MessageBubble
          key={message.id}
          message={message}
          onProductPress={onProductPress}
        />
      ))}

      {loading && (
        <View style={styles(isDark).loadingContainer}>
          <ActivityIndicator
            size="small"
            color={isDark ? "#0066cc" : "#007AFF"}
          />
          <Text style={styles(isDark).loadingText}>Typing...</Text>
        </View>
      )}
    </ScrollView>
  );
};

const styles = (isDark: boolean) =>
  StyleSheet.create({
    messagesContainer: {
      flex: 1,
      backgroundColor: isDark ? "#000000" : "#ffffff",
    },
    messagesContent: {
      padding: 20,
      paddingBottom: 24,
    },
    welcomeContainer: {
      backgroundColor: isDark ? "#1a1a1a" : "#f8f9fa",
      padding: 20,
      borderRadius: 16,
      marginBottom: 20,
      borderWidth: 1,
      borderColor: isDark ? "#333333" : "#e9ecef",
    },
    welcomeText: {
      fontSize: 16,
      fontFamily: "Roboto",
      color: isDark ? "#ffffff" : "#495057",
      textAlign: "center",
      lineHeight: 24,
    },
    loadingContainer: {
      flexDirection: "row",
      alignItems: "center",
      alignSelf: "flex-start",
      backgroundColor: isDark ? "#1a1a1a" : "#f8f9fa",
      borderRadius: 20,
      borderBottomLeftRadius: 6,
      paddingHorizontal: 16,
      paddingVertical: 12,
      marginBottom: 16,
      borderWidth: 1,
      borderColor: isDark ? "#333333" : "#e9ecef",
    },
    loadingText: {
      marginLeft: 8,
      color: isDark ? "#ffffff" : "#6c757d",
      fontFamily: "Roboto",
      fontSize: 14,
    },
  });

export default MessageList;
