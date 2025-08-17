'use client';

import { List, Play } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import Image from 'next/image';

import { localizeDigits } from '@/lib/utils';

import { AspectRatio } from '@/components/ui/aspect-ratio';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

import type { TPodcast } from '@/data/types';
import { useStore } from '@/store';

export const CardDisplay = ({ id, cover, description, tags, title, type, episodes, single }: TPodcast) => {
  const { dir, setCurrent, current } = useStore();
  const locale = useLocale();
  const t = useTranslations();
  const isSingle = !!single || type === 'single';

  const handlePlay = (id: string, audioUrl: string, title: string) => {
    if (id === current?.id) return;

    setCurrent({ id, audioUrl, cover, title });
  };

  return (
    <Card className="pt-0 overflow-hidden">
      <AspectRatio ratio={1 / 1}>
        <Image src={cover} alt={title.en} width={300} height={300} className="w-full h-auto object-cover" />
      </AspectRatio>
      <CardHeader>
        <CardTitle className="flex items-center justify-between gap-4">
          <span>{title[locale]}</span>
          <span className="text-xs text-muted-foreground font-medium">{isSingle ? t('single') : t('series')}</span>
        </CardTitle>
        <CardDescription className="sr-only">{description[locale]}</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-3">
        <p className="text-sm text-muted-foreground leading-relaxed">{description[locale]}</p>
        <div className="flex items-center gap-2 flex-wrap">
          {tags.map((tag) => (
            <Badge key={tag} variant="secondary" dir="auto">
              #{tag}
            </Badge>
          ))}
        </div>
        {isSingle ? (
          <div className="flex items-center gap-2 justify-between">
            <Button
              className="gap-2 cursor-pointer"
              onClick={() => handlePlay(id, single?.audioUrl ?? '', title[locale])}
            >
              <Play className="h-3.5 w-3.5 me-1" /> {t('play')}
            </Button>
            <span className="text-xs text-muted-foreground">
              {Math.round((single?.duration ?? 0) / 60)} {'minutes'}
            </span>
          </div>
        ) : (
          <Tabs defaultValue="episodes">
            <TabsList>
              <TabsTrigger value="episodes" className="gap-1">
                <List className="h-4 w-4" /> {t('episodes')}
              </TabsTrigger>
            </TabsList>
            <TabsContent value="episodes">
              <ScrollArea className="h-52 pe-1">
                <ul className="grid gap-2">
                  {episodes &&
                    episodes.map((e, i) => (
                      <li key={e.id} className="flex flex-col gap-2" dir={dir}>
                        <div className="text-sm flex items-center gap-2">
                          <Badge variant="outline">{localizeDigits((i + 1).toString(), locale)}</Badge>
                          <span dir={dir} className="text-start">
                            {e.title[locale]}
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-3 text-xs text-muted-foreground">
                          <span>
                            {localizeDigits(Math.round((e?.duration ?? 0) / 60).toString(), locale)} {t('mins')}
                          </span>
                          <Button
                            size="sm"
                            className="h-8 cursor-pointer"
                            onClick={() => handlePlay(e.id, e.audioUrl, e.title[locale])}
                          >
                            <Play className="h-3.5 w-3.5 me-1" /> {t('play')}
                          </Button>
                        </div>
                      </li>
                    ))}
                </ul>
              </ScrollArea>
            </TabsContent>
          </Tabs>
        )}
      </CardContent>
    </Card>
  );
};
