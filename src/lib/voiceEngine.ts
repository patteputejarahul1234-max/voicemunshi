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

function extractAllNumbers(text: string): number[] {
  const matches = text.match(/\d[\d,]*/g);
  if (!matches) return [];
  return matches.map((m) => Number(m.replace(/,/g, "")));
}

export function normalizeMixedLanguage(rawInput: string): string {
  let text = rawInput.toLowerCase().trim();

  const wordNumbers: Record<string, string> = {
    ten: "10",
    fifteen: "15",
    twenty: "20",
    thirty: "30",
    forty: "40",
    fifty: "50",
    hundred: "100",
    "పది": "10",
    "యాభై": "50",
    "వంద": "100",
    "दस": "10",
    "पचास": "50",
    "सौ": "100",
    "பத்து": "10",
    "ஐம்பது": "50",
    "நூறு": "100",
  };

  Object.keys(wordNumbers).forEach((word) => {
    text = text.replace(new RegExp(word, "gi"), wordNumbers[word]);
  });

  text = text.replace(/(\d+)\s*(?:quintals?|క్వింటాల్|क्विंटल|குவிண்டால்)/gi, (_, num) => `${Number(num) * 100} kg`);
  text = text.replace(/(\d+)\s*(?:dozens?|డజన్|दर्जन|டஜன்)/gi, (_, num) => `${Number(num) * 12} units`);
  text = text.replace(/(?:kilos?|kgs?|కిలోల?|కిలో|किलो|கிலோ)/gi, "kg");
  text = text.replace(/(?:rupees|rs\.?|రూపాయలు|రూపాయల|रुपये|रुपए|ரூபாய்)/gi, "rupees");

  // Flexible action variations (handles speech-to-text truncations like konna/konnanu, amma/ammanu)
  text = text.replace(/(?:konnanu|konna|kharida|kharid|vanginen|vangi|purchased|buy|bought|కొన్నాను|కొన్నా|కొనుగోలు|खरीदा|खरीदे|வாங்கினேன்)/gi, "bought");
  text = text.replace(/(?:ammanu|amma|ammi|becha|bech|vitren|vittu|sell|sold|అమ్మాను|అమ్మా|అమ్మకం|बेचा|बेचे|விற்றேன்)/gi, "sold");
  text = text.replace(/(?:bakaya|udhaar|udhar|baaki|baki|appu|kadan|credit|owe|owes|pending|బాకీ|అప్పు|उधार|बाकी|பாக்கி|கடன்)/gi, "udhaar");

  // Items
  text = text.replace(/(?:biyyam|chawal|arisi|బియ్యం|चावल|அரிசி)/gi, "rice");
  text = text.replace(/(?:tamata|thakkali|టమోటా|టమాటా|टमाटर|தக்காளி)/gi, "tomato");
  text = text.replace(/(?:ullipaya|pyaz|vengayam|ఉల్లిపాయ|प्याज|வெங்காயம்)/gi, "onion");
  text = text.replace(/(?:bangaladumpa|aloo|urulaikizhangu|బంగాళాదుంప|आलू|உருளைக்கிழங்கு)/gi, "potato");
  text = text.replace(/(?:eruvu|khad|uram|ఎరువు|ఎరువులు|खाद|உரம்)/gi, "fertilizer");
  text = text.replace(/(?:kuragayalu|sabzi|vegetables|కూరగాయలు|सब्जी|सब्जियां|காய்கறிகள்)/gi, "vegetables");
  text = text.replace(/(?:coolie|labour|labor|workers|కూలీ|మనుషులు|मजदूर|வேலையாட்கள்)/gi, "labour");

  // Time & analytics keywords
  text = text.replace(/(?:repu|kal|nalai|రేపు|कल|நாளை)/gi, "tomorrow");
  text = text.replace(/(?:ee roju|eeroju|aaj|indru|ఈరోజు|ఈ రోజు|आज|இன்று)/gi, "today");
  text = text.replace(/(?:labham|munafa|laabam|earnings|income|లాభం|ఆదాయం|मुनाफा|लाभ|லாபம்)/gi, "profit");
  text = text.replace(/(?:kharchu|expense|expenditure|spend|spent|ఖర్చు|खर्च|செலவு)/gi, "expense");
  text = text.replace(/(?:entha|how much|kitna|evvalavu|ఎంత|कितना|எவ்வளவு)/gi, "howmuch");
  text = text.replace(/(?:mudatha|leaf curl|disease|problem|ముడత|తెగులు|मुड़ने|சுருட்டல்)/gi, "curl");
  text = text.replace(/(?:nilva|store|spoil|fresh|నిల్వ|बचाने|சேமிக்கும்)/gi, "store");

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

  const knownItems = ["rice", "tomato", "onion", "potato", "wheat", "dal", "fertilizer"];
  const detectedItemRaw = knownItems.find((it) => normalized.includes(it)) || "Rice";
  const item = detectedItemRaw.charAt(0).toUpperCase() + detectedItemRaw.slice(1);

  let activeUnitCost = unitCostMap[item] || 44;

  // 1. Purchase Detection
  if (normalized.includes("bought")) {
    const purchaseClause = normalized.split(/\b(?:sold|and|remind|udhaar)\b/i)[0] || normalized;
    const qtyMatch = purchaseClause.match(/(\d+)\s*kg/i);
    const allNums = extractAllNumbers(purchaseClause);

    if (qtyMatch || allNums.length > 0) {
      const qty = qtyMatch ? Number(qtyMatch[1]) : 50;
      const cost = allNums.find((n) => n !== qty && n >= 10) ?? qty * activeUnitCost;
      activeUnitCost = qty > 0 ? Math.round((cost / qty) * 100) / 100 : activeUnitCost;
      actions.push("log_purchase");
      json.purchase = { item, quantityKg: qty, amount: cost, unitCost: activeUnitCost };
    }
  }

  // 2. Sale Detection
  if (normalized.includes("sold")) {
    const soldIdx = normalized.indexOf("sold");
    const afterSold = normalized.slice(soldIdx);
    const saleClause = afterSold.split(/\b(?:and|remind|udhaar|collect)\b/i)[0] || afterSold;
    const qtyMatch = saleClause.match(/(\d+)\s*kg/i);
    const allNums = extractAllNumbers(saleClause);

    if (qtyMatch || allNums.length > 0) {
      const qty = qtyMatch ? Number(qtyMatch[1]) : 10;
      const revenue = allNums.find((n) => n !== qty && n >= 10) ?? Math.round(qty * (activeUnitCost + 8));
      const cogs = qty * activeUnitCost;
      const profit = Math.round(revenue - cogs);
      actions.push("log_sale");
      json.sale = { item, quantityKg: qty, amount: revenue, profit };
    }
  }

  // 3. Udhaar / Credit Reminder or Inquiry
  const reminderNumberMatch = normalized.match(
    /(?:collect|udhaar|remind.*?)\s+(\d[\d,]*)\s*(?:rupees)?\s*(?:from\s+)?([a-z\u0C00-\u0C7F\u0900-\u097F\u0B80-\u0BFF]+)?/i
  );
  if (reminderNumberMatch) {
    const remAmount = Number(reminderNumberMatch[1].replace(/,/g, ""));
    const rawName = reminderNumberMatch[2] || "";
    const person =
      rawName && !["tomorrow", "today", "rupees", "udhaar", "howmuch"].includes(rawName.toLowerCase())
        ? rawName.charAt(0).toUpperCase() + rawName.slice(1)
        : "Ramesh";
    actions.push("set_reminder");
    json.reminder = {
      person,
      amount: remAmount,
      dueWhen: normalized.includes("tomorrow") ? "Tomorrow" : "Soon",
    };
  } else if (
    normalized.includes("udhaar") ||
    normalized.includes("ramesh") ||
    normalized.includes("lakshmi") ||
    normalized.includes("customer")
  ) {
    actions.push("query_analytics");
    json.analyticsQuery = "summary";
    return {
      json,
      reply: {
        te: "మీకు రావాల్సిన బాకీ వివరాలు: రమేష్ నుండి ₹300 (రేపు) మరియు లక్ష్మి నుండి ₹450 (శుక్రవారం) రావాలి — మొత్తం ₹750 బాకీ ఉంది.",
        hi: "आपका कुल बकाया ₹750 है: रमेश से ₹300 (कल) और लक्ष्मी से ₹450 (शुक्रवार) लेने हैं।",
        ta: "உங்களுக்கு வரவேண்டிய மொத்த பாக்கி ₹750: ரமேஷிடம் ₹300 (நாளை) மற்றும் லட்சுமியிடம் ₹450 (வெள்ளிக்கிழமை) வரவேண்டியுள்ளது.",
      },
    };
  }

  // 4. Educational Video Query Detection (checked before generic analytics so crop/storage questions always open video)
  if (
    normalized.includes("curl") ||
    normalized.includes("twisted") ||
    normalized.includes("store") ||
    normalized.includes("spoil") ||
    normalized.includes("vegetables") ||
    normalized.includes("tomato") ||
    normalized.includes("video") ||
    normalized.includes("why") ||
    normalized.includes("how")
  ) {
    actions.push("search_video");
    json.videoQuery = normalized;
    return {
      json,
      reply: {
        te: "మీ ప్రశ్నకు సంబంధించిన వ్యవసాయ & నిల్వ వీడియో మరియు రెండు లైన్ల సారాంశం స్క్రీన్‌పై చూపబడింది.",
        hi: "आपके सवाल से जुड़ा कृषि और भंडारण वीडियो तथा दो लाइन का सारांश स्क्रीन पर दिखाया गया है।",
        ta: "உங்கள் கேள்விக்கான விவசாயம் மற்றும் சேமிப்பு வீடியோ மற்றும் இரண்டு வரி சுருக்கம் திரையில் காட்டப்பட்டுள்ளது.",
      },
    };
  }

  // 5. Log Purchase / Sale / Reminder Confirmation Reply
  if (json.purchase || json.sale || json.reminder) {
    if (json.purchase && !json.sale && !json.reminder) {
      return {
        json,
        reply: {
          te: `${json.purchase.quantityKg} కిలోల ${json.purchase.item} ₹${json.purchase.amount} ఖర్చుతో (కిలో ₹${json.purchase.unitCost}) ఖాతాలో నమోదు చేయబడింది.`,
          hi: `${json.purchase.quantityKg} किलो ${json.purchase.item} ₹${json.purchase.amount} के खर्च (₹${json.purchase.unitCost}/किलो) के साथ दर्ज कर लिया गया है।`,
          ta: `${json.purchase.quantityKg} கிலோ ${json.purchase.item} ₹${json.purchase.amount} செலவில் (கிலோ ₹${json.purchase.unitCost}) கணக்கில் சேர்க்கப்பட்டுள்ளது.`,
        },
      };
    }

    if (json.sale && !json.purchase && !json.reminder) {
      return {
        json,
        reply: {
          te: `${json.sale.quantityKg} కిలోల ${json.sale.item} ₹${json.sale.amount} కు అమ్మకం నమోదైంది. ఈ అమ్మకంపై మీకు ₹${json.sale.profit} లాభం వచ్చింది.`,
          hi: `${json.sale.quantityKg} किलो ${json.sale.item} ₹${json.sale.amount} में बिक्री दर्ज हो गई है। इस पर आपको ₹${json.sale.profit} का लाभ हुआ है।`,
          ta: `${json.sale.quantityKg} கிலோ ${json.sale.item} ₹${json.sale.amount} க்கு விற்பனை பதிவானது. இதில் உங்களுக்கு ₹${json.sale.profit} லாபம் கிடைத்துள்ளது.`,
        },
      };
    }

    const profitVal = json.sale?.profit ?? 80;
    const remPerson = json.reminder?.person ?? "Ramesh";
    const remAmt = json.reminder?.amount ?? 300;

    return {
      json,
      reply: {
        te: `మీకు ₹${profitVal} లాభం వచ్చింది. అలాగే రేపు ${remPerson} నుండి ₹${remAmt} వసూలు చేయాలని రిమైండర్ జోడించబడింది.`,
        hi: `इस बिक्री पर आपको ₹${profitVal} का लाभ हुआ है। साथ ही कल ${remPerson} से ₹${remAmt} लेने का रिमाइंडर जोड़ दिया गया है।`,
        ta: `உங்களுக்கு ₹${profitVal} லாபம் கிடைத்துள்ளது. மேலும் நாளை ${remPerson} இடமிருந்து ₹${remAmt} வசூலிக்க நினைவூட்டல் சேர்க்கப்பட்டுள்ளது.`,
      },
    };
  }

  // 6. Specific Analytics / Profit / Fertilizer / Expense / Labour / Rate Questions
  if (normalized.includes("fertilizer") || normalized.includes("season")) {
    actions.push("query_analytics");
    json.analyticsQuery = "fertilizer_compare";
    return {
      json,
      reply: {
        te: "గత సీజన్‌తో పోలిస్తే ఈ సీజన్‌లో మీరు ఎరువులపై ₹400 తక్కువ ఖర్చు చేశారు (ప్రస్తుత ఖర్చు ₹1,400).",
        hi: "पिछले सीज़न की तुलना में इस सीज़न में आपने खाद पर ₹400 कम खर्च किए हैं (वर्तमान खर्च ₹1,400)।",
        ta: "கடந்த பருவத்தை விட இந்த பருவத்தில் உரத்திற்கு ₹400 குறைவாக செலவிட்டுள்ளீர்கள் (தற்போதைய செலவு ₹1,400).",
      },
    };
  }

  if (normalized.includes("labour")) {
    actions.push("query_analytics");
    json.analyticsQuery = "summary";
    return {
      json,
      reply: {
        te: "రెండు రోజుల క్రితం పొలం కోత పనుల కోసం ఇద్దరు కూలీలకు ₹800 చెల్లించబడింది.",
        hi: "दो दिन पहले फसल कटाई के लिए 2 मज़दूरों को ₹800 का भुगतान किया गया है।",
        ta: "இரண்டு நாட்களுக்கு முன்பு அறுவடைப் பணிக்காக 2 வேலையாட்களுக்கு ₹800 வழங்கப்பட்டுள்ளது.",
      },
    };
  }

  if (
    normalized.includes("profit") ||
    normalized.includes("best") ||
    normalized.includes("top") ||
    normalized.includes("last week")
  ) {
    actions.push("query_analytics");
    json.analyticsQuery = "top_profit";
    return {
      json,
      reply: {
        te: "గత వారం మీకు బియ్యం (Rice) అత్యధికంగా ₹640 లాభాన్ని ఇచ్చింది. ఈరోజు అమ్మకాలపై ₹80 నికర లాభం ఉంది.",
        hi: "पिछले हफ्ते चावल से आपको सबसे ज्यादा ₹640 का मुनाफा हुआ। आज की बिक्री पर ₹80 का शुद्ध लाभ है।",
        ta: "கடந்த வாரம் அரிசி விற்பனையில் அதிகபட்சமாக ₹640 லாபம் கிடைத்தது. இன்றைய விற்பனையில் ₹80 நிகர லாபம் உள்ளது.",
      },
    };
  }

  if (normalized.includes("expense")) {
    actions.push("query_analytics");
    json.analyticsQuery = "summary";
    return {
      json,
      reply: {
        te: "మీ ప్రస్తుత కొనుగోలు మరియు ఖర్చు వివరాలు: బియ్యం ₹2,200, ఎరువులు ₹1,400 మరియు కూలీ ఖర్చు ₹800 నమోదయ్యాయి.",
        hi: "आपके प्रमुख खर्च: चावल ₹2,200, खाद ₹1,400 और मज़दूरी ₹800 दर्ज किए गए हैं।",
        ta: "உங்கள் முக்கிய செலவுகள்: அரிசி ₹2,200, உரம் ₹1,400 மற்றும் கூலி ₹800 பதிவாகியுள்ளன.",
      },
    };
  }

  // 7. Smart Conversational Summary for Any Other Spoken Question
  actions.push("query_analytics");
  json.analyticsQuery = "summary";
  return {
    json,
    reply: {
      te: `మీ ఖాతా సారాంశం: ఈరోజు అమ్మకం ₹520, బియ్యం ధర కిలో ₹${activeUnitCost}, మరియు రమేష్, లక్ష్మి నుండి మొత్తం ₹750 బాకీ రావాలి. మీరు ఏదైనా కొనుగోలు, అమ్మకం లేదా పంట ప్రశ్న అడగవచ్చు.`,
      hi: `आपके खाते का सारांश: आज की बिक्री ₹520, चावल का भाव ₹${activeUnitCost} प्रति किलो, और रमेश व लक्ष्मी से कुल ₹750 बकाया लेना है। आप कोई भी खरीद, बिक्री या खेती का सवाल पूछ सकते हैं।`,
      ta: `உங்கள் கணக்கு சுருக்கம்: இன்றைய விற்பனை ₹520, அரிசி விலை கிலோ ₹${activeUnitCost}, மற்றும் ரமேஷ், லட்சுமியிடம் மொத்தம் ₹750 பாக்கி வரவேண்டியுள்ளது. நீங்கள் வாங்கியது, விற்றது அல்லது பயிர் கேள்விகளைக் கேட்கலாம்.`,
    },
  };
}