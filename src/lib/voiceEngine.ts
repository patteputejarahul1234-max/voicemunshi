export type Language = "te" | "hi" | "ta";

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

export interface ParsedIntentJSON {
  actions: Array<
    "log_purchase" | "log_sale" | "set_reminder" | "query_analytics" | "search_video"
  >;
  normalizedText: string;
  purchase?: { item: string; quantityKg: number; amount: number; unitCost: number };
  sale?: { item: string; quantityKg: number; amount: number; profit: number };
  reminder?: { person: string; amount: number; dueWhen: string };
  analyticsQuery?: "top_profit" | "fertilizer_compare" | "summary";
  videoQuery?: string;
}

export const LANGUAGE_LABELS: Record<Language, { name: string; native: string; ttsCode: string }> = {
  te: { name: "Telugu", native: "తెలుగు", ttsCode: "te-IN" },
  hi: { name: "Hindi", native: "हिन्दी", ttsCode: "hi-IN" },
  ta: { name: "Tamil", native: "தமிழ்", ttsCode: "ta-IN" },
};

export const GREETINGS: Record<Language, string> = {
  te: "నమస్కారం! దయచేసి మైక్రోఫోన్ నొక్కి, మీరు కొన్నవి లేదా అమ్మినవి మరియు మీకు కావలసిన సమాచారం చెప్పండి.",
  hi: "नमस्कारम! कृपया माइक्रोफ़ोन दबाएं और बताएं कि आपने क्या खरीदा या बेचा है, या कोई जानकारी पूछें।",
  ta: "வணக்கம்! மைக்ரோஃபோனை அழுத்தி, நீங்கள் வாங்கியது அல்லது விற்றது மற்றும் தேவையான தகவலைச் சொல்லுங்கள்.",
};

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: "tx-1",
    type: "purchase",
    category: "retail",
    item: "Rice",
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
    item: "Rice",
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
    item: "Tomatoes",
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
    person: "Ramesh",
    amount: 300,
    dueWhen: "Tomorrow",
    settled: false,
  },
  {
    id: "rem-2",
    person: "Lakshmi",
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
    youtubeEmbedId: "dQw4w9WgXcQ",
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

export function normalizeMixedLanguage(rawInput: string): string {
  let text = rawInput.toLowerCase().trim();

  // Convert local measurement units & cross-language words (Tenglish / Hinglish / Tanglish)
  text = text.replace(/(\d+)\s*quintals?/gi, (_, num) => `${Number(num) * 100} kg`);
  text = text.replace(/(\d+)\s*dozens?/gi, (_, num) => `${Number(num) * 12} units`);
  text = text.replace(/\b(kilos?|kgs?)\b/gi, "kg");
  text = text.replace(/\b(konnanu|kharida|vanginen|purchased|bought)\b/gi, "bought");
  text = text.replace(/\b(ammanu|becha|vitren|sold)\b/gi, "sold");
  text = text.replace(/\b(bakaya|udhaar|baaki|appu|kadan)\b/gi, "udhaar");
  text = text.replace(/\b(biyyam|chawal|arisi)\b/gi, "rice");
  text = text.replace(/\b(tamata|thakkali)\b/gi, "tomato");
  text = text.replace(/\b(eruvu|khad|uram)\b/gi, "fertilizer");
  text = text.replace(/\brepu|kal|nalai\b/gi, "tomorrow");

  return text;
}

export function parseVoiceCommand(
  rawInput: string,
  unitCostMap: Record<string, number>
): { json: ParsedIntentJSON; reply: Record<Language, string> } {
  const normalized = normalizeMixedLanguage(rawInput);
  const actions: ParsedIntentJSON["actions"] = [];
  const json: ParsedIntentJSON = {
    actions,
    normalizedText: normalized,
  };

  // Detect item name
  const knownItems = ["rice", "tomato", "onion", "potato", "wheat", "dal", "fertilizer"];
  const detectedItemRaw = knownItems.find((it) => normalized.includes(it)) || "Rice";
  const item = detectedItemRaw.charAt(0).toUpperCase() + detectedItemRaw.slice(1);

  // 1. Detect Purchase: "bought 50 kg rice for 2200"
  const purchaseMatch = normalized.match(
    /bought\s+(\d+)\s*kg(?:\s+of)?\s+[a-z]+\s+(?:for\s+)?(\d[\d,]*)/i
  );
  let activeUnitCost = unitCostMap[item] || 44;

  if (purchaseMatch) {
    const qty = Number(purchaseMatch[1]);
    const cost = Number(purchaseMatch[2].replace(/,/g, ""));
    activeUnitCost = qty > 0 ? Math.round((cost / qty) * 100) / 100 : activeUnitCost;
    actions.push("log_purchase");
    json.purchase = { item, quantityKg: qty, amount: cost, unitCost: activeUnitCost };
  }

  // 2. Detect Sale: "sold 10 kg today for 520"
  const saleMatch = normalized.match(
    /sold\s+(\d+)\s*kg(?:\s+[a-z]+)?\s+(?:for\s+)?(\d[\d,]*)/i
  );
  if (saleMatch) {
    const qty = Number(saleMatch[1]);
    const revenue = Number(saleMatch[2].replace(/,/g, ""));
    const cogs = qty * activeUnitCost;
    const profit = Math.round(revenue - cogs);
    actions.push("log_sale");
    json.sale = { item, quantityKg: qty, amount: revenue, profit };
  }

  // 3. Detect Udhaar Reminder: "collect 300 rupees from Ramesh tomorrow"
  const reminderMatch = normalized.match(
    /(?:collect|udhaar|remind.*?)\s+(\d[\d,]*)\s*(?:rupees|rs)?\s*(?:from\s+)?([a-z]+)/i
  );
  if (reminderMatch) {
    const remAmount = Number(reminderMatch[1].replace(/,/g, ""));
    const rawName = reminderMatch[2];
    const person =
      rawName && !["tomorrow", "today", "rupees"].includes(rawName)
        ? rawName.charAt(0).toUpperCase() + rawName.slice(1)
        : "Ramesh";
    actions.push("set_reminder");
    json.reminder = {
      person,
      amount: remAmount,
      dueWhen: normalized.includes("tomorrow") ? "Tomorrow" : "Soon",
    };
  }

  // 4. Detect Analytics Query
  if (
    normalized.includes("profit") ||
    normalized.includes("best") ||
    normalized.includes("top") ||
    normalized.includes("fertilizer") ||
    normalized.includes("season") ||
    normalized.includes("last week")
  ) {
    actions.push("query_analytics");
    json.analyticsQuery = normalized.includes("fertilizer") ? "fertilizer_compare" : "top_profit";
  }

  // 5. Detect Educational Video Query
  if (
    normalized.includes("why") ||
    normalized.includes("how") ||
    normalized.includes("curl") ||
    normalized.includes("twisted") ||
    normalized.includes("store") ||
    normalized.includes("spoil") ||
    normalized.includes("video")
  ) {
    actions.push("search_video");
    json.videoQuery = normalized;
  }

  // Build natural conversational replies in Telugu, Hindi, and Tamil
  if (json.purchase || json.sale || json.reminder) {
    const profitVal = json.sale?.profit ?? 80;
    const remPerson = json.reminder?.person ?? "Ramesh";
    const remAmt = json.reminder?.amount ?? 300;

    return {
      json,
      reply: {
        te: `మీకు ${profitVal} రూపాయల లాభం వచ్చింది. అలాగే రేపు ${remPerson} నుండి ${remAmt} రూపాయలు వసూలు చేయాలని రిమైండర్ జోడించబడింది.`,
        hi: `इस बिक्री पर आपको ${profitVal} रुपये का लाभ हुआ है। साथ ही कल ${remPerson} से ${remAmt} रुपये लेने का रिमाइंडर जोड़ दिया गया है।`,
        ta: `உங்களுக்கு ${profitVal} ரூபாய் லாபம் கிடைத்துள்ளது. மேலும் நாளை ${remPerson} இடமிருந்து ${remAmt} ரூபாய் வசூலிக்க நினைவூட்டல் சேர்க்கப்பட்டுள்ளது.`,
      },
    };
  }

  if (json.analyticsQuery) {
    return {
      json,
      reply: {
        te: "గత వారం మీకు బియ్యం (Rice) అత్యధికంగా 640 రూపాయల లాభాన్ని ఇచ్చింది. అలాగే గత సీజన్‌తో పోలిస్తే ఈ సీజన్‌లో ఎరువులపై 400 రూపాయలు తక్కువ ఖర్చు చేశారు.",
        hi: "पिछले हफ्ते चावल से आपको सबसे ज्यादा 640 रुपये का मुनाफा हुआ। इसके अलावा पिछले सीजन की तुलना में इस सीजन में आपने खाद पर 400 रुपये कम खर्च किए हैं।",
        ta: "கடந்த வாரம் அரிசி விற்பனையில் அதிகபட்சமாக 640 ரூபாய் லாபம் கிடைத்தது. மேலும் கடந்த பருவத்தை விட இந்த பருவத்தில் உரத்திற்கு 400 ரூபாய் குறைவாக செலவிட்டுள்ளீர்கள்.",
      },
    };
  }

  if (json.videoQuery) {
    return {
      json,
      reply: {
        te: "మీ ప్రశ్నకు సంబంధించిన చిన్న వీడియో మరియు రెండు లైన్ల సారాంశం స్క్రీన్‌పై చూపబడింది.",
        hi: "आपके सवाल से जुड़ा छोटा वीडियो और दो लाइन का सारांश स्क्रीन पर दिखाया गया है।",
        ta: "உங்கள் கேள்விக்கான குறுகிய வீடியோ மற்றும் இரண்டு வரி சுருக்கம் திரையில் காட்டப்பட்டுள்ளது.",
      },
    };
  }

  // Default fallback
  actions.push("query_analytics");
  return {
    json,
    reply: {
      te: "నమోదు చేయబడింది. మీ ప్రస్తుత లాభం మరియు బాకీ వివరాలు అప్‌డేట్ చేయబడ్డాయి.",
      hi: "जानकारी दर्ज कर ली गई है। आपका लाभ और बकाया विवरण अपडेट हो गया है।",
      ta: "பதிவு செய்யப்பட்டது. உங்கள் லாபம் மற்றும் பாக்கி விவரங்கள் புதுப்பிக்கப்பட்டுள்ளன.",
    },
  };
}