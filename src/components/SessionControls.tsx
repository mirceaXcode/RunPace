import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../constants';
import type { SessionState } from '../hooks/useMetronome';

interface SessionControlsProps {
  sessionState: SessionState;
  onStart: () => void;
  onPause: () => void;
  onResume: () => void;
  onFinish: () => void;
}

export function SessionControls({
  sessionState,
  onStart,
  onPause,
  onResume,
  onFinish,
}: SessionControlsProps) {
  if (sessionState === 'idle') {
    return (
      <View style={styles.container}>
        <TouchableOpacity
          style={[styles.button, styles.startButton]}
          onPress={onStart}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>START</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (sessionState === 'running') {
    return (
      <View style={styles.container}>
        <TouchableOpacity
          style={[styles.button, styles.pauseButton]}
          onPress={onPause}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>PAUSE</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // paused
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <TouchableOpacity
          style={[styles.button, styles.resumeButton]}
          onPress={onResume}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>RESUME</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.button, styles.finishButton]}
          onPress={onFinish}
          activeOpacity={0.8}
        >
          <Text style={styles.finishButtonText}>FINISH</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  row: {
    flexDirection: 'row',
    gap: 16,
  },
  button: {
    paddingHorizontal: 36,
    paddingVertical: 18,
    borderRadius: 44,
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 140,
  },
  startButton: {
    backgroundColor: colors.primary,
  },
  pauseButton: {
    backgroundColor: colors.primary,
  },
  resumeButton: {
    backgroundColor: colors.primary,
  },
  finishButton: {
    backgroundColor: colors.surface,
    borderWidth: 2,
    borderColor: colors.inactive,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: 2,
  },
  finishButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textSecondary,
    letterSpacing: 2,
  },
});
