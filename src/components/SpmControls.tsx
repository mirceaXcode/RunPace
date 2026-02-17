import React, { useRef, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Pressable,
} from 'react-native';
import { colors } from '../constants';

interface SpmControlsProps {
  spm: number;
  onIncrement: (delta: number) => void;
}

export function SpmControls({ spm, onIncrement }: SpmControlsProps) {
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const startLongPress = useCallback(
    (delta: number) => {
      timeoutRef.current = setTimeout(() => {
        intervalRef.current = setInterval(() => {
          onIncrement(delta);
        }, 100);
      }, 300);
    },
    [onIncrement]
  );

  const stopLongPress = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        {/* Left column: -5 above - */}
        <View style={styles.column}>
          <TouchableOpacity
            style={styles.smallButton}
            onPress={() => onIncrement(-5)}
            activeOpacity={0.7}
          >
            <Text style={styles.smallButtonText}>-5</Text>
          </TouchableOpacity>
          <Pressable
            style={({ pressed }) => [
              styles.button,
              pressed && styles.buttonPressed,
            ]}
            onPress={() => onIncrement(-1)}
            onPressIn={() => startLongPress(-1)}
            onPressOut={stopLongPress}
          >
            <Text style={styles.buttonText}>−</Text>
          </Pressable>
        </View>

        {/* SPM Display */}
        <View style={styles.spmContainer}>
          <Text style={styles.spmNumber}>{spm}</Text>
          <Text style={styles.spmLabel}>SPM</Text>
        </View>

        {/* Right column: +5 above + */}
        <View style={styles.column}>
          <TouchableOpacity
            style={styles.smallButton}
            onPress={() => onIncrement(5)}
            activeOpacity={0.7}
          >
            <Text style={styles.smallButtonText}>+5</Text>
          </TouchableOpacity>
          <Pressable
            style={({ pressed }) => [
              styles.button,
              pressed && styles.buttonPressed,
            ]}
            onPress={() => onIncrement(1)}
            onPressIn={() => startLongPress(1)}
            onPressOut={stopLongPress}
          >
            <Text style={styles.buttonText}>+</Text>
          </Pressable>
        </View>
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
    alignItems: 'center',
    gap: 20,
  },
  column: {
    alignItems: 'center',
    gap: 12,
  },
  spmContainer: {
    alignItems: 'center',
    minWidth: 140,
  },
  spmNumber: {
    fontSize: 96,
    fontWeight: '200',
    color: colors.textPrimary,
    fontVariant: ['tabular-nums'],
    lineHeight: 110,
  },
  spmLabel: {
    fontSize: 16,
    color: colors.textSecondary,
    letterSpacing: 4,
    textTransform: 'uppercase',
    marginTop: 4,
  },
  button: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.inactive,
  },
  buttonPressed: {
    backgroundColor: colors.inactive,
  },
  buttonText: {
    fontSize: 28,
    color: colors.textPrimary,
    fontWeight: '300',
  },
  smallButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.inactive,
  },
  smallButtonText: {
    fontSize: 14,
    color: colors.textSecondary,
    fontWeight: '500',
  },
});
