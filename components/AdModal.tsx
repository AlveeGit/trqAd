import { Colors } from "@/constants/theme";
import { useTheme } from "@/contexts/ThemeContext";
import React, { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Modal,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { WebView } from "react-native-webview";
import { ThemedText } from "./themed-text";
import { ThemedView } from "./themed-view";
import { IconSymbol } from "./ui/icon-symbol";

interface AdModalProps {
  visible: boolean;
  adUrl: string;
  onClose: () => void;
  closeDelay?: number; // Delay in seconds before close button becomes active
}

const DEFAULT_CLOSE_DELAY = 5; // 5 seconds

export function AdModal({
  visible,
  adUrl,
  onClose,
  closeDelay = DEFAULT_CLOSE_DELAY,
}: AdModalProps) {
  const [isMuted, setIsMuted] = useState(false); // unmuted by default
  const { theme } = useTheme();
  const colors = Colors[theme];
  const [canClose, setCanClose] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(closeDelay);
  const webViewRef = useRef<WebView>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (visible) {
      setCanClose(false);
      setTimeRemaining(closeDelay);

      // Start countdown timer
      timerRef.current = setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev <= 1) {
            setCanClose(true);
            if (timerRef.current) {
              clearInterval(timerRef.current);
            }
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      // Reset when modal closes
      setCanClose(false);
      setTimeRemaining(closeDelay);
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [visible, closeDelay]);

  const handleClose = () => {
    if (canClose) {
      onClose();
    }
  };

  // Send mute/unmute command to iframe
  const sendMuteCommand = (mute: boolean) => {
    webViewRef.current?.injectJavaScript(`
      window.postMessage({ type: "SET_MUTE", value: ${mute} }, "*");
      true;
    `);
  };

  // Create iframe HTML for Revive ad
  const adHtml = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
        <style>
          html, body {
            margin:0; padding:0;
            width:100vw; height:100vh;
            background:black;
            overflow:hidden;
          }
          iframe {
            width:100vw !important;
            height:100vh !important;
            border:0;
          }
        </style>
      </head>
      <body>
        <iframe 
          id="reviveFrame"
          src="${adUrl}"
          width="100%" 
          height="100%" 
          frameborder="0">
        </iframe>
        <script>
          // Listen for mute/unmute from React Native
          window.addEventListener("message", function(e) {
            if (e.data?.type === "SET_MUTE") {
              const iframe = document.getElementById("reviveFrame");
              if (iframe && iframe.contentWindow) {
                iframe.contentWindow.postMessage({
                  type: "SET_MUTE",
                  value: e.data.value
                }, "*");
              }
            }
          });
        </script>
      </body>
    </html>
  `;
  // const adHtml = `
  //   <!DOCTYPE html>
  //   <html>
  //     <head>
  //       <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  //       <style>
  //         * {
  //           margin: 0;
  //           padding: 0;
  //           box-sizing: border-box;
  //         }
  //         body {
  //           width: 100%;
  //           height: 100vh;
  //           overflow: hidden;
  //           background-color: #000;
  //           display: flex;
  //           align-items: center;
  //           justify-content: center;
  //         }
  //         iframe {
  //           width: 100%;
  //           height: 100%;
  //           border: none;
  //         }
  //       </style>
  //     </head>
  //     <body>
  //       <iframe src="${adUrl}" allowfullscreen></iframe>
  //     </body>
  //   </html>
  // `;

  return (
    <Modal
      visible={visible}
      animationType="fade"
      presentationStyle="fullScreen"
      onRequestClose={canClose ? onClose : undefined}
      transparent={false}
    >
      <ThemedView
        style={[
          styles.container,
          { backgroundColor: colors.adModalBackground },
        ]}
      >
        <View style={styles.header}>
          <View style={styles.timerContainer}>
            {!canClose && (
              <ThemedText
                style={[styles.timerText, { color: colors.adCloseButtonText }]}
              >
                Ad closes in {timeRemaining}s
              </ThemedText>
            )}
          </View>
          {/* ------- MUTE / UNMUTE BUTTON ------- */}
          <View style={styles.muteContainer}>
            <TouchableOpacity
              onPress={() => {
                const newMute = !isMuted;
                setIsMuted(newMute);
                sendMuteCommand(newMute);
              }}
              style={styles.muteButton}
            >
              <Text style={styles.muteText}>{isMuted ? "🔊" : "🔇"}</Text>
            </TouchableOpacity>
          </View>
          <TouchableOpacity
            style={[
              styles.closeButton,
              {
                backgroundColor: canClose
                  ? colors.adCloseButton
                  : colors.adCloseButtonDisabled,
              },
            ]}
            onPress={handleClose}
            disabled={!canClose}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <IconSymbol
              name="xmark"
              size={20}
              color={canClose ? colors.adCloseButtonText : colors.textSecondary}
            />
          </TouchableOpacity>
        </View>
        <WebView
          ref={webViewRef}
          source={{ html: adHtml }}
          style={styles.webview}
          startInLoadingState={true}
          mediaPlaybackRequiresUserAction={false}
          javaScriptEnabled={true}
          domStorageEnabled={true}
          scalesPageToFit={true}
          allowsBackForwardNavigationGestures={false}
          renderLoading={() => (
            <View style={styles.loadingContainer}>
              <ActivityIndicator
                size="large"
                color={colors.adCloseButtonText}
              />
            </View>
          )}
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
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  timerContainer: {
    flex: 1,
  },
  timerText: {
    fontSize: 14,
    fontWeight: "600",
  },
  closeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  webview: {
    flex: 1,
    backgroundColor: "#000000",
  },
  loadingContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#000000",
  },
  muteContainer: {
    // position: "absolute",
      // top: 8,
      // left: 4,
  },
  muteButton: {
    backgroundColor: "#0008",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  muteText: {
    color: "white",
    fontSize: 14,
    fontWeight: "bold",
  },
});
