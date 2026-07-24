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
      "對音樂與樂器懷抱近乎無止境的熱情，接觸與演奏過數十種橫跨中西樂的樂器。憑藉廣泛的音樂經驗、敏銳的聆聽與旺盛的好奇心，學習薩克斯風三年多，便已參與多場管樂團的大型正式演出。",
      "作為資深樂迷，她也持續走進國內外演奏家的音樂現場，從不同的音色、風格與舞台經驗中汲取養分，為洄想帶來開放、多元而充滿探索精神的聲音視角。",
    ],
  },
  {
    number: "03",
    name: "郭品成",
    englishName: "Chris",
    role: "團員",
    instruments: "中音、上低音薩克斯風",
    description: [
      "從未接觸樂器的起點開始，學習薩克斯風近三年。從讀譜、樂理、演奏技巧到樂曲結構，一步一步建立對音樂的理解，也在每一次練習與合奏中，慢慢尋找屬於自己的聲音。",
      "演奏能力仍在持續磨練，但他始終帶著穩定的熱情，努力追趕兩位前輩的背影——無論在人生或音樂上。對他而言，持續學習、認真傾聽，並與夥伴一起向前，是投入洄想最單純，也最珍貴的理由。",
    ],
  },
] as const;
