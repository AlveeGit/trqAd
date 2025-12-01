import { Colors } from "@/constants/theme";
import { useTheme } from "@/contexts/ThemeContext";
import { Game } from "@/data/games";
import { Image } from "expo-image";
import React from "react";
import { Platform, StyleSheet, TouchableOpacity, View } from "react-native";
import { ThemedText } from "./themed-text";

interface GameCardProps {
  game: Game;
  onPress: () => void;
}

export function GameCard({ game, onPress }: GameCardProps) {
  const { theme } = useTheme();
  const colors = Colors[theme];

  return (
    <TouchableOpacity
      style={[
        styles.card,
        {
          backgroundColor: colors.cardBackground,
          borderColor: colors.cardBorder,
        },
      ]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: game.image }}
          style={styles.image}
          contentFit="contain"
          transition={200}
        />
        {game.category && (
          <View
            style={[styles.categoryBadge, { backgroundColor: colors.primary }]}
          >
            <ThemedText style={styles.categoryText}>{game.category}</ThemedText>
          </View>
        )}
      </View>
      <View style={styles.content}>
        <ThemedText
          type="defaultSemiBold"
          style={styles.title}
          numberOfLines={2}
        >
          {game.title}
        </ThemedText>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    margin: 8,
    borderRadius: 16,
    overflow: "hidden",
    borderWidth: 1,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
      web: {
        boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
      },
    }),
  },
  imageContainer: {
    padding: 10,
    width: "100%",
    height: 140,
    position: "relative",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  categoryBadge: {
    position: "absolute",
    top: 8,
    right: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  categoryText: {
    fontSize: 10,
    color: "#ffffff",
    fontWeight: "600",
  },
  content: {
    padding: 12,
    minHeight: 60,
    justifyContent: "center",
  },
  title: {
    fontSize: 16,
    textAlign: "center",
  },
});
