import React, { useRef, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
  Platform,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import * as Haptics from 'expo-haptics';
import { RotateCcw } from 'lucide-react-native';
import { useApp } from '@/contexts/AppContext';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const COUNTER_SIZE = Math.min(SCREEN_WIDTH * 0.7, 300);

export default function CounterScreen() {
  const {
    count,
    malaRounds,
    totalCount,
    targetMalas,
    chantName,
    theme,
    themeMode,
    beadProgress,
    BEADS_PER_MALA,
    increment,
    resetCount,
  } = useApp();

  const scaleAnim = useRef(new Animated.Value(1)).current;
  const pulseAnim = useRef(new Animated.Value(0)).current;
  const glowAnim = useRef(new Animated.Value(0.3)).current;

  React.useEffect(() => {
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, {
          toValue: 0.6,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(glowAnim, {
          toValue: 0.3,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    );
    pulse.start();
    return () => pulse.stop();
  }, [glowAnim]);

  const handlePress = useCallback(() => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }

    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.92,
        duration: 80,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 3,
        tension: 200,
        useNativeDriver: true,
      }),
    ]).start();

    Animated.sequence([
      Animated.timing(pulseAnim, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(pulseAnim, {
        toValue: 0,
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start();

    increment();
  }, [increment, scaleAnim, pulseAnim]);

  const handleReset = useCallback(() => {
    if (Platform.OS !== 'web') {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    }
    resetCount();
  }, [resetCount]);

  const pulseScale = pulseAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.15],
  });

  const pulseOpacity = pulseAnim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0, 0.3, 0],
  });

  const malaProgress = targetMalas > 0 ? Math.min(malaRounds / targetMalas, 1) : 0;

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar style={theme.statusBar} />

      <View style={styles.header}>
        <Text style={[styles.chantName, { color: theme.accent }]}>{chantName}</Text>
        <View style={[styles.malaInfoRow, { backgroundColor: theme.surfaceAlt, borderColor: theme.border }]}>
          <View style={styles.malaInfoItem}>
            <Text style={[styles.malaLabel, { color: theme.textSecondary }]}>Mala</Text>
            <Text style={[styles.malaValue, { color: theme.text }]}>{malaRounds}</Text>
          </View>
          <View style={[styles.malaInfoDivider, { backgroundColor: theme.border }]} />
          <View style={styles.malaInfoItem}>
            <Text style={[styles.malaLabel, { color: theme.textSecondary }]}>Target</Text>
            <Text style={[styles.malaValue, { color: theme.text }]}>{targetMalas}</Text>
          </View>
          <View style={[styles.malaInfoDivider, { backgroundColor: theme.border }]} />
          <View style={styles.malaInfoItem}>
            <Text style={[styles.malaLabel, { color: theme.textSecondary }]}>Total</Text>
            <Text style={[styles.malaValue, { color: theme.text }]}>{totalCount.toLocaleString()}</Text>
          </View>
        </View>
      </View>

      <View style={styles.counterArea}>
        <Animated.View
          style={[
            styles.pulseRing,
            {
              borderColor: theme.counterRing,
              transform: [{ scale: pulseScale }],
              opacity: pulseOpacity,
            },
          ]}
        />

        <TouchableOpacity
          activeOpacity={1}
          onPress={handlePress}
          testID="counter-button"
        >
          <Animated.View
            style={[
              styles.counterButton,
              {
                backgroundColor: theme.counterBg,
                borderColor: theme.counterRing,
                transform: [{ scale: scaleAnim }],
                shadowColor: theme.counterRing,
              },
            ]}
          >
            <Animated.View
              style={[
                styles.counterGlow,
                {
                  backgroundColor: theme.counterRing,
                  opacity: glowAnim,
                },
              ]}
            />
            <Text style={[styles.countText, { color: theme.text }]}>{count}</Text>
            <Text style={[styles.ofText, { color: theme.textSecondary }]}>
              of {BEADS_PER_MALA}
            </Text>

            <View style={styles.progressBarContainer}>
              <View
                style={[
                  styles.progressBarTrack,
                  { backgroundColor: theme.counterRingTrack },
                ]}
              >
                <View
                  style={[
                    styles.progressBarFill,
                    {
                      backgroundColor: theme.counterRing,
                      width: `${beadProgress * 100}%` as unknown as number,
                    },
                  ]}
                />
              </View>
            </View>
          </Animated.View>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.resetButton, { backgroundColor: theme.surfaceAlt, borderColor: theme.border }]}
          onPress={handleReset}
          testID="reset-button"
        >
          <RotateCcw size={18} color={theme.textSecondary} />
          <Text style={[styles.resetText, { color: theme.textSecondary }]}>Reset Beads</Text>
        </TouchableOpacity>
      </View>

      {targetMalas > 0 && (
        <View style={styles.footer}>
          <View style={styles.targetProgressContainer}>
            <View style={styles.targetProgressHeader}>
              <Text style={[styles.targetLabel, { color: theme.textSecondary }]}>
                Mala Progress
              </Text>
              <Text style={[styles.targetPercent, { color: theme.accent }]}>
                {Math.round(malaProgress * 100)}%
              </Text>
            </View>
            <View
              style={[
                styles.targetProgressTrack,
                { backgroundColor: theme.counterRingTrack },
              ]}
            >
              <View
                style={[
                  styles.targetProgressFill,
                  {
                    backgroundColor: theme.malaGold,
                    width: `${malaProgress * 100}%` as unknown as number,
                  },
                ]}
              />
            </View>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingBottom: 16,
  },
  header: {
    alignItems: 'center',
    paddingTop: 16,
    gap: 16,
  },
  chantName: {
    fontSize: 22,
    fontWeight: '700' as const,
    letterSpacing: 1,
  },
  malaInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderWidth: 1,
    width: '100%',
  },
  malaInfoItem: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  malaInfoDivider: {
    width: 1,
    height: 32,
  },
  malaLabel: {
    fontSize: 12,
    fontWeight: '500' as const,
    textTransform: 'uppercase' as const,
    letterSpacing: 0.5,
  },
  malaValue: {
    fontSize: 20,
    fontWeight: '700' as const,
  },
  counterArea: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 24,
  },
  pulseRing: {
    position: 'absolute',
    width: COUNTER_SIZE + 30,
    height: COUNTER_SIZE + 30,
    borderRadius: (COUNTER_SIZE + 30) / 2,
    borderWidth: 3,
  },
  counterButton: {
    width: COUNTER_SIZE,
    height: COUNTER_SIZE,
    borderRadius: COUNTER_SIZE / 2,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 10,
    overflow: 'hidden',
  },
  counterGlow: {
    position: 'absolute',
    top: -20,
    left: -20,
    right: -20,
    bottom: -20,
    borderRadius: COUNTER_SIZE,
  },
  countText: {
    fontSize: 72,
    fontWeight: '200' as const,
    lineHeight: 80,
  },
  ofText: {
    fontSize: 14,
    fontWeight: '500' as const,
    marginTop: 4,
  },
  progressBarContainer: {
    position: 'absolute',
    bottom: 24,
    left: 30,
    right: 30,
  },
  progressBarTrack: {
    height: 4,
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 2,
  },
  resetButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 24,
    borderWidth: 1,
  },
  resetText: {
    fontSize: 14,
    fontWeight: '600' as const,
  },
  footer: {
    paddingBottom: 8,
  },
  targetProgressContainer: {
    gap: 8,
  },
  targetProgressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  targetLabel: {
    fontSize: 13,
    fontWeight: '600' as const,
    textTransform: 'uppercase' as const,
    letterSpacing: 0.5,
  },
  targetPercent: {
    fontSize: 14,
    fontWeight: '700' as const,
  },
  targetProgressTrack: {
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
  },
  targetProgressFill: {
    height: '100%',
    borderRadius: 3,
  },
});
