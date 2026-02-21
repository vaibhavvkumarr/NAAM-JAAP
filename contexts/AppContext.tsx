import React, { useState, useEffect, useCallback, useMemo } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useQuery, useMutation } from '@tanstack/react-query';
import createContextHook from '@nkzw/create-context-hook';
import themes, { ThemeMode, Theme } from '@/constants/colors';

const STORAGE_KEYS = {
  THEME: 'jaap_theme',
  COUNT: 'jaap_count',
  MALA_ROUNDS: 'jaap_mala_rounds',
  TOTAL_COUNT: 'jaap_total_count',
  TARGET_MALAS: 'jaap_target_malas',
  CHANT_NAME: 'jaap_chant_name',
};

const BEADS_PER_MALA = 108;

interface AppState {
  themeMode: ThemeMode;
  count: number;
  malaRounds: number;
  totalCount: number;
  targetMalas: number;
  chantName: string;
}

const defaultState: AppState = {
  themeMode: 'light',
  count: 0,
  malaRounds: 0,
  totalCount: 0,
  targetMalas: 10,
  chantName: 'ॐ नमः शिवाय',
};

export const [AppProvider, useApp] = createContextHook(() => {
  const [state, setState] = useState<AppState>(defaultState);
  const [isReady, setIsReady] = useState<boolean>(false);

  const stateQuery = useQuery({
    queryKey: ['appState'],
    queryFn: async (): Promise<AppState> => {
      try {
        const [theme, count, malaRounds, totalCount, targetMalas, chantName] =
          await Promise.all([
            AsyncStorage.getItem(STORAGE_KEYS.THEME),
            AsyncStorage.getItem(STORAGE_KEYS.COUNT),
            AsyncStorage.getItem(STORAGE_KEYS.MALA_ROUNDS),
            AsyncStorage.getItem(STORAGE_KEYS.TOTAL_COUNT),
            AsyncStorage.getItem(STORAGE_KEYS.TARGET_MALAS),
            AsyncStorage.getItem(STORAGE_KEYS.CHANT_NAME),
          ]);

        return {
          themeMode: (theme as ThemeMode) ?? 'light',
          count: count ? parseInt(count, 10) : 0,
          malaRounds: malaRounds ? parseInt(malaRounds, 10) : 0,
          totalCount: totalCount ? parseInt(totalCount, 10) : 0,
          targetMalas: targetMalas ? parseInt(targetMalas, 10) : 10,
          chantName: chantName ?? 'ॐ नमः शिवाय',
        };
      } catch (e) {
        console.log('Error loading state:', e);
        return defaultState;
      }
    },
    staleTime: Infinity,
  });

  useEffect(() => {
    if (stateQuery.data) {
      setState(stateQuery.data);
      setIsReady(true);
    }
  }, [stateQuery.data]);

  const saveMutation = useMutation({
    mutationFn: async (updates: Partial<AppState>) => {
      const entries: [string, string][] = [];
      if (updates.themeMode !== undefined)
        entries.push([STORAGE_KEYS.THEME, updates.themeMode]);
      if (updates.count !== undefined)
        entries.push([STORAGE_KEYS.COUNT, String(updates.count)]);
      if (updates.malaRounds !== undefined)
        entries.push([STORAGE_KEYS.MALA_ROUNDS, String(updates.malaRounds)]);
      if (updates.totalCount !== undefined)
        entries.push([STORAGE_KEYS.TOTAL_COUNT, String(updates.totalCount)]);
      if (updates.targetMalas !== undefined)
        entries.push([STORAGE_KEYS.TARGET_MALAS, String(updates.targetMalas)]);
      if (updates.chantName !== undefined)
        entries.push([STORAGE_KEYS.CHANT_NAME, updates.chantName]);
      if (entries.length > 0) {
        await AsyncStorage.multiSet(entries);
      }
    },
  });

  const increment = useCallback(() => {
    setState((prev) => {
      const newCount = prev.count + 1;
      const newTotal = prev.totalCount + 1;
      let newMalaRounds = prev.malaRounds;
      let resetCount = newCount;

      if (newCount >= BEADS_PER_MALA) {
        newMalaRounds = prev.malaRounds + 1;
        resetCount = 0;
      }

      const updates = {
        count: resetCount,
        malaRounds: newMalaRounds,
        totalCount: newTotal,
      };
      saveMutation.mutate(updates);
      return { ...prev, ...updates };
    });
  }, [saveMutation]);

  const resetCount = useCallback(() => {
    const updates = { count: 0 };
    setState((prev) => ({ ...prev, ...updates }));
    saveMutation.mutate(updates);
  }, [saveMutation]);

  const resetAll = useCallback(() => {
    const updates = { count: 0, malaRounds: 0, totalCount: 0 };
    setState((prev) => ({ ...prev, ...updates }));
    saveMutation.mutate(updates);
  }, [saveMutation]);

  const setThemeMode = useCallback(
    (mode: ThemeMode) => {
      setState((prev) => ({ ...prev, themeMode: mode }));
      saveMutation.mutate({ themeMode: mode });
    },
    [saveMutation]
  );

  const setTargetMalas = useCallback(
    (target: number) => {
      setState((prev) => ({ ...prev, targetMalas: target }));
      saveMutation.mutate({ targetMalas: target });
    },
    [saveMutation]
  );

  const setChantName = useCallback(
    (name: string) => {
      setState((prev) => ({ ...prev, chantName: name }));
      saveMutation.mutate({ chantName: name });
    },
    [saveMutation]
  );

  const theme: Theme = useMemo(() => themes[state.themeMode], [state.themeMode]);

  const progress = useMemo(
    () => (state.targetMalas > 0 ? Math.min(state.malaRounds / state.targetMalas, 1) : 0),
    [state.malaRounds, state.targetMalas]
  );

  const beadProgress = useMemo(
    () => state.count / BEADS_PER_MALA,
    [state.count]
  );

  return {
    ...state,
    theme,
    isReady,
    progress,
    beadProgress,
    BEADS_PER_MALA,
    increment,
    resetCount,
    resetAll,
    setThemeMode,
    setTargetMalas,
    setChantName,
  };
});
