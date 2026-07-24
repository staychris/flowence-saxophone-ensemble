export const site = {
  name: "洄想薩克斯風室內樂團",
  englishName: "Flowence Saxophone Ensemble",
  shortName: "洄想 Flowence",
  tagline: "讓記憶，在聲音裡流動。",
  englishTagline: "Where Memories Flow Through Sound.",
  description:
    "洄想薩克斯風室內樂團由黃建益、林奇蓉與郭品成組成。三位來自不同音樂養成與人生軌跡的演奏者，從教學相遇走向室內樂夥伴，在多種薩克斯風音域之間，以呼吸、傾聽與共鳴塑造共同聲音。",
  googleFormUrl:
    import.meta.env.PUBLIC_GOOGLE_FORM_URL ||
    "https://docs.google.com/forms/d/e/1FAIpQLScAEOtOnKO_8GIiDcWy4I1MJoJA7q3oZHLdOTA68liUGgVyWg/viewform",
} as const;

export const navigation = [
  { label: "關於洄想", englishLabel: "About", href: "#about" },
  { label: "團員", englishLabel: "Members", href: "#members" },
  { label: "聲音理念", englishLabel: "Philosophy", href: "#philosophy" },
  { label: "聯絡", englishLabel: "Contact", href: "#contact" },
] as const;

export const philosophies = [
  {
    number: "01",
    title: "流動",
    englishTitle: "Flow",
    description:
      "高音、中音、次中音與上低音薩克斯風各有不同質地；當旋律與聲部在三人之間流轉，每一次接續都讓音樂產生新的方向。",
  },
  {
    number: "02",
    title: "傾聽",
    englishTitle: "Listening",
    description:
      "不同的音樂養成與生活節奏一起進入排練。從起音、呼吸到留白，持續聽見彼此，才能在差異之間找到可以共同呼吸的位置。",
  },
  {
    number: "03",
    title: "共鳴",
    englishTitle: "Resonance",
    description:
      "共同聲音不要求相同起點，而是讓專業經驗、廣泛探索與持續學習彼此回應，在合奏中形成只屬於洄想的平衡。",
  },
] as const;

export const members = [
  {
    number: "01",
    name: "黃建益",
    englishName: "Johnny",
    role: "團長",
    instruments: "高音、中音、次中音、上低音薩克斯風",
    description: [
      "擁有深厚而紮實的薩克斯風演奏與教學背景。1998 年以薩克斯風演奏金獎畢業於法國國立凡爾賽音樂院，同年取得巴黎師範音樂院高級教育文憑；任教經歷涵蓋實踐大學與真理大學音樂相關科系，並曾擔任台北市立交響樂團管樂團首席多年。",
      "教學耐心而細膩，對音樂有著深刻且獨到的理解，善於將演奏觀念轉化為清楚的方法，引導學生在聲音之外，也理解呼吸、姿態與身體的運用。近年投入公路車與鐵人三項，並將肌群訓練與動作調整融入教學，是團隊沉穩謙和的領航者，也是名副其實的「薩克鐵人」。",
    ],
  },
  {
    number: "02",
    name: "林奇蓉",
    englishName: "Chelsea",
    role: "團員",
    instruments: "高音、中音、次中音、上低音薩克斯風",
    description: [
      "對音樂與樂器懷抱近乎無止境的熱情，接觸與演奏過數十種橫跨中西樂的樂器。她在音樂以外有自己的正職工作，自 2023 年上半年起跟隨黃建益學習薩克斯風；憑藉廣泛的音樂經驗、敏銳的聆聽與旺盛的好奇心，已參與多場管樂團的大型正式演出。",
      "作為資深樂迷，她也持續走進國內外演奏家的演出現場，從不同的音色、風格與舞台經驗中汲取養分，為洄想帶來開放、多元而充滿探索精神的聲音視角。",
    ],
  },
  {
    number: "03",
    name: "郭品成",
    englishName: "Chris",
    role: "團員",
    instruments: "中音、上低音薩克斯風",
    description: [
      "在音樂以外有自己的正職工作，自 2023 年下半年起，從未接觸樂器的起點開始學習薩克斯風，並於 2026 年 6 月開始跟隨黃建益學習。從讀譜、樂理、演奏技巧到樂曲結構，一步一步建立對音樂的理解，也在每一次練習與合奏中，慢慢尋找屬於自己的聲音。",
      "他始終帶著穩定的熱情，在工作與生活之間持續安排練習、認真傾聽，並與夥伴一起向前。從零開始、逐步累積的學習歷程，為洄想帶來真實而踏實的聲音視角；對他而言，這也是投入洄想最單純、最珍貴的理由。",
    ],
  },
] as const;
