import { API_CONFIG } from "@/config/api";
import React, { useEffect, useState } from "react";

import {
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  useColorScheme,
  View,
} from "react-native";

import ChatHeader from "../components/chat/ChatHeader";
import MessageInput from "../components/chat/MessageInput";
import MessageList from "../components/chat/MessageList";
import SurveyModal from "../components/chat/SurveyModal";
import { Message } from "../components/chat/types";
import WebViewModal from "../components/chat/WebViewModal";
import { useChatAPI } from "../hooks/useChatAPI";
import { useChatHistory } from "../hooks/useChatHistory";
import { useSession } from "../hooks/useSession";

const ChatbotScreen = () => {
  const [showWebView, setShowWebView] = useState(false);
  const [webViewUrl, setWebViewUrl] = useState("");
  const [showSurvey, setShowSurvey] = useState(false);

  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const scrollViewRef = React.useRef<ScrollView | null>(null);

  const { userId, chatId, resetSession } = useSession();
  const { messages, setMessages, saveChatHistory, clearHistory } =
    useChatHistory();
  const { sendMessage: sendAPIMessage, loading } = useChatAPI(userId, chatId);

  useEffect(() => {}, []);

  const sendMessage = async (messageText: string) => {
    if (!messageText.trim() || loading) return;

    await sendAPIMessage(
      messageText.trim(),
      messages,
      async (updatedMessages: Message[]) => {
        setMessages(updatedMessages);
        await saveChatHistory(updatedMessages);
      }
    );
  };

  const openProduct = (productLink: string) => {
    const fullUrl = `${API_CONFIG.BASE_PRODUCT_URL}${productLink}`;
    setWebViewUrl(fullUrl);
    setShowWebView(true);
  };

  const endConversation = () => {
    setShowSurvey(true);
  };

  const closeSurvey = async () => {
    setShowSurvey(false);
    await clearHistory();
    setMessages([]);
    await resetSession();
  };
  return (
    <SafeAreaView style={styles(isDark).container}>
      <KeyboardAvoidingView
        style={styles(isDark).keyboardAvoid}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
      >
        <View style={styles(isDark).chatContainer}>
          <ChatHeader onEndConversation={endConversation} />

          <MessageList
            messages={messages}
            loading={loading}
            scrollViewRef={scrollViewRef}
            onProductPress={openProduct}
          />

          <MessageInput onSendMessage={sendMessage} loading={loading} />
        </View>

        <SurveyModal
          visible={showSurvey}
          onClose={closeSurvey}
          onClearHistory={closeSurvey}
        />

        <WebViewModal
          visible={showWebView}
          url={webViewUrl}
          onClose={() => setShowWebView(false)}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = (isDark: boolean) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: isDark ? "#000000" : "#ffffff",
      paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
    },
    keyboardAvoid: {
      flex: 1,
    },
    chatContainer: {
      flex: 1,
    },
  });

export default ChatbotScreen;
