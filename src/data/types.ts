export type TSingle = {
  audioUrl: string;
  duration?: number;
};

export type TEpisode = {
  id: string;
  title: {
    ar: string;
    en: string;
  };
  audioUrl: string;
  duration?: number;
};

export type TPodcast = {
  id: string;
  type: 'single' | 'series';
  cover: string;
  tags: string[];
  title: {
    ar: string;
    en: string;
  };
  description: {
    ar: string;
    en: string;
  };
  single?: TSingle | null;
  episodes?: TEpisode[] | null;
};
