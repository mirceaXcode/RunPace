import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Slider from '@react-native-community/slider';
import { colors } from '../constants';

interface VolumeSliderProps {
  volume: number;
  onVolumeChange: (value: number) => void;
}

export function VolumeSlider({ volume, onVolumeChange }: VolumeSliderProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>🔈</Text>
      <Slider
        style={styles.slider}
        minimumValue={0}
        maximumValue={1}
        step={0.01}
        value={volume}
        onValueChange={onVolumeChange}
        minimumTrackTintColor={colors.primary}
        maximumTrackTintColor={colors.sliderTrack}
        thumbTintColor={colors.textPrimary}
      />
      <Text style={styles.icon}>🔊</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    gap: 12,
  },
  slider: {
    flex: 1,
    height: 40,
  },
  icon: {
    fontSize: 20,
  },
});
