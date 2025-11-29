import React from "react";
import {
  Alert,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";

interface SurveyModalProps {
  visible: boolean;
  onClose: () => void;
  onClearHistory: () => void;
}

const SurveyModal = ({
  visible,
  onClose,
  onClearHistory,
}: SurveyModalProps) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const handleFeedback = (rating: string) => {
    onClose();
    onClearHistory();
    Alert.alert("Thank you!", "Your feedback has been recorded.");
  };

  const handleSkip = () => {
    onClose();
    onClearHistory();
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles(isDark).modalOverlay}>
        <View style={styles(isDark).surveyContainer}>
          <Text style={styles(isDark).surveyTitle}>Rate your experience</Text>
          <Text style={styles(isDark).surveyText}>
            Thanks for using the app!
          </Text>

          <View style={styles(isDark).surveyButtons}>
            <TouchableOpacity
              style={[
                styles(isDark).surveyButton,
                styles(isDark).excellentButton,
              ]}
              onPress={() => handleFeedback("excellent")}
            >
              <Text style={styles(isDark).surveyButtonText}>Excellent</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles(isDark).surveyButton, styles(isDark).goodButton]}
              onPress={() => handleFeedback("good")}
            >
              <Text style={styles(isDark).surveyButtonText}>Good</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles(isDark).surveyButton, styles(isDark).poorButton]}
              onPress={() => handleFeedback("poor")}
            >
              <Text style={styles(isDark).surveyButtonText}>
                Needs Improvement
              </Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles(isDark).skipButton}
            onPress={handleSkip}
          >
            <Text style={styles(isDark).skipButtonText}>Skip</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = (isDark: boolean) =>
  StyleSheet.create({
    modalOverlay: {
      flex: 1,
      backgroundColor: "rgba(0, 0, 0, 0.6)",
      justifyContent: "center",
      alignItems: "center",
    },
    surveyContainer: {
      backgroundColor: isDark ? "#1a1a1a" : "#ffffff",
      padding: 24,
      borderRadius: 20,
      margin: 20,
      width: "85%",
      borderWidth: 1,
      borderColor: isDark ? "#333333" : "#e9ecef",
    },
    surveyTitle: {
      fontSize: 20,
      fontWeight: "600",
      fontFamily: "Roboto",
      textAlign: "center",
      marginBottom: 8,
      color: isDark ? "#ffffff" : "#000000",
    },
    surveyText: {
      fontSize: 16,
      fontFamily: "Roboto",
      textAlign: "center",
      marginBottom: 24,
      color: isDark ? "#cccccc" : "#6c757d",
    },
    surveyButtons: {
      gap: 12,
    },
    surveyButton: {
      paddingVertical: 14,
      paddingHorizontal: 24,
      borderRadius: 24,
      alignItems: "center",
    },
    excellentButton: {
      backgroundColor: "#22c55e",
    },
    goodButton: {
      backgroundColor: "#f59e0b",
    },
    poorButton: {
      backgroundColor: "#ef4444",
    },
    surveyButtonText: {
      color: "#ffffff",
      fontSize: 16,
      fontWeight: "500",
      fontFamily: "Roboto",
    },
    skipButton: {
      marginTop: 16,
      alignItems: "center",
      paddingVertical: 8,
    },
    skipButtonText: {
      color: isDark ? "#cccccc" : "#6c757d",
      fontSize: 14,
      fontFamily: "Roboto",
    },
  });

export default SurveyModal;
