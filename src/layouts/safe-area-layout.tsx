'use client';

import { SafeArea } from 'capacitor-plugin-safe-area';
import { SplashScreen } from '@capacitor/splash-screen';
import { useEffect, useState } from 'react';

import type { TChildrenProp } from '@/app/[locale]/types';
import { useStore } from '@/store';

export const SafeAreaLayout = ({ children }: TChildrenProp) => {
  const [mounted, setMounted] = useState(false);
  const { safeArea, setSafeArea } = useStore();

  useEffect(() => {
    const calculateSafeArea = async () => {
      const { insets } = await SafeArea.getSafeAreaInsets();
      const { statusBarHeight } = await SafeArea.getStatusBarHeight();
      setSafeArea({ safeArea: { ...insets, statusBarHeight } });
      setMounted(true);
      await SplashScreen.hide();
    };
    calculateSafeArea();
  }, [setSafeArea]);

  if (!mounted || !safeArea) return null;
  return <div className="overflow-hidden">{children}</div>;
};
