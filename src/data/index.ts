import type { TPodcast } from "./types";

export const PODCASTS: TPodcast[] = [
  {
    id: "eight-series",
    type: "series",
    cover: "https://i.postimg.cc/tRtjQGLq/studio-square-thumbnail.jpg",
    tags: ["audio drama", "horror", "cinematic", "series"],
    title: {
      ar: "مسلسل (تمانية)",
      en: "Series (Tamanya)",
    },
    description: {
      ar: "حلقات تمثيلية صوتية، رعب من نوع مختلف، و تجربة صوت سينمائية.",
      en: "Audio drama episodes, a different kind of horror, and a cinematic sound experience.",
    },
    episodes: [
      {
        id: "eight-series-s01-e01",
        title: {
          ar: "مسلسل (تمانية) - الحلقة الأولى - الرحلة",
          en: "Series (Tamanya) – Episode 1 – The Journey",
        },
        audioUrl: "https://youtu.be/V-besXc6RIM?si=_yefB8fXI4QnFWXy",
        duration: 0,
      },
      {
        id: "eight-series-s01-e02",
        title: {
          ar: "مسلسل (تمانية) - الحلقة الثانية - الصوت",
          en: "Series (Tamanya) – Episode 2 – The Sound",
        },
        audioUrl: "https://youtu.be/bteolYwNAFE?si=45hvXYKGVAOBXiV9",
        duration: 0,
      },
      {
        id: "eight-series-s01-e03",
        title: {
          ar: "مسلسل (تمانية) - الحلقة الثالثة- إيفا",
          en: "Series (Tamanya) – Episode 3 – Eva",
        },
        audioUrl: "https://youtu.be/wTtW6ocaNBc?si=Rz9P69u5_MzJImoB",
        duration: 0,
      },
      {
        id: "eight-series-s01-e04",
        title: {
          ar: "مسلسل (تمانية) - الحلقة الرابعة - التحدي",
          en: "Series (Tamanya) – Episode 4 – The Challenge",
        },
        audioUrl: "https://youtu.be/BDDmzoPPOag?si=GfO82U4plS_ih_5j",
        duration: 0,
      },
      {
        id: "eight-series-s01-e05",
        title: {
          ar: "مسلسل (تمانية) - الحلقة الخامسة - المقابلة",
          en: "Series (Tamanya) – Episode 5 – The Interview",
        },
        audioUrl: "https://youtu.be/iAFVKl-hz9Y?si=V7ldCfdzTjcTeorO",
        duration: 0,
      },
      {
        id: "eight-series-s01-e06",
        title: {
          ar: "مسلسل (تمانية) - الحلقة السادسة- الجوع",
          en: "Series (Tamanya) – Episode 6 – Hunger",
        },
        audioUrl: "https://youtu.be/gL2CyEhBla4?si=4e8YuvY3cMBhPR_0",
        duration: 0,
      },
      {
        id: "eight-series-s01-e07",
        title: {
          ar: "مسلسل (تمانية) - الحلقة السابعة - سنضحك",
          en: "Series (Tamanya) – Episode 7 – We Will Laugh",
        },
        audioUrl: "https://youtu.be/wiD4C9rqRyo?si=_RblMN5JoiAx_Sb3",
        duration: 0,
      },
      {
        id: "eight-series-s01-e08",
        title: {
          ar: "مسلسل (تمانية) - الحلقة الأخيرة - الغراب",
          en: "Series (Tamanya) – Final Episode – The Crow",
        },
        audioUrl: "https://youtu.be/njqE-SV8l5o?si=Dszdb_h4L1aAxuVg",
        duration: 0,
      },
    ],
  },
  {
    id: "safari-series",
    type: "series",
    cover: "https://i.postimg.cc/7ZQ6tRqr/safari.jpg",
    tags: ["audio drama", "adventure", "cinematic", "series"],
    title: {
      ar: "سافاري - د. أحمد خالد توفيق",
      en: "Safari - Dr. Ahmed Khaled Tawfik",
    },
    description: {
      ar: "حلقات الدراما الإذاعية (سفاري) بالترتيب أنتاج قناة تسجيل",
      en: "Radio drama episodes (Safari) in order, produced by Tasjeel Channel",
    },
    episodes: [
      {
        id: "safari-series-s01-e01",
        title: {
          ar: "الوباء الجزء الأول- سافاري- د. أحمد خالد توفيق- دراما إذاعية- العدد رقم1",
          en: "The Plague Part 1 - Safari - Dr. Ahmed Khaled Tawfik - Radio Drama - Issue 1",
        },
        audioUrl: "https://youtu.be/rVfqKYAdS0E?si=cGkUsGLTt5cZZMB8",
        duration: 1 * 60 * 60 + 4 * 60 + 46,
      },
      {
        id: "safari-series-s01-e02",
        title: {
          ar: "الوباء الجزء الثاني- سافاري- د. أحمد خالد توفيق- دراما إذاعية- العدد رقم1",
          en: "The Plague Part 2 - Safari - Dr. Ahmed Khaled Tawfik - Radio Drama - Issue 1",
        },
        audioUrl: "https://youtu.be/EXslhnXCSw8?si=3GsXj_2CI3JEzXpW",
        duration: 1 * 60 * 60 + 2 * 60 + 35,
      },
      {
        id: "safari-series-s01-e03",
        title: {
          ar: "خاطفو الأجساد- سافاري- د. أحمد خالد توفيق- دراما إذاعية- العدد رقم2",
          en: "Body Snatchers - Safari - Dr. Ahmed Khaled Tawfik - Radio Drama - Issue 2",
        },
        audioUrl: "https://youtu.be/TBwDjsus-Wg?si=twx8ipEUT1__j6jV",
        duration: 1 * 60 * 60 + 4 * 60 + 3,
      },
      {
        id: "safari-series-s01-e04",
        title: {
          ar: "الحريق- سافاري- د. أحمد خالد توفيق- دراما إذاعية- العدد رقم3",
          en: "The Fire - Safari - Dr. Ahmed Khaled Tawfik - Radio Drama - Issue 3",
        },
        audioUrl: "https://youtu.be/Z4LLY-RT4Rs?si=D3abKNDG1MQsX-PQ",
        duration: 1 * 60 * 60 + 44 * 60 + 37,
      },
      {
        id: "safari-series-s01-e05",
        title: {
          ar: "رقصة الموت- سافاري- د. أحمد خالد توفيق- دراما إذاعية- العدد رقم4",
          en: "The Dance of Death - Safari - Dr. Ahmed Khaled Tawfik - Radio Drama - Issue 4",
        },
        audioUrl: "https://youtu.be/ZbzMmRQKIZk?si=RVP9jxAvDRPmObMI",
        duration: 1 * 60 * 60 + 41 * 60,
      },
    ],
  },
  {
    id: "bob-eltari5-mozart-the-last-tune-single",
    type: "single",
    cover: "https://i.postimg.cc/pL9hvvGL/bob-elttari5.jpg",
    tags: ["audio drama", "cinematic", "series"],
    title: {
      ar: "موتسارت - اللحن الأخير",
      en: "Mozart - The Last Tune",
    },
    description: {
      ar: "موتسارت - اللحن الأخير",
      en: "Mozart - The Last Tune",
    },
    single: {
      audioUrl: "https://youtu.be/HjZRB9XfNAE?si=bkorjhBXbPpwVQ06",
      duration: 41 * 60 + 16,
    },
  },
  {
    id: "bet-elasrar",
    type: "series",
    cover: "https://i.postimg.cc/Ghdxb4Gh/bet-elasrar.jpg",
    tags: ["audio drama", "horror", "cinematic", "series"],
    title: {
      ar: "بيت الأسرار",
      en: "House of Secrets",
    },
    description: {
      ar: "قضايا غريبة، و مواضيع غامضة و مرعبة.",
      en: "Strange cases, mysterious and terrifying topics.",
    },
    episodes: [
      {
        id: "bet-elasrar-s01-e01",
        title: {
          ar: "شبح السيدة البنية - بيت الأسرار",
          en: "The Brown Lady Ghost - House of Secrets",
        },
        audioUrl: "https://youtu.be/4SJGzipMGkw?si=SuDpVl7bNvmRZuIc",
        duration: 24 * 60 + 45,
      },
      {
        id: "bet-elasrar-s01-e02",
        title: {
          ar: "جزيرة اللا عودة - بيت الأسرار",
          en: "The Island of No Return - House of Secrets",
        },
        audioUrl: "https://youtu.be/KhGdWpz4j-M?si=f74Sc4yNsIBm-8KM",
        duration: 24 * 60 + 32,
      },
    ],
  },
];
