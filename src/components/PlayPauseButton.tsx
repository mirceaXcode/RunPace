import React from 'react';
import { TouchableOpacity, View, StyleSheet } from 'react-native';
import { colors } from '../constants';

interface PlayPauseButtonProps {
  isPlaying: boolean;
  onPress: () => void;
}

export function PlayPauseButton({ isPlaying, onPress }: PlayPauseButtonProps) {
  return (
    <TouchableOpacity
      style={[styles.button, isPlaying && styles.buttonActive]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      {isPlaying ? (
        <View style={styles.pauseContainer}>
          <View style={styles.pauseBar} />
          <View style={styles.pauseBar} />
        </View>
      ) : (
        <View style={styles.playTriangle} />
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.inactive,
  },
  buttonActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  pauseContainer: {
    flexDirection: 'row',
    gap: 10,
  },
  pauseBar: {
    width: 8,
    height: 28,
    backgroundColor: colors.textPrimary,
    borderRadius: 2,
  },
  playTriangle: {
    width: 0,
    height: 0,
    borderLeftWidth: 24,
    borderTopWidth: 15,
    borderBottomWidth: 15,
    borderLeftColor: colors.textPrimary,
    borderTopColor: 'transparent',
    borderBottomColor: 'transparent',
    marginLeft: 6, // optical centering
  },
});
