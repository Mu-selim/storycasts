import { StateCreator } from 'zustand';

import type { TEpisode, TSingle } from '@/data/types';

export type TCurrentPlayingState = {
  current:
    | ((TSingle | TEpisode) & {
        cover: string;
        title: string;
        id: string;
      })
    | null;
  volume: number;
  duration: number;
  slider: number;
  isMuted?: boolean;
};

export type TCurrentPlayingActions = {
  setCurrent: (current: TCurrentPlayingState['current']) => void;
  setVolume: (volume: number) => void;
  setDuration: (duration: number) => void;
  setSlider: (slider: number) => void;
  setIsMuted: (isMuted: boolean) => void;
  clearCurrent: () => void;
};

export type TCurrentPlayingSlice = TCurrentPlayingState & TCurrentPlayingActions;

export const initialCurrentPlayingState: TCurrentPlayingState = {
  current: null,
  volume: 0.5,
  duration: 0,
  slider: 0,
  isMuted: false,
};
export const createCurrentPlayingSlice: StateCreator<TCurrentPlayingSlice> = (set) => ({
  ...initialCurrentPlayingState,
  setCurrent: (current) => set((state) => ({ ...state, current, duration: 0, slider: 0, volume: state.volume })),
  setVolume: (volume) => set((state) => ({ ...state, volume })),
  setDuration: (duration) => set((state) => ({ ...state, duration })),
  setSlider: (slider) => set((state) => ({ ...state, slider })),
  setIsMuted: (isMuted) => set((state) => ({ ...state, isMuted })),
  clearCurrent: () =>
    set((state) => ({ ...state, ...initialCurrentPlayingState, volume: state.volume, isMuted: state.isMuted })),
});
