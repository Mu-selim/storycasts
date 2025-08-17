'use client';

import { Capacitor } from '@capacitor/core';
import type { CSSProperties } from 'react';

import type { TChildrenProp } from '@/app/[locale]/types';
import { useStore } from '@/store';

const platform = Capacitor.getPlatform();
const isIos = platform === 'ios';

export const MainLayout = ({ children }: TChildrenProp) => {
  const { safeArea, current } = useStore();

  const pt = isIos ? safeArea.top : 0;
  const pb = current ? safeArea.bottom : 0;

  return (
    <div
      data-platform={platform}
      data-player={current ? 'true' : 'false'}
      style={
        {
          '--safe-top': `${pt}px`,
          '--safe-bottom': `${pb}px`,
        } as CSSProperties
      }
      className="main-layout"
    >
      <div className="my-6">{children}</div>
    </div>
  );
};
