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
  te: "నమస్కారం! మైక్రోఫోన్ నొక్కి మీ కొనుగోలు, అమ్మకం లేదా కస్టమర్ ప్రశ్న చెప్పండి.",
  hi: "नमस्कार! माइक्रोफ़ोन दबाएं और अपनी खरीद, बिक्री या ग्राहक का सवाल बोलें।",
  ta: "வணக்கம்! மைக்ரோஃபோனை அழுத்தி உங்கள் கொள்முதல், விற்பனை அல்லது வாடிக்கையாளர் கேள்வியைச் சொல்லுங்கள்.",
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

// Auto-detect whether speaker/customer used Hindi, Tamil, or Telugu (script or romanized keywords)
export function detectSpokenLanguage(rawInput: string, fallbackLang: Language): Language {
  if (/[\u0900-\u097F]/.test(rawInput)) return "hi";
  if (/[\u0B80-\u0BFF]/.test(rawInput)) return "ta";
  if (/[\u0C00-\u0C7F]/.test(rawInput)) return "te";

  const lower = rawInput.toLowerCase();
  if (/\b(chahiye|kitna|kitne|bhaiya|de\s*do|dedo|chawal|aata|cheeni|becha|kharida|kya|hai|rupaye)\b/.test(lower)) {
    return "hi";
  }
  if (/\b(vendum|evvalavu|anna|kodu|arisi|thakkali|vengayam|vanginen|vitren|irukku|enna)\b/.test(lower)) {
    return "ta";
  }
  if (/\b(kavali|entha|anna|ivvandi|biyyam|konnanu|ammanu|undi|emi)\b/.test(lower)) {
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

  // Specific Question Intents
  text = text.replace(
    /(?:stock|available|left|remaining|inventory|baki\s*stock|నిల్వ\s*ఉంది|स्टॉक|बाकी\s*है|இருப்பு)/gi,
    "stock_query"
  );
  text = text.replace(
    /(?:balance|net|overall|total\s*hisab|ఖాతా\s*బ్యాలెన్స్|हिसाब|கணக்கு)/gi,
    "balance_query"
  );
  text = text.replace(/(?:repu|kal|nalai|టుమారో|రేపు|कल|நாளை)/gi, "tomorrow");
  text = text.replace(/(?:ee roju|eeroju|aaj|indru|టుడే|ఈరోజు|ఈ రోజు|आज|இன்று)/gi, "today");
  text = text.replace(/(?:labham|munafa|laabam|earnings|income|లాభం|ఆదాయం|मुनाफा|लाभ|லாபம்)/gi, "profit");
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

export function parseVoiceCommand(
  rawInput: string,
  unitCostMap: Record<string, number>,
  ctx?: LiveLedgerContext
): {
  json: ParsedIntentJSON;
  shopkeeperReply: string;
  customerBridgeReply?: { lang: Language; text: string };
} {
  const shopkeeperLang = ctx?.shopkeeperLang ?? "te";
  const autoDetectedLang = detectSpokenLanguage(rawInput, shopkeeperLang);
  const customerLang: Language =
    ctx?.customerLang && ctx.customerLang !== "auto"
      ? ctx.customerLang
      : autoDetectedLang !== shopkeeperLang
      ? autoDetectedLang
      : shopkeeperLang === "te"
      ? "hi"
      : "te";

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

  const liveSales = ctx?.totalSales ?? 3300;
  const liveProfit = ctx?.totalNetProfit ?? 940;
  const liveExpense = ctx?.totalExpenditure ?? 4400;
  const liveTopProduct = ctx?.topProductName ?? "Rice";
  const liveTopProfit = ctx?.topProductProfit ?? 640;
  const liveLabour = ctx?.labourSpend ?? 800;
  const liveFarming = ctx?.farmingSpend ?? 1400;
  const liveReminders = ctx?.reminders ?? INITIAL_REMINDERS;
  const liveTxs = ctx?.transactions ?? INITIAL_TRANSACTIONS;
  const totalUdhaar = liveReminders.reduce((sum, r) => sum + r.amount, 0);
  const currentTab = ctx?.activeTab ?? "all";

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
    !normalized.includes("sold")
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

    const customerReplyMap: Record<Language, string> = {
      te: `${qty} కిలోల ${itemLabelCust} సిద్ధంగా ఉంది. కిలో ₹${sellingRate} చొప్పున మొత్తం ₹${totalBill} అవుతుంది.`,
      hi: `जी हाँ, ${qty} किलो ${itemLabelCust} उपलब्ध है। ₹${sellingRate} प्रति किलो के हिसाब से कुल ₹${totalBill} होंगे।`,
      ta: `ஆம், ${qty} கிலோ ${itemLabelCust} உள்ளது. கிலோ ₹${sellingRate} வீதம் மொத்தம் ₹${totalBill} ஆகும்.`,
    };

    return {
      json,
      shopkeeperReply: shopAlertMap[shopkeeperLang],
      customerBridgeReply: {
        lang: customerLang,
        text: customerReplyMap[customerLang],
      },
    };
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

    const replyMap: Record<Language, string> = {
      te: `మీకు రావాల్సిన బాకీ వివరాలు: ${listTe} — మొత్తం ₹${totalUdhaar} బాకీ ఉంది.`,
      hi: `आपका कुल बकाया ₹${totalUdhaar} है: ${listHi} लेने हैं।`,
      ta: `உங்களுக்கு வரவேண்டிய மொத்த பாக்கி ₹${totalUdhaar}: ${listTa} வரவேண்டியுள்ளது.`,
    };
    return { json, shopkeeperReply: replyMap[shopkeeperLang] };
  }

  // 5. Log Purchase / Sale / Reminder Confirmation Reply
  if (json.purchase || json.sale || json.reminder) {
    if (json.purchase && !json.sale && !json.reminder) {
      const replyMap: Record<Language, string> = {
        te: `${json.purchase.quantityKg} కిలోల ${itemLabelShop} ₹${json.purchase.amount} ఖర్చుతో (కిలో ₹${json.purchase.unitCost}) ఖాతాలో నమోదు చేయబడింది.`,
        hi: `${json.purchase.quantityKg} किलो ${itemLabelShop} ₹${json.purchase.amount} के खर्च (₹${json.purchase.unitCost}/किलो) के साथ दर्ज कर लिया गया है।`,
        ta: `${json.purchase.quantityKg} கிலோ ${itemLabelShop} ₹${json.purchase.amount} செலவில் (கிலோ ₹${json.purchase.unitCost}) கணக்கில் சேர்க்கப்பட்டுள்ளது.`,
      };
      return { json, shopkeeperReply: replyMap[shopkeeperLang] };
    }

    if (json.sale && !json.purchase && !json.reminder) {
      const replyMap: Record<Language, string> = {
        te: `${json.sale.quantityKg} కిలోల ${itemLabelShop} ₹${json.sale.amount} కు అమ్మకం నమోదైంది. ఈ అమ్మకంపై మీకు ₹${json.sale.profit} లాభం వచ్చింది.`,
        hi: `${json.sale.quantityKg} किलो ${itemLabelShop} ₹${json.sale.amount} में बिक्री दर्ज हो गई है। इस पर आपको ₹${json.sale.profit} का लाभ हुआ है।`,
        ta: `${json.sale.quantityKg} கிலோ ${itemLabelShop} ₹${json.sale.amount} க்கு விற்பனை பதிவானது. இதில் உங்களுக்கு ₹${json.sale.profit} லாபம் கிடைத்துள்ளது.`,
      };
      return {
        json,
        shopkeeperReply: replyMap[shopkeeperLang],
        customerBridgeReply:
          autoDetectedLang !== shopkeeperLang
            ? {
                lang: customerLang,
                text:
                  customerLang === "hi"
                    ? `${json.sale.quantityKg} किलो ${itemLabelCust} का बिल ₹${json.sale.amount} दर्ज हो गया है। धन्यवाद!`
                    : `${json.sale.quantityKg} கிலோ ${itemLabelCust} பில் ₹${json.sale.amount} பதிவானது. நன்றி!`,
              }
            : undefined,
      };
    }

    const profitVal = json.sale?.profit ?? 80;
    const remPerson = json.reminder?.person ?? "Rahul";
    const remAmt = json.reminder?.amount ?? 300;

    const replyMap: Record<Language, string> = {
      te: `మీకు ₹${profitVal} లాభం వచ్చింది. అలాగే రేపు ${remPerson} నుండి ₹${remAmt} వసూలు చేయాలని రిమైండర్ జోడించబడింది.`,
      hi: `इस बिक्री पर आपको ₹${profitVal} का लाभ हुआ है। साथ ही कल ${remPerson} से ₹${remAmt} लेने का रिमाइंडर जोड़ दिया गया है।`,
      ta: `உங்களுக்கு ₹${profitVal} லாபம் கிடைத்துள்ளது. மேலும் நாளை ${remPerson} இடமிருந்து ₹${remAmt} வசூலிக்க நினைவூட்டல் சேர்க்கப்பட்டுள்ளது.`,
    };
    return { json, shopkeeperReply: replyMap[shopkeeperLang] };
  }

  // 6A. Stock / Inventory Query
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
    const replyMap: Record<Language, string> = {
      te: `మీ దుకాణంలో ${itemLabelShop} మొత్తం కొనుగోలు ${boughtQty} కిలోలు, అమ్మకం ${soldQty} కిలోలు. ప్రస్తుతం ${remainingKg} కిలోల నిల్వ (Stock) ఉంది.`,
      hi: `आपकी दुकान में ${itemLabelShop} की कुल खरीद ${boughtQty} किलो और बिक्री ${soldQty} किलो है। अभी ${remainingKg} किलो स्टॉक बचा है।`,
      ta: `உங்கள் கடையில் ${itemLabelShop} மொத்த கொள்முதல் ${boughtQty} கிலோ, விற்பனை ${soldQty} கிலோ. தற்போது ${remainingKg} கிலோ இருப்பு உள்ளது.`,
    };
    return { json, shopkeeperReply: replyMap[shopkeeperLang] };
  }

  // 6B. Labour Query
  if (normalized.includes("labour")) {
    actions.push("query_analytics");
    json.analyticsQuery = "labour";
    const replyMap: Record<Language, string> = {
      te: `కూలీ వేతనాల కోసం ఇప్పటివరకు మొత్తం ₹${liveLabour} చెల్లించబడింది (రోజువారీ వేతనం ₹400).`,
      hi: `मज़दूरी के लिए अब तक कुल ₹${liveLabour} का भुगतान किया गया है (दैनिक मज़दूरी ₹400)।`,
      ta: `வேலையாட்கள் கூலிக்காக இதுவரை மொத்தம் ₹${liveLabour} வழங்கப்பட்டுள்ளது (தினக்கூலி ₹400).`,
    };
    return { json, shopkeeperReply: replyMap[shopkeeperLang] };
  }

  // 6C. Fertilizer / Season Comparison Query
  if (normalized.includes("fertilizer") || normalized.includes("season")) {
    actions.push("query_analytics");
    json.analyticsQuery = "fertilizer";
    const replyMap: Record<Language, string> = {
      te: `గత సీజన్‌తో పోలిస్తే ఈ సీజన్‌లో మీరు ఎరువులపై ₹400 తక్కువ ఖర్చు చేశారు (ప్రస్తుత వ్యవసాయ ఖర్చు ₹${liveFarming}).`,
      hi: `पिछले सीज़न की तुलना में इस सीज़न में आपने खाद पर ₹400 कम खर्च किए हैं (वर्तमान कृषि खर्च ₹${liveFarming})।`,
      ta: `கடந்த பருவத்தை விட இந்த பருவத்தில் உரத்திற்கு ₹400 குறைவாக செலவிட்டுள்ளீர்கள் (தற்போதைய விவசாயச் செலவு ₹${liveFarming}).`,
    };
    return { json, shopkeeperReply: replyMap[shopkeeperLang] };
  }

  // 6D. Profit / Best Item Query
  if (
    normalized.includes("profit") ||
    normalized.includes("best") ||
    normalized.includes("top") ||
    normalized.includes("last week")
  ) {
    actions.push("query_analytics");
    json.analyticsQuery = "profit";
    const replyMap: Record<Language, string> = {
      te: `మీకు అత్యధికంగా ${liveTopProduct} నుండి ₹${liveTopProfit} లాభం వచ్చింది. మొత్తం నికర లాభం ₹${liveProfit} గా ఉంది.`,
      hi: `आपको सबसे ज्यादा ${liveTopProduct} से ₹${liveTopProfit} का मुनाफा हुआ है। कुल शुद्ध लाभ ₹${liveProfit} है।`,
      ta: `உங்களுக்கு அதிகபட்சமாக ${liveTopProduct} மூலம் ₹${liveTopProfit} லாபம் கிடைத்துள்ளது. மொத்த நிகர லாபம் ₹${liveProfit} ஆகும்.`,
    };
    return { json, shopkeeperReply: replyMap[shopkeeperLang] };
  }

  // 6E. Total Sales Query
  if (normalized.includes("sales")) {
    actions.push("query_analytics");
    json.analyticsQuery = "sales";
    const replyMap: Record<Language, string> = {
      te: `మీ దుకాణంలో ఇప్పటివరకు మొత్తం అమ్మకాలు ₹${liveSales} నమోదయ్యాయి (నికర లాభం ₹${liveProfit}).`,
      hi: `आपकी दुकान में अब तक कुल बिक्री ₹${liveSales} दर्ज हुई है (शुद्ध लाभ ₹${liveProfit})।`,
      ta: `உங்கள் கடையில் இதுவரை மொத்த விற்பனை ₹${liveSales} பதிவாகியுள்ளது (நிகர லாபம் ₹${liveProfit}).`,
    };
    return { json, shopkeeperReply: replyMap[shopkeeperLang] };
  }

  // 6F. Price / Rate Query
  if (normalized.includes("price")) {
    actions.push("query_analytics");
    json.analyticsQuery = "price";
    const replyMap: Record<Language, string> = {
      te: `${itemLabelShop} కొనుగోలు ధర కిలో ₹${activeUnitCost} మరియు కస్టమర్ అమ్మకపు ధర కిలో ₹${sellingRate}.`,
      hi: `${itemLabelShop} का खरीद भाव ₹${activeUnitCost}/किलो और ग्राहक बिक्री दर ₹${sellingRate}/किलो है।`,
      ta: `${itemLabelShop} கொள்முதல் விலை கிலோ ₹${activeUnitCost} மற்றும் விற்பனை விலை கிலோ ₹${sellingRate}.`,
    };
    return { json, shopkeeperReply: replyMap[shopkeeperLang] };
  }

  // 6G. Educational Video Query
  if (
    normalized.includes("curl") ||
    normalized.includes("twisted") ||
    normalized.includes("store") ||
    normalized.includes("spoil") ||
    normalized.includes("vegetables") ||
    normalized.includes("tomato") ||
    normalized.includes("video") ||
    normalized.includes("why")
  ) {
    actions.push("search_video");
    json.videoQuery = normalized;
    const replyMap: Record<Language, string> = {
      te: "మీ ప్రశ్నకు సంబంధించిన వ్యవసాయ & నిల్వ వీడియో మరియు రెండు లైన్ల సారాంశం స్క్రీన్‌పై చూపబడింది.",
      hi: "आपके सवाल से जुड़ा कृषि और भंडारण वीडियो तथा दो लाइन का सारांश स्क्रीन पर दिखाया गया है।",
      ta: "உங்கள் கேள்விக்கான விவசாயம் மற்றும் சேமிப்பு வீடியோ மற்றும் இரண்டு வரி சுருக்கம் திரையில் காட்டப்பட்டுள்ளது.",
    };
    return { json, shopkeeperReply: replyMap[shopkeeperLang] };
  }

  // 6H. Net Balance Query
  if (normalized.includes("balance_query")) {
    const netCashflow = liveSales - liveExpense;
    actions.push("query_analytics");
    json.analyticsQuery = "balance";
    const replyMap: Record<Language, string> = {
      te: `మొత్తం అమ్మకాలు ₹${liveSales}, మొత్తం ఖర్చులు ₹${liveExpense}, నికర లాభం ₹${liveProfit}, మరియు కస్టమర్ల నుండి రావాల్సిన బాకీ ₹${totalUdhaar} (నికర నగదు వ్యత్యాసం ₹${netCashflow}).`,
      hi: `कुल बिक्री ₹${liveSales}, कुल खर्च ₹${liveExpense}, शुद्ध लाभ ₹${liveProfit}, और कुल बकाया ₹${totalUdhaar} है।`,
      ta: `மொத்த விற்பனை ₹${liveSales}, மொத்த செலவு ₹${liveExpense}, நிகர லாபம் ₹${liveProfit}, மற்றும் வரவேண்டிய பாக்கி ₹${totalUdhaar}.`,
    };
    return { json, shopkeeperReply: replyMap[shopkeeperLang] };
  }

  // 6I. Expenditure Query (Tab-aware)
  if (normalized.includes("expense") || normalized.includes("howmuch")) {
    actions.push("query_analytics");
    json.analyticsQuery = "expense";

    if (currentTab === "labour") {
      const replyMap: Record<Language, string> = {
        te: `కూలీ విభాగంలో ఇప్పటివరకు మొత్తం ₹${liveLabour} వేతనాలు చెల్లించబడ్డాయి.`,
        hi: `मज़दूरी अनुभाग में अब तक कुल ₹${liveLabour} का भुगतान किया गया है।`,
        ta: `வேலையாட்கள் பிரிவில் இதுவரை மொத்தம் ₹${liveLabour} கூலி வழங்கப்பட்டுள்ளது.`,
      };
      return { json, shopkeeperReply: replyMap[shopkeeperLang] };
    }

    if (currentTab === "farming") {
      const replyMap: Record<Language, string> = {
        te: `వ్యవసాయ విభాగంలో ఈ సీజన్ ఎరువుల ఖర్చు ₹${liveFarming} (గత సీజన్ కంటే ₹400 తక్కువ).`,
        hi: `खेती अनुभाग में इस सीज़न का खाद खर्च ₹${liveFarming} है (पिछले सीज़न से ₹400 कम)।`,
        ta: `விவசாயப் பிரிவில் இந்த பருவ உரச் செலவு ₹${liveFarming} (கடந்த பருவத்தை விட ₹400 குறைவு).`,
      };
      return { json, shopkeeperReply: replyMap[shopkeeperLang] };
    }

    const replyMap: Record<Language, string> = {
      te: `మీ మొత్తం ఖర్చులు ₹${liveExpense} (బియ్యం ₹2,200, ఎరువులు ₹${liveFarming}, కూలీ ₹${liveLabour}).`,
      hi: `आपका कुल खर्च ₹${liveExpense} है (चावल ₹2,200, खाद ₹${liveFarming}, मज़दूरी ₹${liveLabour})।`,
      ta: `உங்கள் மொத்த செலவு ₹${liveExpense} (அரிசி ₹2,200, உரம் ₹${liveFarming}, கூலி ₹${liveLabour}).`,
    };
    return { json, shopkeeperReply: replyMap[shopkeeperLang] };
  }

  // 7. Helpful Prompt Guidance When Unrecognized Speech Is Heard
  actions.push("query_analytics");
  json.analyticsQuery = "guidance";
  const guidanceMap: Record<Language, string> = {
    te: `మీరు "${rawInput}" అని అడిగారు. ఖచ్చితమైన సమాధానం కోసం: "బియ్యం స్టాక్ ఎంత ఉంది?", "లాభం ఎంత?", "రాహుల్ బాకీ ఎంత?", లేదా హిందీ కస్టమర్ కోసం "2 kilo chawal chahiye" అని అడగండి.`,
    hi: `आपने "${rawInput}" कहा। सटीक उत्तर के लिए पूछें: "चावल का स्टॉक कितना है?", "मुनाफा कितना हुआ?", "राहुल का उधार कितना है?", या "2 किलो चावल चाहिए"।`,
    ta: `நீங்கள் "${rawInput}" என்று கேட்டீர்கள். துல்லியமான பதிலுக்கு: "அரிசி இருப்பு எவ்வளவு?", "லாபம் எவ்வளவு?", அல்லது "2 கிலோ அரிசி வேண்டும்" எனக் கேளுங்கள்.`,
  };
  return { json, shopkeeperReply: guidanceMap[shopkeeperLang] };
}