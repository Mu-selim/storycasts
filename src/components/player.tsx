'use client';

/* eslint-disable @typescript-eslint/ban-ts-comment */
import { debounce } from 'lodash';
import { LoaderIcon, PauseIcon, PlayIcon, Volume2Icon, VolumeXIcon, XIcon } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import Image from 'next/image';
import { useRef, useState } from 'react';
import ReactPlayer from 'react-player';

import { formatDuration } from '@/lib/utils';

import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';

import { useStore } from '@/store';

export const Player = () => {
  const locale = useLocale();
  const t = useTranslations();
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const {
    safeArea,
    current,
    isMuted,
    volume,
    duration,
    setSlider,
    slider,
    clearCurrent,
    setVolume,
    setDuration,
    setIsMuted,
  } = useStore();
  const playerRef = useRef<typeof ReactPlayer | null>(null);
  const isMutedOrVolumeZero = isMuted || volume === 0;

  const handleJumpTo = (seconds: number) => {
    if (playerRef.current) {
      // @ts-expect-error
      playerRef.current.seekTo(seconds, 'seconds');
    }
  };

  const handleMuteToggle = () => {
    if (isMuted) setIsMuted(false);
    else setIsMuted(true);
  };

  const handleTogglePlay = () => {
    if (isPlaying) setIsPlaying(false);
    else setIsPlaying(true);
  };

  if (!current) return null;
  return (
    <div
      className="fixed bottom-[-1px] w-full border border-t-gray-300 dark:border-t-gray-100/20 z-30 backdrop-blur supports-[backdrop-filter]:bg-background/60"
      style={{ paddingBottom: `${safeArea.bottom}px` }}
    >
      <div className="size-0 overflow-hidden hidden">
        <ReactPlayer
          // @ts-expect-error
          ref={playerRef}
          url={current.audioUrl}
          playing={isPlaying}
          width="100%"
          height="100%"
          volume={isMuted ? 0 : volume}
          onReady={() => {
            if (slider !== 0) handleJumpTo(slider);
            setIsLoading(false);
          }}
          onEnded={() => setIsPlaying(false)}
          onDuration={(duration) => setDuration(duration)}
          onProgress={({ playedSeconds }) => setSlider(playedSeconds)}
          onBuffer={() => setIsLoading(true)}
          onBufferEnd={() => setIsLoading(false)}
        />
      </div>
      <footer className="w-full relative">
        <div className="container py-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="size-12 border rounded-lg overflow-hidden">
                <Image src={current.cover} alt={current.title} width={48} height={48} />
              </div>
              <div className="flex-auto truncate">
                <div className="flex flex-col gap-1">
                  <span className="text-xs text-muted-foreground">{t('now_playing')}</span>
                  <span className="font-medium text-sm md:text-base text-muted-foreground whitespace-break-spaces">
                    {current.title}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="text-sm text-muted-foreground flex items-center sm:justify-end gap-1 w-28">
                <span>{formatDuration(slider, { locale, omitHourIfZero: true })}</span>
                <span>/</span>
                <span>{formatDuration(duration, { locale, omitHourIfZero: true })}</span>
              </div>
              <div className="flex items-center gap-4">
                <Button className="flex items-center justify-center cursor-pointer" onClick={handleMuteToggle}>
                  {isMutedOrVolumeZero ? <VolumeXIcon className="size-5" /> : <Volume2Icon className="size-5" />}
                </Button>
                <Slider
                  value={[Math.round(volume * 100)]}
                  onValueChange={(value) => setVolume(value[0] / 100)}
                  max={100}
                  step={1}
                  className="w-16"
                />
                <Button className="flex items-center justify-center cursor-pointer" onClick={handleTogglePlay}>
                  {isLoading && isPlaying ? (
                    <LoaderIcon className="size-5 animate-spin" />
                  ) : isPlaying ? (
                    <PauseIcon className="size-5" />
                  ) : (
                    <PlayIcon className="size-5" />
                  )}
                </Button>
                <Button className="flex items-center justify-center cursor-pointer ms-auto" onClick={clearCurrent}>
                  <XIcon className="size-5" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </footer>
      <div className="absolute w-full -top-1 bg-red">
        <Slider
          value={[slider]}
          max={duration}
          step={1}
          className="w-full"
          onValueChange={(value) => {
            const time = value[0];
            setSlider(time);
            debounce(() => handleJumpTo(time), 100)();
          }}
        />
      </div>
    </div>
  );
};
