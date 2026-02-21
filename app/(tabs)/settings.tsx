import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Alert,
  Platform,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import * as Haptics from 'expo-haptics';
import { Sun, Moon, Eye, RotateCcw, Target, Type } from 'lucide-react-native';
import { useApp } from '@/contexts/AppContext';
import { ThemeMode } from '@/constants/colors';

const CHANT_OPTIONS = [
  'ॐ नमः शिवाय',
  'हरे कृष्ण',
  'ॐ नमो भगवते वासुदेवाय',
  'राम राम',
  'वाहेगुरु',
  'ॐ',
  'सत नाम',
];

const TARGET_OPTIONS = [5, 10, 21, 40, 51, 108];

export default function SettingsScreen() {
  const {
    theme,
    themeMode,
    malaRounds,
    totalCount,
    targetMalas,
    chantName,
    setThemeMode,
    setTargetMalas,
    setChantName,
    resetAll,
  } = useApp();

  const [customChant, setCustomChant] = useState<string>('');
  const [showCustomInput, setShowCustomInput] = useState<boolean>(false);

  const handleThemeChange = useCallback(
    (mode: ThemeMode) => {
      if (Platform.OS !== 'web') {
        Haptics.selectionAsync();
      }
      setThemeMode(mode);
    },
    [setThemeMode]
  );

  const handleResetAll = useCallback(() => {
    Alert.alert(
      'Reset All Progress',
      'This will reset your count, mala rounds, and total count. This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: () => {
            if (Platform.OS !== 'web') {
              Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
            }
            resetAll();
          },
        },
      ]
    );
  }, [resetAll]);

  const handleCustomChant = useCallback(() => {
    if (customChant.trim()) {
      setChantName(customChant.trim());
      setCustomChant('');
      setShowCustomInput(false);
      if (Platform.OS !== 'web') {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
    }
  }, [customChant, setChantName]);

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar style={theme.statusBar} />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.statsCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          <Text style={[styles.statsTitle, { color: theme.accent }]}>Your Journey</Text>
          <View style={styles.statsGrid}>
            <View style={[styles.statItem, { backgroundColor: theme.surfaceAlt }]}>
              <Text style={[styles.statNumber, { color: theme.text }]}>{malaRounds}</Text>
              <Text style={[styles.statLabel, { color: theme.textSecondary }]}>Malas Done</Text>
            </View>
            <View style={[styles.statItem, { backgroundColor: theme.surfaceAlt }]}>
              <Text style={[styles.statNumber, { color: theme.text }]}>
                {totalCount.toLocaleString()}
              </Text>
              <Text style={[styles.statLabel, { color: theme.textSecondary }]}>Total Jaaps</Text>
            </View>
          </View>
        </View>

        <View style={[styles.section, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionTitleRow}>
              <Sun size={18} color={theme.accent} />
              <Text style={[styles.sectionTitle, { color: theme.text }]}>Appearance</Text>
            </View>
          </View>
          <View style={styles.themeOptions}>
            {([
              { key: 'light' as ThemeMode, label: 'Light', icon: Sun },
              { key: 'dark' as ThemeMode, label: 'Dark', icon: Moon },
              { key: 'night' as ThemeMode, label: 'Night', icon: Eye },
            ]).map(({ key, label, icon: Icon }) => (
              <TouchableOpacity
                key={key}
                style={[
                  styles.themeOption,
                  {
                    backgroundColor:
                      themeMode === key ? theme.accent : theme.surfaceAlt,
                    borderColor:
                      themeMode === key ? theme.accent : theme.border,
                  },
                ]}
                onPress={() => handleThemeChange(key)}
                testID={`theme-${key}`}
              >
                <Icon
                  size={20}
                  color={themeMode === key ? '#FFFFFF' : theme.textSecondary}
                />
                <Text
                  style={[
                    styles.themeLabel,
                    {
                      color:
                        themeMode === key ? '#FFFFFF' : theme.textSecondary,
                    },
                  ]}
                >
                  {label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={[styles.section, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionTitleRow}>
              <Target size={18} color={theme.accent} />
              <Text style={[styles.sectionTitle, { color: theme.text }]}>Mala Target</Text>
            </View>
            <Text style={[styles.sectionSubtitle, { color: theme.textSecondary }]}>
              Set your daily mala goal
            </Text>
          </View>
          <View style={styles.targetGrid}>
            {TARGET_OPTIONS.map((target) => (
              <TouchableOpacity
                key={target}
                style={[
                  styles.targetOption,
                  {
                    backgroundColor:
                      targetMalas === target ? theme.accent : theme.surfaceAlt,
                    borderColor:
                      targetMalas === target ? theme.accent : theme.border,
                  },
                ]}
                onPress={() => {
                  if (Platform.OS !== 'web') Haptics.selectionAsync();
                  setTargetMalas(target);
                }}
                testID={`target-${target}`}
              >
                <Text
                  style={[
                    styles.targetText,
                    {
                      color:
                        targetMalas === target ? '#FFFFFF' : theme.text,
                    },
                  ]}
                >
                  {target}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={[styles.section, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionTitleRow}>
              <Type size={18} color={theme.accent} />
              <Text style={[styles.sectionTitle, { color: theme.text }]}>Chant Name</Text>
            </View>
            <Text style={[styles.sectionSubtitle, { color: theme.textSecondary }]}>
              Current: {chantName}
            </Text>
          </View>
          <View style={styles.chantGrid}>
            {CHANT_OPTIONS.map((chant) => (
              <TouchableOpacity
                key={chant}
                style={[
                  styles.chantOption,
                  {
                    backgroundColor:
                      chantName === chant ? theme.accent : theme.surfaceAlt,
                    borderColor:
                      chantName === chant ? theme.accent : theme.border,
                  },
                ]}
                onPress={() => {
                  if (Platform.OS !== 'web') Haptics.selectionAsync();
                  setChantName(chant);
                }}
              >
                <Text
                  style={[
                    styles.chantText,
                    {
                      color: chantName === chant ? '#FFFFFF' : theme.text,
                    },
                  ]}
                >
                  {chant}
                </Text>
              </TouchableOpacity>
            ))}
            <TouchableOpacity
              style={[
                styles.chantOption,
                {
                  backgroundColor: showCustomInput ? theme.accent : theme.surfaceAlt,
                  borderColor: showCustomInput ? theme.accent : theme.border,
                },
              ]}
              onPress={() => setShowCustomInput(!showCustomInput)}
            >
              <Text
                style={[
                  styles.chantText,
                  { color: showCustomInput ? '#FFFFFF' : theme.text },
                ]}
              >
                Custom...
              </Text>
            </TouchableOpacity>
          </View>
          {showCustomInput && (
            <View style={styles.customInputRow}>
              <TextInput
                style={[
                  styles.customInput,
                  {
                    backgroundColor: theme.surfaceAlt,
                    color: theme.text,
                    borderColor: theme.border,
                  },
                ]}
                value={customChant}
                onChangeText={setCustomChant}
                placeholder="Enter custom chant..."
                placeholderTextColor={theme.textSecondary}
                testID="custom-chant-input"
              />
              <TouchableOpacity
                style={[styles.customSaveBtn, { backgroundColor: theme.accent }]}
                onPress={handleCustomChant}
              >
                <Text style={styles.customSaveBtnText}>Save</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        <TouchableOpacity
          style={[styles.resetAllButton, { borderColor: '#E74C3C' }]}
          onPress={handleResetAll}
          testID="reset-all-button"
        >
          <RotateCcw size={18} color="#E74C3C" />
          <Text style={styles.resetAllText}>Reset All Progress</Text>
        </TouchableOpacity>

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    gap: 16,
  },
  statsCard: {
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    gap: 16,
  },
  statsTitle: {
    fontSize: 16,
    fontWeight: '700' as const,
    letterSpacing: 0.5,
    textTransform: 'uppercase' as const,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  statItem: {
    flex: 1,
    borderRadius: 14,
    padding: 16,
    alignItems: 'center',
    gap: 6,
  },
  statNumber: {
    fontSize: 28,
    fontWeight: '700' as const,
  },
  statLabel: {
    fontSize: 12,
    fontWeight: '600' as const,
    textTransform: 'uppercase' as const,
    letterSpacing: 0.3,
  },
  section: {
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    gap: 16,
  },
  sectionHeader: {
    gap: 4,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700' as const,
  },
  sectionSubtitle: {
    fontSize: 13,
    marginLeft: 26,
  },
  themeOptions: {
    flexDirection: 'row',
    gap: 10,
  },
  themeOption: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
  },
  themeLabel: {
    fontSize: 14,
    fontWeight: '600' as const,
  },
  targetGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  targetOption: {
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 12,
    borderWidth: 1,
    minWidth: 60,
    alignItems: 'center',
  },
  targetText: {
    fontSize: 16,
    fontWeight: '700' as const,
  },
  chantGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  chantOption: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 12,
    borderWidth: 1,
  },
  chantText: {
    fontSize: 14,
    fontWeight: '600' as const,
  },
  customInputRow: {
    flexDirection: 'row',
    gap: 10,
  },
  customInput: {
    flex: 1,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 14,
  },
  customSaveBtn: {
    borderRadius: 12,
    paddingHorizontal: 18,
    justifyContent: 'center',
  },
  customSaveBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700' as const,
  },
  resetAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1.5,
  },
  resetAllText: {
    color: '#E74C3C',
    fontSize: 15,
    fontWeight: '600' as const,
  },
  bottomSpacer: {
    height: 20,
  },
});
