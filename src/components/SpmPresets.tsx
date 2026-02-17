import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../constants';

const PRESETS = [160, 170, 180, 190];

interface SpmPresetsProps {
  currentSpm: number;
  onSelect: (spm: number) => void;
}

export function SpmPresets({ currentSpm, onSelect }: SpmPresetsProps) {
  return (
    <View style={styles.container}>
      {PRESETS.map((preset) => {
        const isActive = currentSpm === preset;
        return (
          <TouchableOpacity
            key={preset}
            style={[styles.preset, isActive && styles.presetActive]}
            onPress={() => onSelect(preset)}
            activeOpacity={0.7}
          >
            <Text style={[styles.presetText, isActive && styles.presetTextActive]}>
              {preset}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
  },
  preset: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.inactive,
  },
  presetActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  presetText: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.textSecondary,
    fontVariant: ['tabular-nums'],
  },
  presetTextActive: {
    color: colors.textPrimary,
  },
});
