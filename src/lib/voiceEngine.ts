export type Language = "te" | "hi" | "ta";
export type DomainTab = "all" | "retail" | "labour" | "farming" | "education";

export interface Transaction {
  id: string;
  type: "purchase" | "sale" | "expense";
  category: "retail" | "labour" | "farming";
  item: string;
  quantityKg: number;
  amount: number;
  unitCost: number;
  profit: number;
  dateLabel: string;
}

export interface UdhaarReminder {
  id: string;
  person: string;
  amount: number;
  dueWhen: string;
  settled: boolean;
}

export interface EducationalVideo {
  id: string;
  topicKeywords: string[];
  titles: Record<Language, string>;
  summaries: Record<Language, string>;
  youtubeEmbedId: string;
  duration: string;
}

export interface LiveLedgerContext {
  activeTab: DomainTab;
  shopkeeperLang: Language;
  customerLang: Language | "auto";
  totalSales: number;
  totalExpenditure: number;
  totalNetProfit: number;
  topProductName: string;
  topProductProfit: number;
  labourSpend: number;
  farmingSpend: number;
  reminders: UdhaarReminder[];
  transactions: Transaction[];
}

export interface ParsedIntentJSON {
  actions: Array<
    | "log_purchase"
    | "log_sale"
    | "set_reminder"
    | "query_analytics"
    | "search_video"
    | "bridge_translate"
  >;
  normalizedText: string;
  detectedSpeakerLang: Language;
  purchase?: { item: string; quantityKg: number; amount: number; unitCost: number };
  sale?: { item: string; quantityKg: number; amount: number; profit: number };
  reminder?: { person: string; amount: number; dueWhen: string };
  analyticsQuery?: string;
  videoQuery?: string;
}

export const LANGUAGE_LABELS: Record<Language, { name: string; native: string; ttsCode: string }> = {
  te: { name: "Telugu", native: "తెలుగు", ttsCode: "te-IN" },
  hi: { name: "Hindi", native: "हिन्दी", ttsCode: "hi-IN" },
  ta: { name: "Tamil", native: "தமிழ்", ttsCode: "ta-IN" },
};

export const GREETINGS: Record<Language, string> = {
  te: "నమస్కారం! మైక్రోఫోన్ నొక్కి మీ కొనుగోలు, అమ్మకం, లాభనష్టాలు లేదా కస్టమర్ ప్రశ్న చెప్పండి.",
  hi: "नमस्कार! माइक्रोफ़ोन दबाएं और अपनी खरीद, बिक्री, लाभ-हानि या ग्राहक का सवाल बोलें।",
  ta: "வணக்கம்! மைக்ரோஃபோனை அழுத்தி உங்கள் கொள்முதல், விற்பனை, லாப-நஷ்டம் அல்லது வாடிக்கையாளர் கேள்வியைச் சொல்லுங்கள்.",
};

export const GREETINGS_SPOKEN_FALLBACK: Record<Language, string> = {
  te: "Namaskaram! Microphone nokki mee konugolu, ammakam, laabha nashtaalu leda customer prashna cheppandi.",
  hi: "Namaskar! Microphone dabayein aur apni kharid, bikri, laabh-haani ya grahak ka sawaal bolein.",
  ta: "Vanakkam! Microphone azhuthi ungal kolmuthal, virpanai, laaba-nashtam allathu vaadikkaiyaalar kelviyai sollungal.",
};

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: "tx-1",
    type: "purchase",
    category: "retail",
    item: "Rice (50 kg)",
    quantityKg: 50,
    amount: 2200,
    unitCost: 44,
    profit: 0,
    dateLabel: "Last Week",
  },
  {
    id: "tx-2",
    type: "sale",
    category: "retail",
    item: "Rice (40 kg)",
    quantityKg: 40,
    amount: 2400,
    unitCost: 44,
    profit: 640,
    dateLabel: "Last Week",
  },
  {
    id: "tx-3",
    type: "sale",
    category: "retail",
    item: "Tomatoes (25 kg)",
    quantityKg: 25,
    amount: 900,
    unitCost: 24,
    profit: 300,
    dateLabel: "Last Week",
  },
  {
    id: "tx-4",
    type: "expense",
    category: "farming",
    item: "Fertilizer (Current Season)",
    quantityKg: 50,
    amount: 1400,
    unitCost: 28,
    profit: 0,
    dateLabel: "This Season",
  },
  {
    id: "tx-5",
    type: "expense",
    category: "labour",
    item: "Field Harvest Labour (2 Workers)",
    quantityKg: 0,
    amount: 800,
    unitCost: 0,
    profit: 0,
    dateLabel: "2 Days Ago",
  },
];

export const INITIAL_REMINDERS: UdhaarReminder[] = [
  {
    id: "rem-1",
    person: "Rahul",
    amount: 300,
    dueWhen: "Tomorrow",
    settled: false,
  },
  {
    id: "rem-2",
    person: "Akash",
    amount: 450,
    dueWhen: "Friday",
    settled: false,
  },
];

export const EDUCATIONAL_VIDEOS: EducationalVideo[] = [
  {
    id: "vid-tomato",
    topicKeywords: ["tomato", "curl", "curling", "leaf", "leaves", "twisted", "tamata", "thakkali"],
    titles: {
      te: "టమోటా ఆకులు ముడత పడకుండా నివారణ చర్యలు",
      hi: "टमाटर के पत्ते मुड़ने (लीफ कर्ल) का आसान इलाज",
      ta: "தக்காளி இலை சுருட்டல் நோயை தடுக்கும் முறைகள்",
    },
    summaries: {
      te: "1. తెల్లదోమ నివారణకు వేప నూనె (5ml/లీటర్) పిచికారీ చేయండి. 2. సోకిన ఆకులను తొలగించి పొటాషియం ఎరువు వేయండి.",
      hi: "1. सफेद मक्खी रोकने के लिए नीम के तेल (5ml प्रति लीटर) का छिड़काव करें। 2. मुड़े हुए पत्तों को हटाकर संतुलित खाद दें।",
      ta: "1. வெள்ளை ஈக்களைக் கட்டுப்படுத்த வேப்ப எண்ணெய் (5ml/லிட்டர்) தெளிக்கவும். 2. பாதிக்கப்பட்ட இலைகளை அகற்றி உரம் இடவும்.",
    },
    youtubeEmbedId: "B4r8p2E4bQ8",
    duration: "01:45",
  },
  {
    id: "vid-storage",
    topicKeywords: ["store", "storage", "spoil", "vegetables", "fresh", "produce", "kuragayalu", "sabzi"],
    titles: {
      te: "కూరగాయలు పాడవకుండా ఎక్కువ రోజులు నిల్వ చేసే పద్ధతులు",
      hi: "सब्जियों को खराब होने से बचाने के देसी तरीके",
      ta: "காய்கறிகள் கெடாமல் நீண்ட நாட்கள் சேமிக்கும் முறை",
    },
    summaries: {
      te: "1. తడి లేకుండా ఆరబెట్టి గాలి ఆడే వెదురు బుట్టల్లో ఉంచండి. 2. ఆకుకూరలను తడి గోనె సంచితో కప్పి చల్లని నీడలో నిల్వ చేయండి.",
      hi: "1. सब्जियों को सुखाकर हवादार बांस की टोकरियों में रखें। 2. हरी सब्जियों को गीले जूट के बोरे से ढककर ठंडी जगह रखें।",
      ta: "1. ஈரமின்றி உலர்த்தி காற்றோட்டமான கூடைகளில் வைக்கவும். 2. கீரைகளை ஈரமான சணல் பையால் மூடி நிழலில் சேமிக்கவும்.",
    },
    youtubeEmbedId: "ysz5S6PUM-U",
    duration: "02:10",
  },
];

export function detectSpokenLanguage(rawInput: string, fallbackLang: Language): Language {
  if (/[\u0900-\u097F]/.test(rawInput)) return "hi";
  if (/[\u0B80-\u0BFF]/.test(rawInput)) return "ta";
  if (/[\u0C00-\u0C7F]/.test(rawInput)) return "te";

  const lower = rawInput.toLowerCase();
  if (
    /\b(chahiye|kitna|kitne|bhaiya|de\s*do|dedo|chawal|aata|cheeni|becha|kharida|kya|hai|rupaye|nuksan|ghata|munafa)\b/.test(
      lower
    )
  ) {
    return "hi";
  }
  if (/\b(vendum|evvalavu|anna|kodu|arisi|thakkali|vengayam|vanginen|vitren|irukku|enna|izhappu)\b/.test(lower)) {
    return "ta";
  }
  if (/\b(kavali|entha|anna|ivvandi|biyyam|konnanu|ammanu|undi|emi|eroju|eeroju|nashtam|nashta|labham)\b/.test(lower)) {
    return "te";
  }
  return fallbackLang;
}

