import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { Colors } from "@/constants/theme";
import { useTheme } from "@/contexts/ThemeContext";
import React from "react";
import { Platform, StyleSheet, Switch, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SettingsScreen() {
  const { theme, toggleTheme } = useTheme();
  const colors = Colors[theme];
  const isDarkMode = theme === "dark";

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
      edges={["top"]}
    >
      <ThemedView style={styles.header}>
        <ThemedText type="title" style={styles.title}>
          Settings
        </ThemedText>
      </ThemedView>

      <ThemedView style={styles.content}>
        <View
          style={[styles.settingItem, { borderBottomColor: colors.cardBorder }]}
        >
          <View style={styles.settingContent}>
            <View style={styles.settingIconContainer}>
              <IconSymbol
                name={isDarkMode ? "moon.fill" : "sun.max.fill"}
                size={24}
                color={colors.primary}
              />
            </View>
            <View style={styles.settingTextContainer}>
              <ThemedText type="defaultSemiBold" style={styles.settingTitle}>
                Dark Mode
              </ThemedText>
              <ThemedText
                style={[
                  styles.settingDescription,
                  { color: colors.textSecondary },
                ]}
              >
                {isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
              </ThemedText>
            </View>
          </View>
          <Switch
            value={isDarkMode}
            onValueChange={toggleTheme}
            trackColor={{ false: colors.buttonSecondary, true: colors.primary }}
            thumbColor={colors.background}
            ios_backgroundColor={colors.buttonSecondary}
          />
        </View>

        <View
          style={[
            styles.infoSection,
            { backgroundColor: colors.backgroundSecondary },
          ]}
        >
          <IconSymbol
            name="info.circle.fill"
            size={20}
            color={colors.textSecondary}
          />
          <ThemedText
            style={[styles.infoText, { color: colors.textSecondary }]}
          >
            Toggle dark mode to customize your app experience
          </ThemedText>
        </View>
      </ThemedView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 16,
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
    fontSize: 32,
    fontWeight: "bold",
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  settingItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  settingContent: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    marginRight: 16,
  },
  settingIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  settingTextContainer: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    marginBottom: 4,
  },
  settingDescription: {
    fontSize: 14,
  },
  infoSection: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 12,
    marginTop: 24,
    gap: 12,
  },
  infoText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
  },
});

