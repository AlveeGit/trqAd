import React, { useState } from "react";
import { FlatList, Platform, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { AdModal } from "@/components/AdModal";
import { GameCard } from "@/components/GameCard";
import { GameModal } from "@/components/GameModal";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { AD_CONFIG } from "@/config/ads";
import { Colors } from "@/constants/theme";
import { useTheme } from "@/contexts/ThemeContext";
import { Game, games } from "@/data/games";

export default function HomeScreen() {
  const { theme } = useTheme();
  const colors = Colors[theme];
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const [isGameModalVisible, setIsGameModalVisible] = useState(false);
  const [isAdModalVisible, setIsAdModalVisible] = useState(false);

  const handleGamePress = (game: Game) => {
    setSelectedGame(game);
    setIsGameModalVisible(true);
  };

  const handleGameClose = () => {
    setIsGameModalVisible(false);
    // Show ad modal after game closes
    setIsAdModalVisible(true);
  };

  const handleGameComplete = () => {
    setIsGameModalVisible(false);
    // Show ad modal after game completes
    setIsAdModalVisible(true);
  };

  const handleAdClose = () => {
    setIsAdModalVisible(false);
    setSelectedGame(null);
  };

  const renderGameCard = ({ item }: { item: Game }) => (
    <GameCard game={item} onPress={() => handleGamePress(item)} />
  );

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
      edges={["top"]}
    >
      <ThemedView
        style={[styles.header, { backgroundColor: colors.background }]}
      >
        <ThemedText type="title" style={styles.title}>
          Games
        </ThemedText>
        <ThemedText style={[styles.subtitle, { color: colors.textSecondary }]}>
          Choose a game to play
        </ThemedText>
      </ThemedView>

      <FlatList
        data={games}
        renderItem={renderGameCard}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        columnWrapperStyle={styles.row}
      />

      {selectedGame && (
        <>
          <GameModal
            visible={isGameModalVisible}
            gameUrl={selectedGame.url}
            gameTitle={selectedGame.title}
            onClose={handleGameClose}
            onGameComplete={handleGameComplete}
          />
          <AdModal
            visible={isAdModalVisible}
            adUrl={AD_CONFIG.reviveAdUrl}
            onClose={handleAdClose}
            closeDelay={AD_CONFIG.closeDelay}
          />
        </>
      )}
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
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
  },
  listContent: {
    padding: 8,
    paddingBottom: 20,
  },
  row: {
    justifyContent: "space-between",
  },
});