function extractAllNumbers(text: string): number[] {
  const matches = text.match(/\d[\d,]*/g);
  if (!matches) return [];
  return matches.map((m) => Number(m.replace(/,/g, "")));
}

export function normalizeMixedLanguage(rawInput: string): string {
  let text = rawInput.toLowerCase().trim();

  // Fix speech-to-text time format like "5:20" -> "520"
  text = text.replace(/(\d+):(\d{2})/g, "$1$2");

  const wordNumbers: Record<string, string> = {
    one: "1",
    two: "2",
    three: "3",
    four: "4",
    five: "5",
    ten: "10",
    fifteen: "15",
    twenty: "20",
    thirty: "30",
    forty: "40",
    fifty: "50",
    hundred: "100",
    "ఒక": "1",
    "రెండు": "2",
    "ఐదు": "5",
    "పది": "10",
    "టెన్": "10",
    "యాభై": "50",
    "ఫిఫ్టీ": "50",
    "వంద": "100",
    "एक": "1",
    "दो": "2",
    "पांच": "5",
    "दस": "10",
    "पचास": "50",
    "सौ": "100",
    "ஒன்று": "1",
    "இரண்டு": "2",
    "ஐந்து": "5",
    "பத்து": "10",
    "ஐம்பது": "50",
    "நூறு": "100",
  };

  Object.keys(wordNumbers).forEach((word) => {
    text = text.replace(new RegExp(word, "gi"), wordNumbers[word]);
  });

  text = text.replace(/(?:అండ్|మరియు|और|மற்றும்)/gi, " and ");
  text = text.replace(/(?:ఫర్|కోసం|के लिए|க்கு)/gi, " for ");
  text = text.replace(/(?:ఫ్రమ్|నుండి|से|இடமிருந்து)/gi, " from ");

  text = text.replace(
    /(\d+)\s*(?:quintals?|క్వింటాల్|क्विंटल|குவிண்டால்)/gi,
    (_, num) => `${Number(num) * 100} kg`
  );
  text = text.replace(
    /(\d+)\s*(?:dozens?|డజన్|दर्जन|டஜன்)/gi,
    (_, num) => `${Number(num) * 12} units`
  );
  text = text.replace(/(?:kilos?|kgs?|కేజీస్?|కిలోల?|కిలో|किलो|கிலோ)/gi, "kg");
  text = text.replace(/(?:rupees|rs\.?|రూపాయలు|రూపాయల|रुपये|रुपए|ரூபாய்)/gi, "rupees");

  // Customer request verbs
  text = text.replace(
    /(?:chahiye|de\s*do|dedo|kavali|ivvandi|vendum|kodu|give\s*me|want|wants|चाहिए|दे दो|కావాలి|ఇవ్వండి|வேண்டும்|கொடு)/gi,
    " customer_wants "
  );

  // Shopkeeper actions
  text = text.replace(
    /(?:konnanu|konna|kharida|kharid|vanginen|vangi|purchased|buy|bought|కొన్నాను|కొన్నా|కొనుగోలు|खरीदा|खरीदे|வாங்கினேன்)/gi,
    "bought"
  );
  text = text.replace(
    /(?:ammanu|amma|ammi|becha|bech|vitren|vittu|sell|sold|సోల్డ్?|అమ్మాను|అమ్మా|అమ్మకం|बेचा|बेचे|விற்றேன்)/gi,
    "sold"
  );
  text = text.replace(/(?:remind|రిమైండ్|రిమైండర్|याद|நினைவூட்டல்)/gi, "remind");
  text = text.replace(/(?:collect|కలెక్ట్|వసూలు|लेने|வசூலிக்க)/gi, "collect");
  text = text.replace(
    /(?:bakaya|udhaar|udhar|baaki|baki|appu|kadan|credit|owe|owes|pending|బాకీ|అప్పు|उधार|बाकी|பாக்கி|கடன்)/gi,
    "udhaar"
  );

  // Items
  text = text.replace(/(?:biyyam|chawal|arisi|రైస్|బియ్యం|चावल|அரிசி)/gi, "rice");
  text = text.replace(/(?:tamata|thakkali|టమోటా|టమాటా|टमाटर|தக்காளி)/gi, "tomato");
  text = text.replace(/(?:ullipaya|pyaz|vengayam|ఉల్లిపాయ|प्याज|வெங்காயம்)/gi, "onion");
  text = text.replace(/(?:bangaladumpa|aloo|urulaikizhangu|బంగాళాదుంప|आलू|உருளைக்கிழங்கு)/gi, "potato");
  text = text.replace(/(?:wheat|godhumalu|gehun|gothumai|గోధుమలు|गेहूं|கோதுமை)/gi, "wheat");
  text = text.replace(/(?:dal|pappu|paruppu|పప్పు|दाल|பருப்பு)/gi, "dal");
  text = text.replace(/(?:eruvu|khad|uram|ఎరువు|ఎరువులు|खाद|உரம்)/gi, "fertilizer");
  text = text.replace(/(?:kuragayalu|sabzi|vegetables|కూరగాయలు|सब्जी|सब्जियां|காய்கறிகள்)/gi, "vegetables");
  text = text.replace(
    /(?:coolie|labour|labor|workers|worker|wage|wages|కూలీ|మనుషులు|వేతనం|मजदूर|मजदूरी|வேலையாட்கள்|கூலி)/gi,
    "labour"
  );
  text = text.replace(/(?:రాహుల్|राहुल|ராகுல்)/gi, "rahul");
  text = text.replace(/(?:ఆకాష్|आकाश|ஆகாஷ்)/gi, "akash");

  // Loss / Deficit Intents (including ASR misrecognitions like "nashta poem" / "loose")
  text = text.replace(
    /(?:nashtam|nashta\s*poem|nashta|nuksan|ghata|izhappu|deficit|losses|loss|loose|lost|నష్టం|నష్టపోయాం|नुकसान|घाटा|நஷ்டம்|இழப்பு)/gi,
    " loss_query "
  );

  // Time & Specific Question Intents (including ASR quirks like "heroes prophets" -> "today profit")
  text = text.replace(
    /(?:stock|available|left|remaining|inventory|baki\s*stock|నిల్వ\s*ఉంది|स्टॉक|बाकी\s*है|இருப்பு)/gi,
    "stock_query"
  );
  text = text.replace(
    /(?:balance|net|overall|total\s*hisab|ఖాతా\s*బ్యాలెన్స్|हिसाब|கணக்கு)/gi,
    "balance_query"
  );
  text = text.replace(/(?:repu|kal|nalai|టుమారో|రేపు|कल|நாளை)/gi, "tomorrow");
  text = text.replace(
    /(?:ee\s*roju|eeroju|eroju|heroes|hero\s*juice|aaj|indru|టుడే|ఈరోజు|ఈ రోజు|आज|இன்று)/gi,
    "today"
  );
  text = text.replace(
    /(?:labham|munafa|laabam|prophets?|profits?|earnings|income|లాభం|ఆదాయం|मुनाफा|लाभ|லாபம்)/gi,
    "profit"
  );
  text = text.replace(/(?:kharchu|expense|expenditure|spend|spent|cost|ఖర్చు|खर्च|செலவு)/gi, "expense");
  text = text.replace(/(?:sales?|amakaalu|vikray|వிற்பனை|అమ్మకాలు|बिक्री)/gi, "sales");
  text = text.replace(/(?:rate|price|bhav|vilai|ధర|రేటు|भाव|விலை)/gi, "price");
  text = text.replace(/(?:entha|how much|how many|kitna|kitne|evvalavu|ఎంత|ఎన్ని|कितना|कितने|எவ்வளவு)/gi, "howmuch");
  text = text.replace(/(?:mudatha|leaf curl|disease|problem|ముడత|తెగులు|मुड़ने|சுருட்டல்)/gi, "curl");
  text = text.replace(/(?:nilva|store|spoil|fresh|బచానే|నిల్వ|बचाने|சேமிக்கும்)/gi, "store");

  return text;
}

const ITEM_LOCAL_NAMES: Record<string, Record<Language, string>> = {
  Rice: { te: "బియ్యం (Rice)", hi: "चावल (Rice)", ta: "அரிசி (Rice)" },
  Tomato: { te: "టమోటా (Tomato)", hi: "टमाटर (Tomato)", ta: "தக்காளி (Tomato)" },
  Onion: { te: "ఉల్లిపాయలు (Onion)", hi: "प्याज (Onion)", ta: "வெங்காயம் (Onion)" },
  Potato: { te: "బంగాళాదుంపలు (Potato)", hi: "आलू (Potato)", ta: "உருளைக்கிழங்கு (Potato)" },
  Wheat: { te: "గోధుమలు (Wheat)", hi: "गेहूं (Wheat)", ta: "கோதுமை (Wheat)" },
  Dal: { te: "పప్పు (Dal)", hi: "दाल (Dal)", ta: "பருப்பு (Dal)" },
  Fertilizer: { te: "ఎరువులు (Fertilizer)", hi: "खाद (Fertilizer)", ta: "உரம் (Fertilizer)" },
};

