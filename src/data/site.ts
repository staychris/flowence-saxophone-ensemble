export const site = {
  name: "洄想薩克斯風室內樂團",
  englishName: "Flowence Saxophone Ensemble",
  shortName: "洄想 Flowence",
  tagline: "讓記憶，在聲音裡流動。",
  englishTagline: "Where Memories Flow Through Sound.",
  description:
    "洄想薩克斯風室內樂團由黃建益、林奇蓉與郭品成組成。三位來自不同背景的音樂愛好者，因薩克斯風相遇，以流動、傾聽與共鳴，探索屬於彼此的室內樂聲音。",
  googleFormUrl:
    import.meta.env.PUBLIC_GOOGLE_FORM_URL ||
    "https://docs.google.com/forms/d/e/1FAIpQLScAEOtOnKO_8GIiDcWy4I1MJoJA7q3oZHLdOTA68liUGgVyWg/viewform",
} as const;

export const navigation = [
  { label: "關於洄想", englishLabel: "About", href: "#about" },
  { label: "聲音理念", englishLabel: "Philosophy", href: "#philosophy" },
  { label: "團員", englishLabel: "Members", href: "#members" },
  { label: "聯絡", englishLabel: "Contact", href: "#contact" },
] as const;

export const philosophies = [
  {
    number: "01",
    title: "流動",
    englishTitle: "Flow",
    description:
      "旋律不屬於單一聲部，而是在不同樂器與演奏者之間流轉。每一次接續與回應，都讓音樂保持生命。",
  },
  {
    number: "02",
    title: "傾聽",
    englishTitle: "Listening",
    description:
      "室內樂不是幾個人同時演奏，而是持續聽見彼此。傾聽呼吸、音色、力度與留白，才能找到真正共同的聲音。",
  },
  {
    number: "03",
    title: "共鳴",
    englishTitle: "Resonance",
    description:
      "我們追求的不是完全一致，而是讓不同背景與音樂理解，在合奏中找到平衡，產生更深的共鳴。",
  },
] as const;

export const members = [
  {
    number: "01",
    name: "黃建益",
    englishName: "Johnny",
    role: "團長",
    description:
      "以教師與合奏者的雙重角色，帶領團隊從演奏技巧走向彼此傾聽的室內樂合作。",
  },
  {
    number: "02",
    name: "林奇蓉",
    englishName: "Chelsea",
    role: "團員",
    description:
      "帶著不同的生活與職業經驗走入音樂，在合奏中尋找個人聲音與整體平衡。",
  },
  {
    number: "03",
    name: "郭品成",
    englishName: "Chris",
    role: "團員",
    description:
      "因對薩克斯風與室內樂的喜愛投入合奏，與團員共同探索聲部之間的呼吸、音色與共鳴。",
  },
] as const;
