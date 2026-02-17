import React from 'react';
import { View, Text, StyleSheet, StatusBar } from 'react-native';
import { activateKeepAwakeAsync } from 'expo-keep-awake';
import { useMetronome } from './src/hooks/useMetronome';
import { SpmControls } from './src/components/SpmControls';
import { SpmPresets } from './src/components/SpmPresets';
import { SessionControls } from './src/components/SessionControls';
import { Timer } from './src/components/Timer';
import { VolumeSlider } from './src/components/VolumeSlider';
import { colors } from './src/constants';

activateKeepAwakeAsync();

export default function App() {
  const {
    sessionState,
    spm,
    volume,
    elapsedSeconds,
    start,
    pause,
    resume,
    finish,
    incrementSpm,
    setSpm,
    setVolume,
  } = useMetronome();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>RunPace</Text>
      </View>

      {/* Timer */}
      <View style={styles.timerSection}>
        <Timer elapsedSeconds={elapsedSeconds} />
      </View>

      {/* SPM Controls - centered */}
      <View style={styles.center}>
        <SpmControls spm={spm} onIncrement={incrementSpm} />
      </View>

      {/* Preset buttons */}
      <View style={styles.presetsSection}>
        <SpmPresets currentSpm={spm} onSelect={setSpm} />
      </View>

      {/* Session Controls (START / PAUSE / RESUME+FINISH) */}
      <View style={styles.controlSection}>
        <SessionControls
          sessionState={sessionState}
          onStart={start}
          onPause={pause}
          onResume={resume}
          onFinish={finish}
        />
      </View>

      {/* Volume */}
      <View style={styles.volumeSection}>
        <VolumeSlider volume={volume} onVolumeChange={setVolume} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: 60,
  },
  header: {
    paddingTop: 12,
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.textSecondary,
    letterSpacing: 2,
  },
  timerSection: {
    alignItems: 'center',
    marginTop: 16,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  presetsSection: {
    marginBottom: 28,
  },
  controlSection: {
    alignItems: 'center',
    marginBottom: 40,
  },
  volumeSection: {
    marginBottom: 48,
  },
});