export interface VoiceCommandResult {
  json: ParsedIntentJSON;
  shopkeeperReply: string;
  allReplies: Record<Language, string>;
  spokenFallback: Record<Language, string>;
  customerBridgeReply?: { lang: Language; text: string; spokenText: string };
}

export function parseVoiceCommand(
  rawInput: string,
  unitCostMap: Record<string, number>,
  ctx?: LiveLedgerContext
): VoiceCommandResult {
  const shopkeeperLang = ctx?.shopkeeperLang ?? "te";
  const autoDetectedLang = detectSpokenLanguage(rawInput, shopkeeperLang);
  const manualCustomerLang = ctx?.customerLang && ctx.customerLang !== "auto" ? ctx.customerLang : null;
  const customerLang: Language =
    manualCustomerLang ||
    (autoDetectedLang !== shopkeeperLang ? autoDetectedLang : shopkeeperLang === "te" ? "hi" : "te");

  const normalized = normalizeMixedLanguage(rawInput);
  const actions: ParsedIntentJSON["actions"] = [];
  const json: ParsedIntentJSON = {
    actions,
    normalizedText: normalized,
    detectedSpeakerLang: autoDetectedLang,
  };

  const knownItems = ["rice", "tomato", "onion", "potato", "wheat", "dal", "fertilizer"];
  const detectedItemRaw = knownItems.find((it) => normalized.includes(it)) || "Rice";
  const item = detectedItemRaw.charAt(0).toUpperCase() + detectedItemRaw.slice(1);
  const itemLabelShop = ITEM_LOCAL_NAMES[item]?.[shopkeeperLang] || item;
  const itemLabelCust = ITEM_LOCAL_NAMES[item]?.[customerLang] || item;

  const activeUnitCost = unitCostMap[item] || (item === "Tomato" ? 24 : 44);
  const sellingRate = Math.round(activeUnitCost * 1.18);

  const liveTxs = ctx?.transactions ?? INITIAL_TRANSACTIONS;
  const liveReminders = ctx?.reminders ?? INITIAL_REMINDERS;
  const currentTab = ctx?.activeTab ?? "all";
  const isTodayOnly = normalized.includes("today");

  const retailTxs = liveTxs.filter((t) => t.category === "retail");
  const shopSales = retailTxs
    .filter((t) => t.type === "sale" && (!isTodayOnly || t.dateLabel.startsWith("Today")))
    .reduce((s, t) => s + t.amount, 0);
  const shopPurchases = retailTxs
    .filter((t) => t.type === "purchase" && (!isTodayOnly || t.dateLabel.startsWith("Today")))
    .reduce((s, t) => s + t.amount, 0);
  const shopProfit = retailTxs
    .filter((t) => t.type === "sale" && (!isTodayOnly || t.dateLabel.startsWith("Today")))
    .reduce((s, t) => s + t.profit, 0);
  const shopLoss = retailTxs
    .filter((t) => t.type === "sale" && t.profit < 0 && (!isTodayOnly || t.dateLabel.startsWith("Today")))
    .reduce((s, t) => s + Math.abs(t.profit), 0);

  const liveSales = ctx?.totalSales ?? 3300;
  const liveProfit = ctx?.totalNetProfit ?? 940;
  const liveExpense = ctx?.totalExpenditure ?? 4400;
  const liveTopProduct = ctx?.topProductName ?? "Rice";
  const liveTopProfit = ctx?.topProductProfit ?? 640;
  const liveLabour = ctx?.labourSpend ?? 800;
  const liveFarming = ctx?.farmingSpend ?? 1400;
  const totalUdhaar = liveReminders.reduce((sum, r) => sum + r.amount, 0);

  const buildResponse = (
    replies: Record<Language, string>,
    fallbacks: Record<Language, string>,
    forceBridge?: { lang: Language; text: string; spokenText: string }
  ): VoiceCommandResult => {
    const bridgeReply =
      forceBridge ||
      (manualCustomerLang && manualCustomerLang !== shopkeeperLang
        ? {
            lang: manualCustomerLang,
            text: replies[manualCustomerLang],
            spokenText: fallbacks[manualCustomerLang],
          }
        : undefined);

    return {
      json,
      shopkeeperReply: replies[shopkeeperLang],
      allReplies: replies,
      spokenFallback: fallbacks,
      customerBridgeReply: bridgeReply,
    };
  };

  // 1. CROSS-LANGUAGE CUSTOMER BRIDGE
  const isCrossLanguageCustomer =
    autoDetectedLang !== shopkeeperLang || normalized.includes("customer_wants");

  if (
    isCrossLanguageCustomer &&
    (normalized.includes("customer_wants") ||
      normalized.includes("price") ||
      normalized.includes("howmuch") ||
      normalized.includes("stock_query")) &&
    !normalized.includes("bought") &&
    !normalized.includes("sold") &&
    !normalized.includes("loss_query")
  ) {
    const qtyMatch = normalized.match(/(\d+)\s*kg/i);
    const qty = qtyMatch ? Number(qtyMatch[1]) : 1;
    const totalBill = qty * sellingRate;

    actions.push("bridge_translate");

    const shopAlertMap: Record<Language, string> = {
      te: `కస్టమర్ (${LANGUAGE_LABELS[customerLang].name}) ${qty} కిలోల ${itemLabelShop} అడుగుతున్నారు. అమ్మకపు ధర కిలో ₹${sellingRate} చొప్పున మొత్తం బిల్లు ₹${totalBill}.`,
      hi: `ग्राहक (${LANGUAGE_LABELS[customerLang].name}) ${qty} किलो ${itemLabelShop} मांग रहे हैं। बिक्री दर ₹${sellingRate}/किलो के हिसाब से कुल बिल ₹${totalBill} है।`,
      ta: `வாடிக்கையாளர் (${LANGUAGE_LABELS[customerLang].name}) ${qty} கிலோ ${itemLabelShop} கேட்கிறார். கிலோ ₹${sellingRate} வீதம் மொத்த பில் ₹${totalBill}.`,
    };

    const shopFallbackMap: Record<Language, string> = {
      te: `Customer ${qty} kilo ${item} aduguthunnaru. Kilo ${sellingRate} rupayala choppuna motham bill ${totalBill} rupayalu.`,
      hi: `Grahak ${qty} kilo ${item} maang rahe hain. Bikri dar ${sellingRate} rupaye prati kilo ke hisaab se kul bill ${totalBill} rupaye hai.`,
      ta: `Vaadikkaiyaalar ${qty} kilo ${item} ketkiraar. Kilo ${sellingRate} roobaai veetham motha bill ${totalBill} roobaai.`,
    };

    const customerReplyMap: Record<Language, string> = {
      te: `${qty} కిలోల ${itemLabelCust} సిద్ధంగా ఉంది. కిలో ₹${sellingRate} చొప్పున మొత్తం ₹${totalBill} అవుతుంది.`,
      hi: `जी हाँ, ${qty} किलो ${itemLabelCust} उपलब्ध है। ₹${sellingRate} प्रति किलो के हिसाब से कुल ₹${totalBill} होंगे।`,
      ta: `ஆம், ${qty} கிலோ ${itemLabelCust} உள்ளது. கிலோ ₹${sellingRate} வீதம் மொத்தம் ₹${totalBill} ஆகும்.`,
    };

    const customerFallbackMap: Record<Language, string> = {
      te: `${qty} kilo ${item} siddhanga undi. Kilo ${sellingRate} rupayala choppuna motham ${totalBill} rupayalu avuthundi.`,
      hi: `Ji haan, ${qty} kilo ${item} uplabdh hai. ${sellingRate} rupaye prati kilo ke hisaab se kul ${totalBill} rupaye honge.`,
      ta: `Aam, ${qty} kilo ${item} ullathu. Kilo ${sellingRate} roobaai veetham motham ${totalBill} roobaai aagum.`,
    };

    return buildResponse(shopAlertMap, shopFallbackMap, {
      lang: customerLang,
      text: customerReplyMap[customerLang],
      spokenText: customerFallbackMap[customerLang],
    });
  }

  // 2. Purchase Detection
  let calculatedUnitCost = activeUnitCost;
  if (normalized.includes("bought")) {
    const purchaseClause = normalized.split(/\b(?:sold|and|remind|udhaar)\b/i)[0] || normalized;
    const qtyMatch = purchaseClause.match(/(\d+)\s*kg/i);
    const allNums = extractAllNumbers(purchaseClause);

    if (qtyMatch || allNums.length > 0) {
      const qty = qtyMatch ? Number(qtyMatch[1]) : 50;
      const cost = allNums.find((n) => n !== qty && n >= 10) ?? qty * activeUnitCost;
      calculatedUnitCost = qty > 0 ? Math.round((cost / qty) * 100) / 100 : activeUnitCost;
      actions.push("log_purchase");
      json.purchase = { item, quantityKg: qty, amount: cost, unitCost: calculatedUnitCost };
    }
  }

  // 3. Sale Detection
  if (normalized.includes("sold")) {
    const soldIdx = normalized.indexOf("sold");
    const afterSold = normalized.slice(soldIdx);
    const saleClause = afterSold.split(/\b(?:and|remind|udhaar|collect)\b/i)[0] || afterSold;
    const qtyMatch = saleClause.match(/(\d+)\s*kg/i);
    const allNums = extractAllNumbers(saleClause);

    if (qtyMatch || allNums.length > 0) {
      const qty = qtyMatch ? Number(qtyMatch[1]) : 10;
      const revenue =
        allNums.find((n) => n !== qty && n >= 10) ?? Math.round(qty * (calculatedUnitCost + 8));
      const cogs = qty * calculatedUnitCost;
      const profit = Math.round(revenue - cogs);
      actions.push("log_sale");
      json.sale = { item, quantityKg: qty, amount: revenue, profit };
    }
  }

  // 4. Udhaar / Credit Reminder or Inquiry
  const reminderNumberMatch = normalized.match(
    /(?:collect|udhaar|remind.*?)\s+(\d[\d,]*)\s*(?:rupees)?\s*(?:from\s+)?([a-z\u0C00-\u0C7F\u0900-\u097F\u0B80-\u0BFF]+)?/i
  );
  if (reminderNumberMatch) {
    const remAmount = Number(reminderNumberMatch[1].replace(/,/g, ""));
    const rawName = reminderNumberMatch[2] || "";
    const person =
      rawName && !["tomorrow", "today", "rupees", "udhaar", "howmuch"].includes(rawName.toLowerCase())
        ? rawName.charAt(0).toUpperCase() + rawName.slice(1)
        : "Rahul";
    actions.push("set_reminder");
    json.reminder = {
      person,
      amount: remAmount,
      dueWhen: normalized.includes("tomorrow") ? "Tomorrow" : "Soon",
    };
  } else if (
    normalized.includes("udhaar") ||
    normalized.includes("rahul") ||
    normalized.includes("akash") ||
    normalized.includes("customer")
  ) {
    actions.push("query_analytics");
    json.analyticsQuery = "udhaar_list";
    const listTe = liveReminders.map((r) => `${r.person} నుండి ₹${r.amount} (${r.dueWhen})`).join(", ");
    const listHi = liveReminders.map((r) => `${r.person} से ₹${r.amount} (${r.dueWhen})`).join(", ");
    const listTa = liveReminders.map((r) => `${r.person} இடம் ₹${r.amount} (${r.dueWhen})`).join(", ");
    const listEn = liveReminders.map((r) => `${r.person} ${r.amount} rupees ${r.dueWhen}`).join(", ");

    return buildResponse(
      {
        te: `మీకు రావాల్సిన బాకీ వివరాలు: ${listTe} — మొత్తం ₹${totalUdhaar} బాకీ ఉంది.`,
        hi: `आपका कुल बकाया ₹${totalUdhaar} है: ${listHi} लेने हैं।`,
        ta: `உங்களுக்கு வரவேண்டிய மொத்த பாக்கி ₹${totalUdhaar}: ${listTa} வரவேண்டியுள்ளது.`,
      },
      {
        te: `Mee pending udhaar vivaraalu: ${listEn}. Motham ${totalUdhaar} rupayalu baaki undi.`,
        hi: `Aapka kul bakaya ${totalUdhaar} rupaye hai: ${listEn} lene hain.`,
        ta: `Ungalukku varavendiya motha paakki ${totalUdhaar} roobaai: ${listEn}.`,
      }
    );
  }

  // 5. Log Purchase / Sale / Reminder Confirmation Reply
  if (json.purchase || json.sale || json.reminder) {
    if (json.purchase && !json.sale && !json.reminder) {
      return buildResponse(
        {
          te: `${json.purchase.quantityKg} కిలోల ${itemLabelShop} ₹${json.purchase.amount} ఖర్చుతో (కిలో ₹${json.purchase.unitCost}) ఖాతాలో నమోదు చేయబడింది.`,
          hi: `${json.purchase.quantityKg} किलो ${itemLabelShop} ₹${json.purchase.amount} के खर्च (₹${json.purchase.unitCost}/किलो) के साथ दर्ज कर लिया गया है।`,
          ta: `${json.purchase.quantityKg} கிலோ ${itemLabelShop} ₹${json.purchase.amount} செலவில் (கிலோ ₹${json.purchase.unitCost}) கணக்கில் சேர்க்கப்பட்டுள்ளது.`,
        },
        {
          te: `${json.purchase.quantityKg} kilo ${item}, ${json.purchase.amount} rupayala kharchutho khaathalo namodu cheyabadindi.`,
          hi: `${json.purchase.quantityKg} kilo ${item}, ${json.purchase.amount} rupaye ke kharch ke saath darj kar liya gaya hai.`,
          ta: `${json.purchase.quantityKg} kilo ${item}, ${json.purchase.amount} roobaai selavil kanakkil serkkappattullathu.`,
        }
      );
    }

    if (json.sale && !json.purchase && !json.reminder) {
      const isLossSale = json.sale.profit < 0;
      const absVal = Math.abs(json.sale.profit);
      return buildResponse(
        {
          te: isLossSale
            ? `${json.sale.quantityKg} కిలోల ${itemLabelShop} ₹${json.sale.amount} కు అమ్మకం నమోదైంది. ఈ అమ్మకంపై ₹${absVal} నష్టం వచ్చింది.`
            : `${json.sale.quantityKg} కిలోల ${itemLabelShop} ₹${json.sale.amount} కు అమ్మకం నమోదైంది. ఈ అమ్మకంపై మీకు ₹${absVal} లాభం వచ్చింది.`,
          hi: isLossSale
            ? `${json.sale.quantityKg} किलो ${itemLabelShop} ₹${json.sale.amount} में बिक्री दर्ज हुई। इस पर ₹${absVal} का नुकसान हुआ है।`
            : `${json.sale.quantityKg} किलो ${itemLabelShop} ₹${json.sale.amount} में बिक्री दर्ज हो गई है। इस पर आपको ₹${absVal} का लाभ हुआ है।`,
          ta: isLossSale
            ? `${json.sale.quantityKg} கிலோ ${itemLabelShop} ₹${json.sale.amount} க்கு விற்பனை பதிவானது. இதில் ₹${absVal} நஷ்டம் ஏற்பட்டுள்ளது.`
            : `${json.sale.quantityKg} கிலோ ${itemLabelShop} ₹${json.sale.amount} க்கு விற்பனை பதிவானது. இதில் உங்களுக்கு ₹${absVal} லாபம் கிடைத்துள்ளது.`,
        },
        {
          te: `${json.sale.quantityKg} kilo ${item}, ${json.sale.amount} rupayalaku ammakam namodaindi. Meeku ${absVal} rupayalu ${
            isLossSale ? "nashtam" : "laabham"
          } vachindi.`,
          hi: `${json.sale.quantityKg} kilo ${item}, ${json.sale.amount} rupaye mein bikri darj ho gayi hai. Is par aapko ${absVal} rupaye ka ${
            isLossSale ? "nuksan" : "laabh"
          } hua hai.`,
          ta: `${json.sale.quantityKg} kilo ${item}, ${json.sale.amount} roobaaikku virpanai pathivaanathu. Ungalukku ${absVal} roobaai ${
            isLossSale ? "nashtam" : "laabam"
          }.`,
        }
      );
    }

    const profitVal = json.sale?.profit ?? 80;
    const remPerson = json.reminder?.person ?? "Rahul";
    const remAmt = json.reminder?.amount ?? 300;

    return buildResponse(
      {
        te: `మీకు ₹${profitVal} లాభం వచ్చింది. అలాగే రేపు ${remPerson} నుండి ₹${remAmt} వసూలు చేయాలని రిమైండర్ జోడించబడింది.`,
        hi: `इस बिक्री पर आपको ₹${profitVal} का लाभ हुआ है। साथ ही कल ${remPerson} से ₹${remAmt} लेने का रिमाइंडर जोड़ दिया गया है।`,
        ta: `உங்களுக்கு ₹${profitVal} லாபம் கிடைத்துள்ளது. மேலும் நாளை ${remPerson} இடமிருந்து ₹${remAmt} வசூலிக்க நினைவூட்டல் சேர்க்கப்பட்டுள்ளது.`,
      },
      {
        te: `Meeku ${profitVal} rupayalu laabham vachindi. Repu ${remPerson} nundi ${remAmt} rupayalu vasoolu cheyalani reminder jodinchaam.`,
        hi: `Is bikri par aapko ${profitVal} rupaye ka laabh hua hai. Saath hi kal ${remPerson} se ${remAmt} rupaye lene ka reminder jod diya gaya hai.`,
        ta: `Ungalukku ${profitVal} roobaai laabam kidaithullathu. Naalai ${remPerson} idamirunthu ${remAmt} roobaai vasoolikka ninaivoottal serkkappattullathu.`,
      }
    );
  }

  // 6A. LOSS / DEFICIT QUERY
  if (normalized.includes("loss_query")) {
    actions.push("query_analytics");
    json.analyticsQuery = isTodayOnly ? "today_loss" : "total_loss";

    if (currentTab === "farming") {
      return buildResponse(
        {
          te: `వ్యవసాయ విభాగంలో ఎలాంటి నష్టం లేదు. పైగా గత సీజన్‌తో పోలిస్తే ఈ సీజన్‌లో ఎరువులపై ₹400 ఆదా అయింది (మొత్తం ఖర్చు ₹${liveFarming}).`,
          hi: `खेती में कोई नुकसान नहीं हुआ है। बल्कि पिछले सीज़न की तुलना में इस सीज़न में खाद पर ₹400 की बचत हुई है (कुल खर्च ₹${liveFarming})।`,
          ta: `விவசாயப் பிரிவில் எந்த நஷ்டமும் இல்லை. மாறாக கடந்த பருவத்தை விட உரச் செலவில் ₹400 சேமிக்கப்பட்டுள்ளது (மொத்த செலவு ₹${liveFarming}).`,
        },
        {
          te: `Vyavasaya vibhaagamlo elaanti nashtam ledu. Ee season lo eruvulapai 400 rupayalu aadaa ayindi.`,
          hi: `Kheti mein koi nuksan nahi hua hai. Is season mein khad par 400 rupaye ki bachat hui hai.`,
          ta: `Vivasaaya pirivil entha nashtamum illai. Ura selavil 400 roobaai semikkappattullathu.`,
        }
      );
    }

    if (currentTab === "labour") {
      return buildResponse(
        {
          te: `కూలీ విభాగంలో అదనపు నష్టం ఏమీ లేదు. ఇప్పటివరకు వేతనాల కోసం ₹${liveLabour} చెల్లించబడింది.`,
          hi: `मज़दूरी में कोई अतिरिक्त नुकसान नहीं है। अब तक मज़दूरी के रूप में ₹${liveLabour} का भुगतान किया गया है।`,
          ta: `வேலையாட்கள் பிரிவில் கூடுதல் நஷ்டம் இல்லை. இதுவரை கூலியாக ₹${liveLabour} வழங்கப்பட்டுள்ளது.`,
        },
        {
          te: `Coolie vibhaagamlo adanapu nashtam ledu. Ippativaraku ${liveLabour} rupayalu chellinchabadindi.`,
          hi: `Mazdoori mein koi nuksan nahi hai. Ab tak ${liveLabour} rupaye ka bhugtan kiya gaya hai.`,
          ta: `Velaiyaatkal pirivil nashtam illai. Ithuvarai ${liveLabour} roobaai vazhangappattullathu.`,
        }
      );
    }

    if (shopLoss > 0) {
      return buildResponse(
        {
          te: isTodayOnly
            ? `ఈరోజు దుకాణంలో ₹${shopLoss} నష్టం నమోదైంది (ఈరోజు అమ్మకాలు ₹${shopSales}).`
            : `దుకాణంలో మొత్తం ₹${shopLoss} నష్టం నమోదైంది.`,
          hi: isTodayOnly
            ? `आज दुकान में ₹${shopLoss} का नुकसान दर्ज हुआ है (आज की बिक्री ₹${shopSales})।`
            : `दुकान में कुल ₹${shopLoss} का नुकसान दर्ज हुआ है।`,
          ta: isTodayOnly
            ? `இன்று கடையில் ₹${shopLoss} நஷ்டம் பதிவாகியுள்ளது (இன்றைய விற்பனை ₹${shopSales}).`
            : `கடையில் மொத்தம் ₹${shopLoss} நஷ்டம் பதிவாகியுள்ளது.`,
        },
        {
          te: `Dukaanamlo ${shopLoss} rupayalu nashtam namodaindi.`,
          hi: `Dukaan mein ${shopLoss} rupaye ka nuksan darj hua hai.`,
          ta: `Kadaiyil ${shopLoss} roobaai nashtam pathivaagiyullathu.`,
        }
      );
    }

    const displayProfit = isTodayOnly ? shopProfit : liveProfit;
    return buildResponse(
      {
        te: isTodayOnly
          ? `ఈరోజు మీ దుకాణంలో ఎలాంటి నష్టం (₹0 Loss) లేదు! ${
              displayProfit > 0
                ? `ఈరోజు అమ్మకాలపై మీకు ₹${displayProfit} నికర లాభం వచ్చింది.`
                : `ఈరోజు కొత్త అమ్మకాలు ఇంకా నమోదు కాలేదు (మొత్తం నికర లాభం ₹${liveProfit}).`
            }`
          : `మీ దుకాణంలో ఎలాంటి నష్టం (₹0 Loss) లేదు! మొత్తం అమ్మకాలు ₹${liveSales} పై మీకు +₹${liveProfit} నికర లాభం వచ్చింది.`,
        hi: isTodayOnly
          ? `आज आपकी दुकान में कोई नुकसान (₹0 Loss) नहीं हुआ है! ${
              displayProfit > 0
                ? `आज की बिक्री पर आपको ₹${displayProfit} का शुद्ध लाभ हुआ है।`
                : `आज कोई नई बिक्री दर्ज नहीं हुई है (कुल शुद्ध लाभ ₹${liveProfit})।`
            }`
          : `आपकी दुकान में कोई नुकसान (₹0 Loss) नहीं है! कुल बिक्री ₹${liveSales} पर आपको +₹${liveProfit} का शुद्ध लाभ हुआ है।`,
        ta: isTodayOnly
          ? `இன்று உங்கள் கடையில் எந்த நஷ்டமும் (₹0 Loss) இல்லை! ${
              displayProfit > 0
                ? `இன்றைய விற்பனையில் உங்களுக்கு ₹${displayProfit} நிகர லாபம் கிடைத்துள்ளது.`
                : `இன்று புதிய விற்பனை எதுவும் பதிவாகவில்லை (மொத்த நிகர லாபம் ₹${liveProfit}).`
            }`
          : `உங்கள் கடையில் எந்த நஷ்டமும் (₹0 Loss) இல்லை! மொத்த விற்பனை ₹${liveSales} மூலம் +₹${liveProfit} நிகர லாபம் கிடைத்துள்ளது.`,
      },
      {
        te: isTodayOnly
          ? `Eeroju mee dukaanamlo elaanti nashtam ledu, zero loss! ${
              displayProfit > 0
                ? `Eeroju meeku ${displayProfit} rupayalu nikara laabham vachindi.`
                : `Motham nikara laabham ${liveProfit} rupayalu undi.`
            }`
          : `Mee dukaanamlo elaanti nashtam ledu, zero loss! Motham ammakalu ${liveSales} rupayala pai ${liveProfit} rupayalu nikara laabham vachindi.`,
        hi: isTodayOnly
          ? `Aaj aapki dukaan mein koi nuksan nahi hua hai, zero loss! ${
              displayProfit > 0
                ? `Aaj aapko ${displayProfit} rupaye ka shuddh laabh hua hai.`
                : `Kul shuddh laabh ${liveProfit} rupaye hai.`
            }`
          : `Aapki dukaan mein koi nuksan nahi hai, zero loss! Kul bikri ${liveSales} rupaye par aapko ${liveProfit} rupaye ka shuddh laabh hua hai.`,
        ta: isTodayOnly
          ? `Indru ungal kadaiyil entha nashtamum illai, zero loss! Motha nigara laabam ${liveProfit} roobaai.`
          : `Ungal kadaiyil entha nashtamum illai, zero loss! Motha nigara laabam ${liveProfit} roobaai.`,
      }
    );
  }

  // 6B. Stock / Inventory Query
  if (normalized.includes("stock_query")) {
    const boughtQty = liveTxs
      .filter((t) => t.type === "purchase" && t.item.toLowerCase().includes(detectedItemRaw))
      .reduce((s, t) => s + t.quantityKg, 0);
    const soldQty = liveTxs
      .filter((t) => t.type === "sale" && t.item.toLowerCase().includes(detectedItemRaw))
      .reduce((s, t) => s + t.quantityKg, 0);
    const remainingKg = Math.max(0, boughtQty - soldQty);

    actions.push("query_analytics");
    json.analyticsQuery = "stock";
    return buildResponse(
      {
        te: `మీ దుకాణంలో ${itemLabelShop} మొత్తం కొనుగోలు ${boughtQty} కిలోలు, అమ్మకం ${soldQty} కిలోలు. ప్రస్తుతం ${remainingKg} కిలోల నిల్వ (Stock) ఉంది.`,
        hi: `आपकी दुकान में ${itemLabelShop} की कुल खरीद ${boughtQty} किलो और बिक्री ${soldQty} किलो है। अभी ${remainingKg} किलो स्टॉक बचा है।`,
        ta: `உங்கள் கடையில் ${itemLabelShop} மொத்த கொள்முதல் ${boughtQty} கிலோ, விற்பனை ${soldQty} கிலோ. தற்போது ${remainingKg} கிலோ இருப்பு உள்ளது.`,
      },
      {
        te: `Mee dukaanamlo ${item} motham konugolu ${boughtQty} kilolu, ammakam ${soldQty} kilolu. Prasthutham ${remainingKg} kilola stock undi.`,
        hi: `Aapki dukaan mein ${item} ki kul kharid ${boughtQty} kilo aur bikri ${soldQty} kilo hai. Abhi ${remainingKg} kilo stock bacha hai.`,
        ta: `Ungal kadaiyil ${item} motham ${boughtQty} kilo vaangi ${soldQty} kilo virkappattullathu. Ippothu ${remainingKg} kilo iruppu ullathu.`,
      }
    );
  }

  // 6C. Labour Query
  if (normalized.includes("labour") || (currentTab === "labour" && normalized.includes("howmuch"))) {
    actions.push("query_analytics");
    json.analyticsQuery = "labour";
    return buildResponse(
      {
        te: `కూలీ విభాగంలో ఇప్పటివరకు మొత్తం ₹${liveLabour} వేతనాలు చెల్లించబడ్డాయి (రోజువారీ వేతనం ₹400).`,
        hi: `मज़दूरी अनुभाग में अब तक कुल ₹${liveLabour} का भुगतान किया गया है (दैनिक मज़दूरी ₹400)।`,
        ta: `வேலையாட்கள் பிரிவில் இதுவரை மொத்தம் ₹${liveLabour} கூலி வழங்கப்பட்டுள்ளது (தினக்கூலி ₹400).`,
      },
      {
        te: `Coolie vibhaagamlo ippativaraku motham ${liveLabour} rupayalu vethanaalu chellinchabaddaayi.`,
        hi: `Mazdoori anubhag mein ab tak kul ${liveLabour} rupaye ka bhugtan kiya gaya hai.`,
        ta: `Velaiyaatkal pirivil ithuvarai motham ${liveLabour} roobaai kooli vazhangappattullathu.`,
      }
    );
  }

  // 6D. Fertilizer / Season / Farm Tab Query
  if (
    normalized.includes("fertilizer") ||
    normalized.includes("season") ||
    (currentTab === "farming" && (normalized.includes("howmuch") || normalized.includes("expense")))
  ) {
    actions.push("query_analytics");
    json.analyticsQuery = "fertilizer";
    return buildResponse(
      {
        te: `వ్యవసాయ విభాగంలో ఈ సీజన్ ఎరువుల ఖర్చు ₹${liveFarming} — గత సీజన్‌తో పోలిస్తే మీరు ₹400 తక్కువ ఖర్చు చేశారు.`,
        hi: `खेती अनुभाग में इस सीज़न का खाद खर्च ₹${liveFarming} है — पिछले सीज़न की तुलना में आपने ₹400 कम खर्च किए हैं।`,
        ta: `விவசாயப் பிரிவில் இந்த பருவ உரச் செலவு ₹${liveFarming} — கடந்த பருவத்தை விட ₹400 குறைவாக செலவிட்டுள்ளீர்கள்.`,
      },
      {
        te: `Vyavasaya vibhaagamlo ee season eruvula kharchu ${liveFarming} rupayalu. Gatha season kante 400 rupayalu thakkuva kharchu chesaaru.`,
        hi: `Kheti anubhag mein is season ka khad kharch ${liveFarming} rupaye hai. Pichhle season se 400 rupaye kam kharch hue hain.`,
        ta: `Vivasaaya pirivil intha paruva ura selavu ${liveFarming} roobaai. Kadantha paruvathai vida 400 roobaai kuraivu.`,
      }
    );
  }

  // 6E. Profit / Best Item Query (Handles "heroes prophets entha" / "eeroju profits entha" / "laabham entha")
  if (
    normalized.includes("profit") ||
    normalized.includes("best") ||
    normalized.includes("top") ||
    normalized.includes("last week")
  ) {
    actions.push("query_analytics");
    json.analyticsQuery = "profit";
    const targetProfit = isTodayOnly ? shopProfit : liveProfit;
    return buildResponse(
      {
        te: isTodayOnly
          ? targetProfit > 0
            ? `ఈరోజు దుకాణంలో ₹${targetProfit} లాభం వచ్చింది. మొత్తం నికర లాభం ₹${liveProfit} (అత్యధిక లాభం ${liveTopProduct}: ₹${liveTopProfit}).`
            : `ఈరోజు కొత్త అమ్మకాలు ఇంకా నమోదు కాలేదు (ఈరోజు లాభం ₹0). దుకాణం మొత్తం నికర లాభం ₹${liveProfit} — అత్యధిక లాభం ${liveTopProduct} పై ₹${liveTopProfit} వచ్చింది.`
          : `మీకు అత్యధికంగా ${liveTopProduct} నుండి ₹${liveTopProfit} లాభం వచ్చింది. దుకాణం మొత్తం నికర లాభం ₹${liveProfit} గా ఉంది.`,
        hi: isTodayOnly
          ? targetProfit > 0
            ? `आज दुकान में ₹${targetProfit} का लाभ हुआ है। कुल शुद्ध लाभ ₹${liveProfit} है (सबसे अधिक मुनाफा ${liveTopProduct}: ₹${liveTopProfit})।`
            : `आज कोई नई बिक्री दर्ज नहीं हुई है (आज का लाभ ₹0)। दुकान का कुल शुद्ध लाभ ₹${liveProfit} है — सबसे अधिक मुनाफा ${liveTopProduct} पर ₹${liveTopProfit} हुआ है।`
          : `आपको सबसे ज्यादा ${liveTopProduct} से ₹${liveTopProfit} का मुनाफा हुआ है। दुकान का कुल शुद्ध लाभ ₹${liveProfit} है।`,
        ta: isTodayOnly
          ? targetProfit > 0
            ? `இன்று கடையில் ₹${targetProfit} லாபம் கிடைத்துள்ளது. மொத்த நிகர லாபம் ₹${liveProfit}.`
            : `இன்று புதிய விற்பனை எதுவும் பதிவாகவில்லை (இன்றைய லாபம் ₹0). கடையின் மொத்த நிகர லாபம் ₹${liveProfit} ஆகும்.`
          : `உங்களுக்கு அதிகபட்சமாக ${liveTopProduct} மூலம் ₹${liveTopProfit} லாபம் கிடைத்துள்ளது. கடையின் மொத்த நிகர லாபம் ₹${liveProfit}.`,
      },
      {
        te: isTodayOnly
          ? targetProfit > 0
            ? `Eeroju dukaanamlo ${targetProfit} rupayalu laabham vachindi. Motham nikara laabham ${liveProfit} rupayalu.`
            : `Eeroju kotha ammakalu inka namodu kaaledu. Dukaanam motham nikara laabham ${liveProfit} rupayalu, athyadhika laabham ${liveTopProduct} pai ${liveTopProfit} rupayalu vachindi.`
          : `Meeku athyadhikanga ${liveTopProduct} nundi ${liveTopProfit} rupayalu laabham vachindi. Dukaanam motham nikara laabham ${liveProfit} rupayalu.`,
        hi: isTodayOnly
          ? targetProfit > 0
            ? `Aaj dukaan mein ${targetProfit} rupaye ka laabh hua hai. Kul shuddh laabh ${liveProfit} rupaye hai.`
            : `Aaj koi nayi bikri darj nahi hui hai. Dukaan ka kul shuddh laabh ${liveProfit} rupaye hai, aur sabse zyada munafa ${liveTopProduct} par ${liveTopProfit} rupaye hua hai.`
          : `Aapko sabse zyada ${liveTopProduct} se ${liveTopProfit} rupaye ka munafa hua hai. Dukaan ka kul shuddh laabh ${liveProfit} rupaye hai.`,
        ta: `Kadaiyin motha nigara laabam ${liveProfit} roobaai. Athiga laabam ${liveTopProduct} moolam ${liveTopProfit} roobaai kidaithullathu.`,
      }
    );
  }

  // 6F. Total Sales Query
  if (normalized.includes("sales")) {
    actions.push("query_analytics");
    json.analyticsQuery = "sales";
    const targetSales = isTodayOnly ? shopSales : liveSales;
    return buildResponse(
      {
        te: isTodayOnly
          ? `ఈరోజు దుకాణంలో ₹${targetSales} అమ్మకాలు నమోదయ్యాయి (మొత్తం అమ్మకాలు ₹${liveSales}).`
          : `మీ దుకాణంలో ఇప్పటివరకు మొత్తం అమ్మకాలు ₹${liveSales} నమోదయ్యాయి (నికర లాభం ₹${liveProfit}).`,
        hi: isTodayOnly
          ? `आज दुकान में ₹${targetSales} की बिक्री दर्ज हुई है (कुल बिक्री ₹${liveSales})।`
          : `आपकी दुकान में अब तक कुल बिक्री ₹${liveSales} दर्ज हुई है (शुद्ध लाभ ₹${liveProfit})।`,
        ta: isTodayOnly
          ? `இன்று கடையில் ₹${targetSales} விற்பனை பதிவாகியுள்ளது (மொத்த விற்பனை ₹${liveSales}).`
          : `உங்கள் கடையில் இதுவரை மொத்த விற்பனை ₹${liveSales} பதிவாகியுள்ளது (நிகர லாபம் ₹${liveProfit}).`,
      },
      {
        te: `Mee dukaanamlo ippativaraku motham ammakalu ${liveSales} rupayalu namodayyaayi. Nikara laabham ${liveProfit} rupayalu.`,
        hi: `Aapki dukaan mein ab tak kul bikri ${liveSales} rupaye darj hui hai. Shuddh laabh ${liveProfit} rupaye hai.`,
        ta: `Ungal kadaiyil ithuvarai motha virpanai ${liveSales} roobaai pathivaagiyullathu.`,
      }
    );
  }

  // 6G. Price / Rate Query
  if (normalized.includes("price")) {
    actions.push("query_analytics");
    json.analyticsQuery = "price";
    return buildResponse(
      {
        te: `${itemLabelShop} కొనుగోలు ధర కిలో ₹${activeUnitCost} మరియు కస్టమర్ అమ్మకపు ధర కిలో ₹${sellingRate}.`,
        hi: `${itemLabelShop} का खरीद भाव ₹${activeUnitCost}/किलो और ग्राहक बिक्री दर ₹${sellingRate}/किलो है।`,
        ta: `${itemLabelShop} கொள்முதல் விலை கிலோ ₹${activeUnitCost} மற்றும் விற்பனை விலை கிலோ ₹${sellingRate}.`,
      },
      {
        te: `${item} konugolu dhara kilo ${activeUnitCost} rupayalu, mariyu ammakapu dhara kilo ${sellingRate} rupayalu.`,
        hi: `${item} ka kharid bhav ${activeUnitCost} rupaye prati kilo aur bikri dar ${sellingRate} rupaye prati kilo hai.`,
        ta: `${item} kolmuthal vilai kilo ${activeUnitCost} roobaai, virpanai vilai kilo ${sellingRate} roobaai.`,
      }
    );
  }

  // 6H. Educational Video Query
  if (
    normalized.includes("curl") ||
    normalized.includes("twisted") ||
    normalized.includes("store") ||
    normalized.includes("spoil") ||
    normalized.includes("vegetables") ||
    normalized.includes("tomato") ||
    normalized.includes("video") ||
    normalized.includes("why") ||
    currentTab === "education"
  ) {
    actions.push("search_video");
    json.videoQuery = normalized;
    return buildResponse(
      {
        te: "మీ ప్రశ్నకు సంబంధించిన వ్యవసాయ & నిల్వ వీడియో మరియు రెండు లైన్ల సారాంశం స్క్రీన్‌పై చూపబడింది.",
        hi: "आपके सवाल से जुड़ा कृषि और भंडारण वीडियो तथा दो लाइन का सारांश स्क्रीन पर दिखाया गया है।",
        ta: "உங்கள் கேள்விக்கான விவசாயம் மற்றும் சேமிப்பு வீடியோ மற்றும் இரண்டு வரி சுருக்கம் திரையில் காட்டப்பட்டுள்ளது.",
      },
      {
        te: "Mee prashnaku sambandhinchina vyavasaya video mariyu rendu lainla saaraamsham screen pai choopabadindi.",
        hi: "Aapke sawaal se juda krishi video aur do line ka saaraansh screen par dikhaya gaya hai.",
        ta: "Ungal kelvikkaana vivasaaya video matrum irandu vari surukkam thiraiyil kaattappattullathu.",
      }
    );
  }

  // 6I. Net Balance Query
  if (normalized.includes("balance_query")) {
    actions.push("query_analytics");
    json.analyticsQuery = "balance";
    return buildResponse(
      {
        te:
          currentTab === "retail"
            ? `దుకాణం అమ్మకాలు ₹${liveSales}, కొనుగోలు ఖర్చు ₹${shopPurchases}, నికర లాభం ₹${liveProfit}, మరియు కస్టమర్ల బాకీ ₹${totalUdhaar}.`
            : `మొత్తం అమ్మకాలు ₹${liveSales}, మొత్తం ఖర్చులు ₹${liveExpense}, నికర లాభం ₹${liveProfit}, మరియు కస్టమర్ల బాకీ ₹${totalUdhaar}.`,
        hi:
          currentTab === "retail"
            ? `दुकान की बिक्री ₹${liveSales}, खरीद खर्च ₹${shopPurchases}, शुद्ध लाभ ₹${liveProfit}, और कुल बकाया ₹${totalUdhaar} है।`
            : `कुल बिक्री ₹${liveSales}, कुल खर्च ₹${liveExpense}, शुद्ध लाभ ₹${liveProfit}, और कुल बकाया ₹${totalUdhaar} है।`,
        ta:
          currentTab === "retail"
            ? `கடை விற்பனை ₹${liveSales}, கொள்முதல் செலவு ₹${shopPurchases}, நிகர லாபம் ₹${liveProfit}, மற்றும் வரவேண்டிய பாக்கி ₹${totalUdhaar}.`
            : `மொத்த விற்பனை ₹${liveSales}, மொத்த செலவு ₹${liveExpense}, நிகர லாபம் ₹${liveProfit}, மற்றும் வரவேண்டிய பாக்கி ₹${totalUdhaar}.`,
      },
      {
        te: `Motham ammakalu ${liveSales} rupayalu, kharchulu ${liveExpense} rupayalu, nikara laabham ${liveProfit} rupayalu, mariyu baaki ${totalUdhaar} rupayalu.`,
        hi: `Kul bikri ${liveSales} rupaye, kul kharch ${liveExpense} rupaye, shuddh laabh ${liveProfit} rupaye, aur bakaya ${totalUdhaar} rupaye hai.`,
        ta: `Motha virpanai ${liveSales} roobaai, selavu ${liveExpense} roobaai, nigara laabam ${liveProfit} roobaai.`,
      }
    );
  }

  // 6J. Expenditure Query (Strictly Tab-Scoped)
  if (normalized.includes("expense") || normalized.includes("howmuch")) {
    actions.push("query_analytics");
    json.analyticsQuery = "expense";

    if (currentTab === "retail") {
      return buildResponse(
        {
          te: `దుకాణం సరుకు కొనుగోలు ఖర్చు ₹${shopPurchases} (మొత్తం అమ్మకాలు ₹${liveSales}, నికర లాభం ₹${liveProfit}).`,
          hi: `दुकान में सामान खरीदने का खर्च ₹${shopPurchases} है (कुल बिक्री ₹${liveSales}, शुद्ध लाभ ₹${liveProfit})।`,
          ta: `கடையில் சரக்கு வாங்கிய செலவு ₹${shopPurchases} (மொத்த விற்பனை ₹${liveSales}, நிகர லாபம் ₹${liveProfit}).`,
        },
        {
          te: `Dukaanam saruku konugolu kharchu ${shopPurchases} rupayalu. Motham ammakalu ${liveSales} rupayalu, nikara laabham ${liveProfit} rupayalu.`,
          hi: `Dukaan mein saaman kharidne ka kharch ${shopPurchases} rupaye hai. Kul bikri ${liveSales} rupaye, shuddh laabh ${liveProfit} rupaye.`,
          ta: `Kadaiyil sarakku vaangiya selavu ${shopPurchases} roobaai.`,
        }
      );
    }

    return buildResponse(
      {
        te: `మీ మొత్తం ఖర్చులు ₹${liveExpense} (దుకాణం సరుకు ₹${shopPurchases}, ఎరువులు ₹${liveFarming}, కూలీ ₹${liveLabour}).`,
        hi: `आपका कुल खर्च ₹${liveExpense} है (दुकान खरीद ₹${shopPurchases}, खाद ₹${liveFarming}, मज़दूरी ₹${liveLabour})।`,
        ta: `உங்கள் மொத்த செலவு ₹${liveExpense} (கடை சரக்கு ₹${shopPurchases}, உரம் ₹${liveFarming}, கூலி ₹${liveLabour}).`,
      },
      {
        te: `Mee motham kharchulu ${liveExpense} rupayalu: dukaanam saruku ${shopPurchases}, eruvulu ${liveFarming}, mariyu coolie ${liveLabour} rupayalu.`,
        hi: `Aapka kul kharch ${liveExpense} rupaye hai: dukaan kharid ${shopPurchases}, khad ${liveFarming}, aur mazdoori ${liveLabour} rupaye.`,
        ta: `Ungal motha selavu ${liveExpense} roobaai: kadai sarakku ${shopPurchases}, uram ${liveFarming}, kooli ${liveLabour} roobaai.`,
      }
    );
  }

  // 7. Helpful Prompt Guidance
  // 7. Intelligent Domain-Replicated Business Advisor (Never rejects a valid question)
  actions.push("query_analytics");
  json.analyticsQuery = `domain_insight_${currentTab}`;

  if (currentTab === "retail") {
    const riceBought = liveTxs
      .filter((t) => t.type === "purchase" && t.item.toLowerCase().includes("rice"))
      .reduce((s, t) => s + t.quantityKg, 0);
    const riceSold = liveTxs
      .filter((t) => t.type === "sale" && t.item.toLowerCase().includes("rice"))
      .reduce((s, t) => s + t.quantityKg, 0);
    const riceStock = Math.max(0, riceBought - riceSold);

    return buildResponse(
      {
        te: `మీ దుకాణం ఖాతా ప్రకారం: మొత్తం అమ్మకాలు ₹${liveSales}, నికర లాభం +₹${liveProfit} (₹0 నష్టం), బియ్యం నిల్వ ${riceStock} కిలోలు, మరియు కస్టమర్ల నుండి రావాల్సిన బాకీ ₹${totalUdhaar} గా ఉంది.`,
        hi: `आपकी दुकान के खाते के अनुसार: कुल बिक्री ₹${liveSales}, शुद्ध लाभ +₹${liveProfit} (₹0 नुकसान), चावल का स्टॉक ${riceStock} किलो, और ग्राहकों से कुल बकाया ₹${totalUdhaar} है।`,
        ta: `உங்கள் கடை கணக்கின்படி: மொத்த விற்பனை ₹${liveSales}, நிகர லாபம் +₹${liveProfit} (₹0 நஷ்டம்), அரிசி இருப்பு ${riceStock} கிலோ, மற்றும் வரவேண்டிய பாக்கி ₹${totalUdhaar} உள்ளது.`,
      },
      {
        te: `Mee dukaanam khaatha prakaaram: motham ammakalu ${liveSales} rupayalu, nikara laabham ${liveProfit} rupayalu, zero loss, biyyam stock ${riceStock} kilolu, mariyu baaki ${totalUdhaar} rupayalu undi.`,
        hi: `Aapki dukaan ke khaate ke anusaar: kul bikri ${liveSales} rupaye, shuddh laabh ${liveProfit} rupaye, zero loss, chawal stock ${riceStock} kilo, aur bakaya ${totalUdhaar} rupaye hai.`,
        ta: `Ungal kadai kanakkinpadi: motha virpanai ${liveSales} roobaai, nigara laabam ${liveProfit} roobaai, zero loss, arisi iruppu ${riceStock} kilo.`,
      }
    );
  }

  if (currentTab === "labour") {
    const workerDays = Math.max(1, Math.round(liveLabour / 400));
    return buildResponse(
      {
        te: `కూలీ విభాగం వివరాలు: రోజువారీ వేతనం ₹400 చొప్పున ${workerDays} పని దినాలకు మొత్తం ₹${liveLabour} చెల్లించబడింది. ఎలాంటి అదనపు బాకీ లేదు.`,
        hi: `मज़दूरी अनुभाग विवरण: ₹400 प्रतिदिन की दर से ${workerDays} कार्य दिवसों के लिए कुल ₹${liveLabour} का भुगतान किया गया है। कोई बकाया नहीं है।`,
        ta: `வேலையாட்கள் பிரிவு விவரம்: தினக்கூலி ₹400 வீதம் ${workerDays} வேலை நாட்களுக்கு மொத்தம் ₹${liveLabour} வழங்கப்பட்டுள்ளது.`,
      },
      {
        te: `Coolie vibhaagam vivaraalu: rojuvaari vethanam 400 rupayala choppuna ${workerDays} pani dinaalaku motham ${liveLabour} rupayalu chellinchabadindi.`,
        hi: `Mazdoori anubhag vivaran: 400 rupaye prati din ki dar se ${workerDays} dinon ke liye kul ${liveLabour} rupaye ka bhugtan kiya gaya hai.`,
        ta: `Velaiyaatkal pirivu vivaram: thinakkooli 400 roobaai veetham motham ${liveLabour} roobaai vazhangappattullathu.`,
      }
    );
  }

  if (currentTab === "farming") {
    return buildResponse(
      {
        te: `వ్యవసాయ విభాగం వివరాలు: ఈ సీజన్‌లో ఎరువుల ఖర్చు ₹${liveFarming} — గత సీజన్‌తో పోలిస్తే మీరు ₹400 ఆదా చేశారు. ప్రస్తుతం టమోటా & వరి పంటలకు వేప నూనె రక్షణ షెడ్యూల్ సక్రియంగా ఉంది.`,
        hi: `खेती अनुभाग विवरण: इस सीज़न में खाद का खर्च ₹${liveFarming} है — पिछले सीज़न की तुलना में आपने ₹400 की बचत की है। टमाटर और धान की फसल के लिए नीम तेल सुरक्षा सक्रिय है।`,
        ta: `விவசாயப் பிரிவு விவரம்: இந்த பருவ உரச் செலவு ₹${liveFarming} — கடந்த பருவத்தை விட ₹400 சேமித்துள்ளீர்கள். தக்காளி மற்றும் நெல் பயிர் பாதுகாப்பு செயல்பாட்டில் உள்ளது.`,
      },
      {
        te: `Vyavasaya vibhaagam vivaraalu: ee season lo eruvula kharchu ${liveFarming} rupayalu, gatha season kante 400 rupayalu aadaa chesaaru.`,
        hi: `Kheti anubhag vivaran: is season mein khad ka kharch ${liveFarming} rupaye hai, pichhle season se 400 rupaye ki bachat hui hai.`,
        ta: `Vivasaaya pirivu vivaram: intha paruva ura selavu ${liveFarming} roobaai, 400 roobaai semikkappattullathu.`,
      }
    );
  }

  return buildResponse(
    {
      te: `మీ వ్యాపార & వ్యవసాయ పూర్తి నివేదిక: దుకాణం అమ్మకాలు ₹${liveSales}, నికర లాభం +₹${liveProfit} (₹0 నష్టం), ఎరువుల ఖర్చు ₹${liveFarming}, కూలీ చెల్లింపు ₹${liveLabour}, మరియు రావాల్సిన బాకీ ₹${totalUdhaar}.`,
      hi: `आपके व्यापार और खेती की पूरी रिपोर्ट: दुकान बिक्री ₹${liveSales}, शुद्ध लाभ +₹${liveProfit} (₹0 नुकसान), खाद खर्च ₹${liveFarming}, मज़दूरी ₹${liveLabour}, और बकाया ₹${totalUdhaar} है।`,
      ta: `உங்கள் வணிகம் மற்றும் விவசாய முழு அறிக்கை: கடை விற்பனை ₹${liveSales}, நிகர லாபம் +₹${liveProfit} (₹0 நஷ்டம்), உரச் செலவு ₹${liveFarming}, கூலி ₹${liveLabour}, மற்றும் பாக்கி ₹${totalUdhaar}.`,
    },
    {
      te: `Mee vyaapaara mariyu vyavasaya poorthi nivedika: dukaanam ammakalu ${liveSales} rupayalu, nikara laabham ${liveProfit} rupayalu, eruvula kharchu ${liveFarming} rupayalu, coolie ${liveLabour} rupayalu, mariyu baaki ${totalUdhaar} rupayalu.`,
      hi: `Aapke vyapaar aur kheti ki poori report: dukaan bikri ${liveSales} rupaye, shuddh laabh ${liveProfit} rupaye, khad kharch ${liveFarming} rupaye, mazdoori ${liveLabour} rupaye, aur bakaya ${totalUdhaar} rupaye hai.`,
      ta: `Ungal vanigam matrum vivasaaya muzhu arikkai: kadai virpanai ${liveSales} roobaai, nigara laabam ${liveProfit} roobaai, ura selavu ${liveFarming} roobaai, kooli ${liveLabour} roobaai.`,
    }
  );
}