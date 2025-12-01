import { Colors } from "@/constants/theme";
import { useTheme } from "@/contexts/ThemeContext";
import React, { useRef } from "react";
import {
  ActivityIndicator,
  Modal,
  Platform,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { WebView } from "react-native-webview";
import { ThemedText } from "./themed-text";
import { ThemedView } from "./themed-view";
import { IconSymbol } from "./ui/icon-symbol";

interface GameModalProps {
  visible: boolean;
  gameUrl: string;
  gameTitle: string;
  onClose: () => void;
  onGameComplete?: () => void;
}

export function GameModal({
  visible,
  gameUrl,
  gameTitle,
  onClose,
  onGameComplete,
}: GameModalProps) {
  const { theme } = useTheme();
  const colors = Colors[theme];
  const webViewRef = useRef<WebView>(null);

  const handleMessage = (event: any) => {
    try {
      const data = JSON.parse(event.nativeEvent.data);
      if (data.type === "gameComplete" || data.type === "levelComplete") {
        onGameComplete?.();
        onClose();
      }
    } catch (error) {
      // Ignore parsing errors
    }
  };

  const injectedJavaScript = `
    (function() {
      // Listen for common game completion events
      window.addEventListener('message', function(event) {
        if (event.data && (event.data.type === 'gameComplete' || event.data.type === 'levelComplete')) {
          window.ReactNativeWebView.postMessage(JSON.stringify(event.data));
        }
      });

      // Override common game completion functions
      const originalAlert = window.alert;
      window.alert = function(message) {
        if (message && (message.includes('Complete') || message.includes('Winner') || message.includes('Finished'))) {
          window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'gameComplete' }));
        }
        return originalAlert.apply(this, arguments);
      };

      // Listen for URL changes that might indicate game completion
      let lastUrl = window.location.href;
      setInterval(() => {
        if (window.location.href !== lastUrl) {
          lastUrl = window.location.href;
          if (lastUrl.includes('complete') || lastUrl.includes('finished') || lastUrl.includes('winner')) {
            window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'gameComplete' }));
          }
        }
      }, 1000);
    })();
    true;
  `;

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="fullScreen"
      onRequestClose={onClose}
    >
      <ThemedView
        style={[styles.container, { backgroundColor: colors.modalBackground }]}
      >
        <View style={[styles.header, { borderBottomColor: colors.cardBorder }]}>
          <ThemedText type="defaultSemiBold" style={styles.title}>
            {gameTitle}
          </ThemedText>
          <TouchableOpacity
            style={[
              styles.closeButton,
              { backgroundColor: colors.buttonSecondary },
            ]}
            onPress={onClose}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <IconSymbol
              name="xmark"
              size={20}
              color={colors.buttonSecondaryText}
            />
          </TouchableOpacity>
        </View>
        <WebView
          ref={webViewRef}
          source={{ uri: gameUrl }}
          style={styles.webview}
          onMessage={handleMessage}
          injectedJavaScript={injectedJavaScript}
          startInLoadingState={true}
          renderLoading={() => (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color={colors.primary} />
            </View>
          )}
          allowsBackForwardNavigationGestures
          mediaPlaybackRequiresUserAction={false}
          javaScriptEnabled={true}
          domStorageEnabled={true}
          sharedCookiesEnabled={true}
        />
      </ThemedView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    paddingTop: Platform.OS === "ios" ? 60 : 40,
    borderBottomWidth: 1,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  title: {
    fontSize: 18,
    flex: 1,
    marginRight: 16,
  },
  closeButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  webview: {
    flex: 1,
    backgroundColor: "transparent",
  },
  loadingContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: "center",
    justifyContent: "center",
  },
});

