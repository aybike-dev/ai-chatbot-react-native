import React from "react";
import {
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";
import { WebView } from "react-native-webview";

interface WebViewModalProps {
  visible: boolean;
  url: string;
  onClose: () => void;
}

const WebViewModal = ({ visible, url, onClose }: WebViewModalProps) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="fullScreen"
    >
      <View style={styles(isDark).container}>
        <View style={styles(isDark).header}>
          <TouchableOpacity
            style={styles(isDark).closeButton}
            onPress={onClose}
          >
            <Text style={styles(isDark).closeButtonText}>×</Text>
          </TouchableOpacity>
        </View>
        <WebView
          source={{ uri: url }}
          style={styles(isDark).webView}
          javaScriptEnabled={true}
          domStorageEnabled={true}
        />
      </View>
    </Modal>
  );
};

const styles = (isDark: boolean) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: isDark ? "#000000" : "#ffffff",
    },
    header: {
      flexDirection: "row",
      justifyContent: "flex-end",
      alignItems: "center",
      paddingTop: 50,
      paddingHorizontal: 20,
      paddingBottom: 10,
      backgroundColor: isDark ? "#1a1a1a" : "#f8f9fa",
      borderBottomWidth: 1,
      borderBottomColor: isDark ? "#333333" : "#e9ecef",
    },
    closeButton: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: isDark ? "#333333" : "#e9ecef",
      justifyContent: "center",
      alignItems: "center",
    },
    closeButtonText: {
      fontSize: 24,
      fontWeight: "600",
      color: isDark ? "#ffffff" : "#000000",
    },
    webView: {
      flex: 1,
      backgroundColor: isDark ? "#1a1a1a" : "#ffffff",
    },
  });

export default WebViewModal;
