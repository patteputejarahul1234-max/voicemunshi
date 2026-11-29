"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Mic,
  MicOff,
  ShoppingBag,
  HardHat,
  Sprout,
  PlayCircle,
  ArrowUpRight,
  ArrowDownRight,
  Bell,
  Volume2,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  RotateCcw,
  ShieldCheck,
  ShieldAlert,
  Radio,
  Check,
  X,
  Wifi,
  WifiOff,
  Send,
  Play,
  Pause,
  Users,
  Leaf,
  ExternalLink,
  Languages,
  Sparkles,
} from "lucide-react";
import {
  Language,
  DomainTab,
  LANGUAGE_LABELS,
  GREETINGS,
  GREETINGS_SPOKEN_FALLBACK,
  INITIAL_TRANSACTIONS,
  INITIAL_REMINDERS,
  EDUCATIONAL_VIDEOS,
  Transaction,
  UdhaarReminder,
  EducationalVideo,
  parseVoiceCommand,
} from "@/lib/voiceEngine";

interface PromptItem {
  label: string;
  badge: string;
  text: string;
}

const TAB_SCENARIOS: Record<
  DomainTab,
  {
    sectionTitle: string;
    sectionSubtitle: string;
    showGuardrails: boolean;
    prompts: PromptItem[];
  }
> = {
  all: {
    sectionTitle: "End-to-End Evaluator Scenarios",
    sectionSubtitle: "One-tap live voice simulations & safety guardrails",
    showGuardrails: true,
    prompts: [
      {
        label: "Process 1: Purchase, Sale & Udhaar Reminder",
        badge: "Shop + Credit",
        text: "50 kg rice konnanu for 2200 rupees, sold 10 kg today for 520 rupees, and remind me to collect 300 rupees from Rahul tomorrow",
      },
      {
        label: "Language Bridge: Hindi Customer → Telugu Shop",
        badge: "Auto Translate",
        text: "Bhaiya 5 kilo chawal chahiye kitna rupaye hua?",
      },
      {
        label: "Process 2: Weekly Profit & Fertilizer Analysis",
        badge: "Audio Analytics",
        text: "Which was my most profitable item last week and did I use more fertilizer this season?",
      },
      {
        label: "Process 3: Tomato Leaf Curl Video Help",
        badge: "Crop Video",
        text: "Why are my tomato plant leaves curling and becoming twisted?",
      },
    ],
  },
  retail: {
    sectionTitle: "Shop & Customer Bridge Prompts",
    sectionSubtitle: "Test retail billing, inventory & cross-language customers",
    showGuardrails: true,
    prompts: [
      {
        label: "Hindi Customer Asking Telugu Shopkeeper",
        badge: "Customer Bridge",
        text: "Bhaiya 3 kilo chawal chahiye kitna hua?",
      },
      {
        label: "Check Today's Loss or Profit",
        badge: "Loss / Profit",
        text: "Eeroju entha nashtam?",
      },
      {
        label: "Check Remaining Rice Stock",
        badge: "Stock Check",
        text: "How much rice stock is left?",
      },
      {
        label: "Check Rahul & Akash Udhaar",
        badge: "Credit Audit",
        text: "Rahul and Akash udhaar entha?",
      },
    ],
  },
  labour: {
    sectionTitle: "Labour & Wage Voice Prompts",
    sectionSubtitle: "Audit daily worker payouts and field crew wages",
    showGuardrails: false,
    prompts: [
      {
        label: "Check Total Labour Expenditure",
        badge: "Wage Audit",
        text: "How much did I spend on labour?",
      },
      {
        label: "Ask Harvest Worker Summary",
        badge: "Field Crew",
        text: "Labour kharchu entha?",
      },
    ],
  },
  farming: {
    sectionTitle: "Farm & Fertilizer Voice Prompts",
    sectionSubtitle: "Track seasonal input costs and crop health",
    showGuardrails: false,
    prompts: [
      {
        label: "Seasonal Fertilizer Comparison",
        badge: "Cost Savings",
        text: "Did I use more fertilizer this season?",
      },
      {
        label: "Log New Fertilizer Purchase",
        badge: "Farm Input",
        text: "Bought 25 kg fertilizer for 700 rupees",
      },
      {
        label: "Open Tomato Leaf Curl Treatment",
        badge: "Crop Care",
        text: "Why are my tomato plant leaves curling and becoming twisted?",
      },
    ],
  },
  education: {
    sectionTitle: "Ask Krishi & Vyapar Video Questions",
    sectionSubtitle: "Trigger localized step-by-step farming & storage guides",
    showGuardrails: false,
    prompts: [
      {
        label: "Topic 1: Tomato Leaf Curl Prevention",
        badge: "01:45 Guide",
        text: "Why are my tomato plant leaves curling and becoming twisted?",
      },
      {
        label: "Topic 2: Zero-Spoilage Vegetable Storage",
        badge: "02:10 Guide",
        text: "How to store vegetables so they do not spoil quickly?",
      },
    ],
  },
};

const VIDEO_VISUAL_STEPS: Record<
  string,
  {
    badge: string;
    steps: Record<Language, string[]>;
    youtubeSearchUrl: string;
  }
> = {
  "vid-tomato": {
    badge: "Crop Protection · Tomato Leaf Curl",
    steps: {
      te: [
        "దశ 1: ఆకుల అడుగున తెల్లదోమ (Whitefly) ఉన్నాయో పరిశీలించి, సోకిన ముడత ఆకులను తీసివేయండి.",
        "దశ 2: లీటరు నీటికి 5ml వేప నూనె (Neem Oil) కలిపి సాయంత్రం వేళ పిచికారీ చేయండి.",
        "దశ 3: మొక్క బలం కోసం పొటాషియం ఎరువు వేసి, పసుపు జిగురు అట్టలు (Yellow Sticky Traps) అమర్చండి.",
      ],
      hi: [
        "चरण 1: पत्तियों के नीचे सफेद मक्खी (Whitefly) की जांच करें और मुड़ी हुई संक्रमित पत्तियों को हटा दें।",
        "चरण 2: 1 लीटर पानी में 5ml नीम का तेल मिलाकर शाम के समय छिड़काव करें।",
        "चरण 3: पौधे की मजबूती के लिए पोटाश खाद डालें और खेत में पीले चिपचिपे ट्रैप लगाएं।",
      ],
      ta: [
        "படி 1: இலைகளின் அடியில் வெள்ளை ஈக்கள் உள்ளதா எனப் பார்த்து, சுருண்ட இலைகளை அகற்றவும்.",
        "படி 2: 1 லிட்டர் தண்ணீரில் 5ml வேப்ப எண்ணெய் கலந்து மாலை நேரத்தில் தெளிக்கவும்.",
        "படி 3: பயிர் வலிமைக்கு பொட்டாஷ் உரம் இட்டு, மஞ்சள் ஒட்டும் பொறிகளை வைக்கவும்.",
      ],
    },
    youtubeSearchUrl:
      "https://www.youtube.com/results?search_query=tomato+leaf+curl+virus+treatment+telugu+hindi",
  },
  "vid-storage": {
    badge: "Post-Harvest · Zero-Spoilage Storage",
    steps: {
      te: [
        "దశ 1: కోసిన కూరగాయలను తడి లేకుండా నీడలో ఆరబెట్టి, దెబ్బతిన్న వాటిని వేరు చేయండి.",
        "దశ 2: ప్లాస్టిక్ సంచులకు బదులుగా గాలి ఆడే వెదురు బుట్టలు లేదా చిల్లుల క్రేట్లలో ఉంచండి.",
        "దశ 3: ఆకుకూరలు తాజాగా ఉండటానికి తడి గోనె సంచితో కప్పి చల్లని ప్రదేశంలో నిల్వ చేయండి.",
      ],
      hi: [
        "चरण 1: कटी हुई सब्जियों को छाया में सुखाकर नमी हटाएं और खराब सब्जियों को अलग करें।",
        "चरण 2: प्लास्टिक की जगह हवादार बांस की टोकरियों या जालीदार क्रेट में रखें।",
        "चरण 3: हरी सब्जियों को ताज़ा रखने के लिए गीले जूट के बोरे से ढककर ठंडी जगह रखें।",
      ],
      ta: [
        "படி 1: அறுவடை செய்த காய்கறிகளை நிழலில் உலர்த்தி, சேதமடைந்தவற்றை தனியாக பிரிக்கவும்.",
        "படி 2: பிளாஸ்டிக் பைகளுக்கு பதிலாக காற்றோட்டமான கூடைகளில் சேமிக்கவும்.",
        "படி 3: கீரைகளை ஈரமான சணல் பையால் மூடி குளிர்ந்த நிழலில் வைக்கவும்.",
      ],
    },
    youtubeSearchUrl:
      "https://www.youtube.com/results?search_query=how+to+store+vegetables+fresh+longer+farmers",
  },
};

interface PendingConfirmation {
  spokenText: string;
  resolvedCommand: string;
  question: Record<Language, string>;
}

const STORAGE_KEY = "voicemunshi_khata_v8";

export default function VoiceMunshiApp() {
  const [lang, setLang] = useState<Language>("te");
  const [customerLang, setCustomerLang] = useState<Language | "auto">("auto");
  const [micMode, setMicMode] = useState<"native" | "tenglish">("tenglish");
  const [activeTab, setActiveTab] = useState<DomainTab>("all");
  const [isListening, setIsListening] = useState(false);
  const [liveInterimText, setLiveInterimText] = useState("");
  const [typedCommand, setTypedCommand] = useState("");
  const [voiceStatusHint, setVoiceStatusHint] = useState<string | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [botReply, setBotReply] = useState(GREETINGS.te);
  const [botSpokenFallback, setBotSpokenFallback] = useState(GREETINGS_SPOKEN_FALLBACK.te);
  const [lastAllReplies, setLastAllReplies] = useState<Record<Language, string> | null>(null);
  const [lastAllFallbacks, setLastAllFallbacks] = useState<Record<Language, string> | null>(null);
  const [customerBridgeBanner, setCustomerBridgeBanner] = useState<{
    lang: Language;
    text: string;
    spokenText?: string;
  } | null>(null);
  const [confidence, setConfidence] = useState<number>(96);
  const [noiseAlert, setNoiseAlert] = useState(false);
  const [speakerBlockedAlert, setSpeakerBlockedAlert] = useState(false);
  const [pendingConfirmation, setPendingConfirmation] = useState<PendingConfirmation | null>(null);
  const [isOnline, setIsOnline] = useState<boolean>(true);

  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [reminders, setReminders] = useState<UdhaarReminder[]>(INITIAL_REMINDERS);
  const [unitCosts, setUnitCosts] = useState<Record<string, number>>({ Rice: 44, Tomato: 24 });
  const [activeVideo, setActiveVideo] = useState<EducationalVideo>(EDUCATIONAL_VIDEOS[0]);
  const [activeVideoStep, setActiveVideoStep] = useState<number>(0);
  const [billToast, setBillToast] = useState<string | null>(null);

  const recognitionRef = useRef<any>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const hasHydratedRef = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    setIsOnline(navigator.onLine);
    const goOnline = () => setIsOnline(true);
    const goOffline = () => setIsOnline(false);
    window.addEventListener("online", goOnline);
    window.addEventListener("offline", goOffline);
    return () => {
      window.removeEventListener("online", goOnline);
      window.removeEventListener("offline", goOffline);
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.lang) {
          const savedLang = parsed.lang as Language;
          setLang(savedLang);
          setBotReply(GREETINGS[savedLang] || GREETINGS.te);
          setBotSpokenFallback(GREETINGS_SPOKEN_FALLBACK[savedLang] || GREETINGS_SPOKEN_FALLBACK.te);
        }
        if (Array.isArray(parsed.transactions) && parsed.transactions.length > 0) {
          setTransactions(parsed.transactions);
        }
        if (Array.isArray(parsed.reminders) && parsed.reminders.length > 0) {
          setReminders(parsed.reminders);
        }
        if (parsed.unitCosts) {
          setUnitCosts(parsed.unitCosts);
        }
      }
    } catch {
      // Ignore storage read errors
    } finally {
      hasHydratedRef.current = true;
    }
  }, []);

  useEffect(() => {
    if (!hasHydratedRef.current || typeof window === "undefined") return;
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          lang,
          transactions,
          reminders,
          unitCosts,
        })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [lang, transactions, reminders, unitCosts]);

  const buildUtterance = (
    nativeText: string,
    targetLang: Language,
    spokenFallbackText?: string
  ): SpeechSynthesisUtterance => {
    const utterance = new SpeechSynthesisUtterance();
    const targetCode = LANGUAGE_LABELS[targetLang].ttsCode;
    const voices = window.speechSynthesis.getVoices();
    const matchingVoice = voices.find((v) =>
      v.lang.toLowerCase().startsWith(targetCode.slice(0, 2).toLowerCase())
    );

    if (matchingVoice || voices.length === 0) {
      utterance.voice = matchingVoice || null;
      utterance.lang = targetCode;
      utterance.text = nativeText.replace(/₹/g, " rupees ");
    } else if (spokenFallbackText) {
      const indianEnglishVoice =
        voices.find((v) => v.lang.toLowerCase() === "en-in") ||
        voices.find((v) => v.lang.toLowerCase().startsWith("en"));
      if (indianEnglishVoice) {
        utterance.voice = indianEnglishVoice;
      }
      utterance.lang = "en-IN";
      utterance.text = spokenFallbackText;
    } else {
      utterance.lang = targetCode;
      utterance.text = nativeText.replace(/₹/g, " rupees ");
    }

    utterance.rate = 0.95;
    return utterance;
  };

  const speakText = (
    text: string,
    targetLang: Language = lang,
    spokenFallbackText?: string,
    followUp?: { lang: Language; text: string; spokenText?: string }
  ) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = buildUtterance(text, targetLang, spokenFallbackText);
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => {
        if (followUp) {
          const second = buildUtterance(followUp.text, followUp.lang, followUp.spokenText);
          second.onend = () => setIsSpeaking(false);
          second.onerror = () => setIsSpeaking(false);
          window.speechSynthesis.speak(second);
        } else {
          setIsSpeaking(false);
        }
      };
      utterance.onerror = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
    } catch {
      setIsSpeaking(false);
    }
  };

  const playSoftBell = () => {
    if (typeof window === "undefined") return;
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(660, ctx.currentTime);
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.45);
    } catch {
      // Silent fallback
    }
  };

  const retailTransactions = transactions.filter((t) => t.category === "retail");
  const labourTransactions = transactions.filter((t) => t.category === "labour");
  const farmingTransactions = transactions.filter((t) => t.category === "farming");

  const totalSales = transactions
    .filter((t) => t.type === "sale")
    .reduce((acc, t) => acc + t.amount, 0);

  const todaySales = transactions
    .filter((t) => t.type === "sale" && t.dateLabel.startsWith("Today"))
    .reduce((acc, t) => acc + t.amount, 0);

  const totalExpenditure = transactions
    .filter((t) => t.type !== "sale")
    .reduce((acc, t) => acc + t.amount, 0);

  const totalNetProfit = transactions
    .filter((t) => t.type === "sale")
    .reduce((acc, t) => acc + t.profit, 0);

  const labourSpend = labourTransactions.reduce((acc, t) => acc + t.amount, 0);
  const farmingSpend = farmingTransactions.reduce((acc, t) => acc + t.amount, 0);

  const profitByProduct: Record<string, number> = {};
  transactions
    .filter((t) => t.type === "sale")
    .forEach((t) => {
      const baseName = t.item.split(" (")[0];
      profitByProduct[baseName] = (profitByProduct[baseName] || 0) + t.profit;
    });

  const topProductEntry = Object.entries(profitByProduct).sort((a, b) => b[1] - a[1])[0] || [
    "Rice",
    640,
  ];
  const topProductName = topProductEntry[0];
  const topProductProfit = topProductEntry[1];

  const handleResetDemo = () => {
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(STORAGE_KEY);
    }
    setTransactions(INITIAL_TRANSACTIONS);
    setReminders(INITIAL_REMINDERS);
    setUnitCosts({ Rice: 44, Tomato: 24 });
    setTranscript("");
    setLiveInterimText("");
    setTypedCommand("");
    setVoiceStatusHint(null);
    setNoiseAlert(false);
    setSpeakerBlockedAlert(false);
    setPendingConfirmation(null);
    setCustomerBridgeBanner(null);
    setLastAllReplies(null);
    setLastAllFallbacks(null);
    setConfidence(96);
    setActiveTab("all");
    setBotReply(GREETINGS[lang]);
    setBotSpokenFallback(GREETINGS_SPOKEN_FALLBACK[lang]);
  };

  const handleLanguageChange = (newLang: Language) => {
    setLang(newLang);
    if (lastAllReplies && lastAllFallbacks) {
      setBotReply(lastAllReplies[newLang]);
      setBotSpokenFallback(lastAllFallbacks[newLang]);
      speakText(lastAllReplies[newLang], newLang, lastAllFallbacks[newLang]);
    } else {
      const welcome = GREETINGS[newLang];
      const welcomeFb = GREETINGS_SPOKEN_FALLBACK[newLang];
      setBotReply(welcome);
      setBotSpokenFallback(welcomeFb);
      speakText(welcome, newLang, welcomeFb);
    }
  };

  const handleCustomerBridgeSelect = (newCustLang: Language | "auto") => {
    setCustomerLang(newCustLang);
    if (newCustLang !== "auto" && lastAllReplies && lastAllFallbacks) {
      const banner = {
        lang: newCustLang,
        text: lastAllReplies[newCustLang],
        spokenText: lastAllFallbacks[newCustLang],
      };
      setCustomerBridgeBanner(banner);
      speakText(banner.text, banner.lang, banner.spokenText);
    } else if (newCustLang === "auto") {
      setCustomerBridgeBanner(null);
    }
  };

  const normalizeLocalUnits = (rawText: string): { normalized: string; unitNote?: string } => {
    let normalized = rawText;
    let unitNote: string | undefined;

    const quintalMatch = normalized.match(/(\d+(?:\.\d+)?)\s*quintals?/i);
    if (quintalMatch) {
      const qVal = parseFloat(quintalMatch[1]);
      const kgVal = Math.round(qVal * 100);
      normalized = normalized.replace(quintalMatch[0], `${kgVal} kg`);
      unitNote = `${qVal} quintal converted to ${kgVal} kg`;
    }

    const dozenMatch = normalized.match(/(\d+(?:\.\d+)?)\s*dozens?/i);
    if (dozenMatch) {
      const dVal = parseFloat(dozenMatch[1]);
      const pcsVal = Math.round(dVal * 12);
      normalized = normalized.replace(dozenMatch[0], `${pcsVal} kg`);
      unitNote = `${dVal} dozen normalized to ${pcsVal} units`;
    }

    return { normalized, unitNote };
  };

  const triggerUncertaintyPrompt = (spokenText: string) => {
    setTranscript(spokenText);
    setNoiseAlert(false);
    setSpeakerBlockedAlert(false);
    setCustomerBridgeBanner(null);
    playSoftBell();

    const questionMap: Record<Language, string> = {
      te: "మీరు 50 కిలోల బియ్యం ₹2,200 కు కొన్నారని చెప్పారా? నిర్ధారించడానికి ఆకుపచ్చ (Yes) నొక్కండి లేదా మళ్ళీ చెప్పడానికి ఎరుపు (No) నొక్కండి.",
      hi: "क्या आपने 50 किलो चावल ₹2,200 में खरीदने के लिए कहा? पुष्टि करने के लिए हरा (Yes) दबाएं या दोबारा बोलने के लिए लाल (No) दबाएं।",
      ta: "நீங்கள் 50 கிலோ அரிசி ₹2,200 க்கு வாங்கியதாகச் சொன்னீர்களா? உறுதிப்படுத்த பச்சை (Yes) அழுத்தவும் அல்லது மீண்டும் சொல்ல சிவப்பு (No) அழுத்தவும்.",
    };

    const fallbackMap: Record<Language, string> = {
      te: "Meeru 50 kilo biyyam 2200 rupayalaku konnaarani cheppaara? Yes leda No nokkandi.",
      hi: "Kya aapne 50 kilo chawal 2200 rupaye mein kharidne ke liye kaha? Yes ya No dabayein.",
      ta: "Neengal 50 kilo arisi 2200 roobaaikku vaangiyathaaga sonneergalaa? Yes allathu No azhuthavum.",
    };

    setPendingConfirmation({
      spokenText,
      resolvedCommand: "50 kg rice konnanu for 2200 rupees",
      question: questionMap,
    });
    setBotReply(questionMap[lang]);
    setBotSpokenFallback(fallbackMap[lang]);
    speakText(questionMap[lang], lang, fallbackMap[lang]);
  };

  const handleConfirmUncertainty = (confirmed: boolean) => {
    if (!pendingConfirmation) return;
    const cmd = pendingConfirmation.resolvedCommand;
    setPendingConfirmation(null);

    if (confirmed) {
      processCommand(cmd, 97, true, true);
    } else {
      const retryMsg: Record<Language, string> = {
        te: "సరే, నమోదు చేయలేదు. దయచేసి మైక్రోఫోన్ నొక్కి వివరాలను మళ్ళీ చెప్పండి.",
        hi: "ठीक है, दर्ज नहीं किया गया। कृपया माइक्रोफ़ोन दबाकर विवरण दोबारा बताएं।",
        ta: "சரி, பதிவு செய்யப்படவில்லை. தயவுசெய்து மைக்ரோஃபோனை அழுத்தி விவரங்களை மீண்டும் சொல்லுங்கள்.",
      };
      const retryFb: Record<Language, string> = {
        te: "Sare, namodu cheyaledu. Dayachesi microphone nokki vivaraalanu malli cheppandi.",
        hi: "Thik hai, darj nahi kiya gaya. Kripya microphone dabakar vivaran dobara batayein.",
        ta: "Sari, pathivu seyyappadavillai. Vivarangalai meendum sollungal.",
      };
      setBotReply(retryMsg[lang]);
      setBotSpokenFallback(retryFb[lang]);
      speakText(retryMsg[lang], lang, retryFb[lang]);
    }
  };

  const simulateUnauthorizedSpeaker = () => {
    setTranscript("Customer in background: Give me 2 kg onions and write 500 rupees...");
    setConfidence(88);
    setNoiseAlert(false);
    setPendingConfirmation(null);
    setCustomerBridgeBanner(null);
    setSpeakerBlockedAlert(true);
    playSoftBell();

    const blockedMsg: Record<Language, string> = {
      te: "హెచ్చరిక: ఇది దుకాణం యజమాని గొంతు కాదు. కస్టమర్ లేదా బయటి వ్యక్తుల మాటలు ఖాతాలో నమోదు చేయబడవు.",
      hi: "सुरक्षा अलर्ट: यह पंजीकृत दुकान मालिक की आवाज़ नहीं है। ग्राहक या बाहरी व्यक्ति की बात खाते में दर्ज नहीं की गई।",
      ta: "பாதுகாப்பு எச்சரிக்கை: இது பதிவுசெய்யப்பட்ட உரிமையாளரின் குரல் அல்ல. வாடிக்கையாளர் பேச்சு கணக்கில் சேர்க்கப்படவில்லை.",
    };
    const blockedFb: Record<Language, string> = {
      te: "Hechharika: Idi dukaanam yajamaani gonthu kaadu. Customer maatalu khaathalo namodu cheyabadavu.",
      hi: "Suraksha alert: Yeh dukaan maalik ki aawaaz nahi hai. Grahak ki baat khaate mein darj nahi ki gayi.",
      ta: "Paathukaappu echarikkai: Ithu urimaiyaalar kural alla. Kanakkil serkkappadavillai.",
    };
    setBotReply(blockedMsg[lang]);
    setBotSpokenFallback(blockedFb[lang]);
    speakText(blockedMsg[lang], lang, blockedFb[lang]);
  };

  const processCommand = async (
    spokenText: string,
    simulatedConfidence = 94,
    isOwnerVerified = true,
    skipAmbiguityCheck = false
  ) => {
    if (!spokenText.trim()) return;
    setTranscript(spokenText);
    setConfidence(simulatedConfidence);
    setPendingConfirmation(null);
    setVoiceStatusHint(null);

    if (!isOwnerVerified) {
      simulateUnauthorizedSpeaker();
      return;
    }
    setSpeakerBlockedAlert(false);

    if (simulatedConfidence < 70) {
      setNoiseAlert(true);
      setCustomerBridgeBanner(null);
      playSoftBell();
      const noiseMsg: Record<Language, string> = {
        te: "చుట్టూ కొంచెం శబ్దం ఎక్కువగా ఉంది. దయచేసి ఫోన్‌కు దగ్గరగా వచ్చి సంఖ్యను మళ్ళీ చెప్పండి.",
        hi: "आसपास थोड़ा शोर है। कृपया फोन के करीब आकर संख्या दोबारा बताएं।",
        ta: "சுற்றிலும் சத்தம் அதிகமாக உள்ளது. தயவுசெய்து தொலைபேசிக்கு அருகில் வந்து எண்ணை மீண்டும் சொல்லுங்கள்.",
      };
      const noiseFb: Record<Language, string> = {
        te: "Chuttoo konchem shabdam ekkuvaga undi. Dayachesi phone ku daggaraga vachi sankhyanu malli cheppandi.",
        hi: "Aaspaas thoda shor hai. Kripya phone ke kareeb aakar sankhya dobara batayein.",
        ta: "Sutrilum satham athigamaaga ullathu. Ennai meendum sollungal.",
      };
      setBotReply(noiseMsg[lang]);
      setBotSpokenFallback(noiseFb[lang]);
      speakText(noiseMsg[lang], lang, noiseFb[lang]);
      return;
    }

    setNoiseAlert(false);

    if (
      !skipAmbiguityCheck &&
      /(15\s*or\s*50|50\s*or\s*15|uncertain|maybe\s*50)/i.test(spokenText)
    ) {
      triggerUncertaintyPrompt(spokenText);
      return;
    }

    const { normalized, unitNote } = normalizeLocalUnits(spokenText);
    const localResult = parseVoiceCommand(normalized, unitCosts, {
      activeTab,
      shopkeeperLang: lang,
      customerLang,
      totalSales,
      totalExpenditure,
      totalNetProfit,
      topProductName,
      topProductProfit,
      labourSpend,
      farmingSpend,
      reminders,
      transactions,
    });

    const { json } = localResult;
    const newTxs: Transaction[] = [];

    if (json.purchase) {
      const { item, quantityKg, amount, unitCost } = json.purchase;
      const isFarmItem = item.toLowerCase() === "fertilizer";
      if (!isFarmItem) {
        setUnitCosts((prev) => ({ ...prev, [item]: unitCost }));
      }
      newTxs.push({
        id: `tx-${Date.now()}-p`,
        type: isFarmItem ? "expense" : "purchase",
        category: isFarmItem ? "farming" : "retail",
        item: `${item} (${quantityKg} kg)`,
        quantityKg,
        amount,
        unitCost,
        profit: 0,
        dateLabel: unitNote ? `Today · ${unitNote}` : "Today",
      });
    }

    if (json.sale) {
      const { item, quantityKg, amount, profit } = json.sale;
      newTxs.push({
        id: `tx-${Date.now()}-s`,
        type: "sale",
        category: "retail",
        item: `${item} (${quantityKg} kg)`,
        quantityKg,
        amount,
        unitCost: unitCosts[item] || 44,
        profit,
        dateLabel: "Today",
      });
    }

    if (newTxs.length > 0) {
      setTransactions((prev) => [...newTxs, ...prev]);
      setActiveTab(newTxs[0].category);
    }

    if (json.reminder) {
      const { person, amount, dueWhen } = json.reminder;
      setReminders((prev) => {
        const withoutSamePerson = prev.filter(
          (r) => r.person.toLowerCase() !== person.toLowerCase()
        );
        return [
          {
            id: `rem-${Date.now()}`,
            person,
            amount,
            dueWhen,
            settled: false,
          },
          ...withoutSamePerson,
        ];
      });
    }

    if (json.videoQuery) {
      const matched =
        EDUCATIONAL_VIDEOS.find((v) =>
          v.topicKeywords.some((kw) => json.videoQuery!.includes(kw))
        ) || EDUCATIONAL_VIDEOS[0];
      setActiveVideo(matched);
      setActiveVideoStep(0);
      setActiveTab("education");
    }

    // Call /api/munshi so any open-ended question or doubt gets a live AI + ledger answer
    let finalResult = localResult;
    if (isOnline && newTxs.length === 0 && !json.reminder) {
      try {
        setVoiceStatusHint("Analyzing live ledger for your question...");
        const res = await fetch("/api/munshi", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            rawInput: spokenText,
            activeTab,
            shopkeeperLang: lang,
            customerLang,
            ledgerSnapshot: {
              totalSales,
              todaySales,
              totalExpenditure,
              totalNetProfit,
              topProductName,
              topProductProfit,
              labourSpend,
              farmingSpend,
              unitCosts,
              reminders,
              recentTransactions: transactions.slice(0, 10),
            },
            fallbackResult: localResult,
          }),
        });
        if (res.ok) {
          const aiData = await res.json();
          if (aiData?.shopkeeperReply) {
            finalResult = aiData;
          }
        }
      } catch {
        // Use localResult seamlessly if offline
      } finally {
        setVoiceStatusHint(null);
      }
    }

    const chosenShopReply = unitNote
      ? `${finalResult.shopkeeperReply} (${unitNote})`
      : finalResult.shopkeeperReply;
    const chosenFallback = finalResult.spokenFallback[lang];
    setBotReply(chosenShopReply);
    setBotSpokenFallback(chosenFallback);
    setLastAllReplies(finalResult.allReplies);
    setLastAllFallbacks(finalResult.spokenFallback);
    setCustomerBridgeBanner(finalResult.customerBridgeReply || null);
    speakText(chosenShopReply, lang, chosenFallback, finalResult.customerBridgeReply);
  };

  const handleSpeakAnalyticsSummary = () => {
    setCustomerBridgeBanner(null);
    const analyticsMsg: Record<Language, string> = {
      te: `మీ ప్రస్తుత మొత్తం అమ్మకాలు ₹${totalSales}, నికర లాభం ₹${totalNetProfit}. అత్యధిక లాభం తెచ్చిన వస్తువు ${topProductName} — దీనిపై ₹${topProductProfit} లాభం వచ్చింది. అలాగే ఈ సీజన్‌లో ఎరువుల ఖర్చు ₹400 తగ్గింది.`,
      hi: `आपकी कुल बिक्री ₹${totalSales} और शुद्ध लाभ ₹${totalNetProfit} है। सबसे अधिक मुनाफा देने वाला उत्पाद ${topProductName} है — इससे ₹${topProductProfit} का लाभ हुआ है। साथ ही इस सीज़न में खाद का खर्च ₹400 कम हुआ है।`,
      ta: `உங்கள் மொத்த விற்பனை ₹${totalSales} மற்றும் நிகர லாபம் ₹${totalNetProfit}. அதிக லாபம் தந்த பொருள் ${topProductName} — இதன் மூலம் ₹${topProductProfit} லாபம் கிடைத்துள்ளது. மேலும் இந்த பருவத்தில் உரச் செலவு ₹400 குறைந்துள்ளது.`,
    };
    const analyticsFb: Record<Language, string> = {
      te: `Mee prasthutha motham ammakalu ${totalSales} rupayalu, nikara laabham ${totalNetProfit} rupayalu. Athyadhika laabham thechhina vasthuvu ${topProductName}.`,
      hi: `Aapki kul bikri ${totalSales} rupaye aur shuddh laabh ${totalNetProfit} rupaye hai. Sabse adhik munafa dene wala utpaad ${topProductName} hai.`,
      ta: `Ungal motha virpanai ${totalSales} roobaai matrum nigara laabam ${totalNetProfit} roobaai.`,
    };
    setBotReply(analyticsMsg[lang]);
    setBotSpokenFallback(analyticsFb[lang]);
    speakText(analyticsMsg[lang], lang, analyticsFb[lang]);
  };

  const handleLogQuickLabour = () => {
    setCustomerBridgeBanner(null);
    const newEntry: Transaction = {
      id: `tx-lab-${Date.now()}`,
      type: "expense",
      category: "labour",
      item: "Daily Field Worker (1 Worker)",
      quantityKg: 0,
      amount: 400,
      unitCost: 0,
      profit: 0,
      dateLabel: "Today",
    };
    setTransactions((prev) => [newEntry, ...prev]);
    const msg: Record<Language, string> = {
      te: `ఈరోజు 1 వ్యవసాయ కూలీ వేతనం ₹400 ఖాతాలో నమోదు చేయబడింది. మొత్తం కూలీ చెల్లింపు ₹${
        labourSpend + 400
      }.`,
      hi: `आज 1 मज़दूर की मज़दूरी ₹400 खाते में दर्ज कर ली गई है। कुल मज़दूरी भुगतान ₹${
        labourSpend + 400
      } है।`,
      ta: `இன்று 1 வேலையாள் கூலி ₹400 கணக்கில் பதிவு செய்யப்பட்டுள்ளது. மொத்த கூலி ₹${
        labourSpend + 400
      }.`,
    };
    const fb: Record<Language, string> = {
      te: `Eeroju 1 coolie vethanam 400 rupayalu namodu cheyabadindi. Motham coolie ${labourSpend + 400} rupayalu.`,
      hi: `Aaj 1 mazdoor ki mazdoori 400 rupaye darj kar li gayi hai. Kul mazdoori ${labourSpend + 400} rupaye hai.`,
      ta: `Indru 1 velaiyaal kooli 400 roobaai pathivu seyyappattullathu.`,
    };
    setBotReply(msg[lang]);
    setBotSpokenFallback(fb[lang]);
    speakText(msg[lang], lang, fb[lang]);
  };

  const activateKeyboardFallback = () => {
    setIsListening(false);
    setLiveInterimText("");
    setVoiceStatusHint("Voice & Text Input Ready — type or tap any prompt below");
    inputRef.current?.focus();
  };

  const toggleMicrophone = () => {
    if (typeof window === "undefined") return;

    if ("speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore
      }
      setIsSpeaking(false);
    }

    if (isListening && recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // Ignore
      }
      setIsListening(false);
      return;
    }

    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      activateKeyboardFallback();
      return;
    }

    setVoiceStatusHint(null);
    setLiveInterimText("");

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = micMode === "tenglish" ? "en-IN" : LANGUAGE_LABELS[lang].ttsCode;
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setIsListening(true);
        setVoiceStatusHint(null);
      };

      recognition.onresult = (event: any) => {
        let interim = "";
        let finalText = "";
        let bestConf = 94;

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const res = event.results[i];
          if (res.isFinal) {
            finalText += res[0].transcript;
            if (res[0].confidence && res[0].confidence > 0) {
              bestConf = Math.round(res[0].confidence * 100);
            }
          } else {
            interim += res[0].transcript;
          }
        }

        if (interim) {
          setLiveInterimText(interim);
        }

        if (finalText.trim()) {
          setLiveInterimText("");
          processCommand(finalText.trim(), bestConf);
        }
      };

      recognition.onerror = () => {
        activateKeyboardFallback();
      };

      recognition.onend = () => {
        setIsListening(false);
        setLiveInterimText("");
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch {
      activateKeyboardFallback();
    }
  };

  const handleTypedSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!typedCommand.trim()) return;
    processCommand(typedCommand.trim(), 96);
    setTypedCommand("");
  };

  const handleSpeakDebtBill = (rem: UdhaarReminder) => {
    setCustomerBridgeBanner(null);
    const billMessage: Record<Language, string> = {
      te: `${rem.person} గారికి నమస్కారం. మీ బాకీ ${rem.amount} రూపాయలు ${rem.dueWhen} చెల్లించవలసి ఉంది.`,
      hi: `नमस्ते ${rem.person} जी, आपका ${rem.amount} रुपये का उधार ${rem.dueWhen} चुकाना बाकी है।`,
      ta: `வணக்கம் ${rem.person}, உங்கள் ${rem.amount} ரூபாய் பாக்கியை ${rem.dueWhen} செலுத்தவும்.`,
    };
    const billFb: Record<Language, string> = {
      te: `${rem.person} gaariki namaskaram. Mee baaki ${rem.amount} rupayalu ${rem.dueWhen} chellinchavalasi undi.`,
      hi: `Namaste ${rem.person} ji, aapka ${rem.amount} rupaye ka udhaar ${rem.dueWhen} chukana baaki hai.`,
      ta: `Vanakkam ${rem.person}, ungal ${rem.amount} roobaai paakkiyai ${rem.dueWhen} seluthavum.`,
    };
    speakText(billMessage[lang], lang, billFb[lang]);
    setBillToast(`Voice bill played for ${rem.person} (₹${rem.amount})`);
    setTimeout(() => setBillToast(null), 4000);
  };

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        try {
          window.speechSynthesis.cancel();
        } catch {
          // Ignore
        }
      }
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // Ignore
        }
      }
    };
  }, []);

  const visibleTransactions =
    activeTab === "all" || activeTab === "education"
      ? transactions
      : transactions.filter((t) => t.category === activeTab);

  const nextReminder = reminders[0];
  const currentVideoGuide = VIDEO_VISUAL_STEPS[activeVideo.id] || VIDEO_VISUAL_STEPS["vid-tomato"];
  const activeTabScenarios = TAB_SCENARIOS[activeTab];

  return (
    <div className="min-h-screen bg-[#060608] text-zinc-100 selection:bg-red-600 selection:text-white">
      <div className="mx-auto flex min-h-screen max-w-lg flex-col bg-[#0A0A0D] pb-48 sm:border-x sm:border-zinc-800/70 sm:shadow-[0_0_90px_rgba(220,38,38,0.1)]">
        {/* Executive Header */}
        <header className="sticky top-0 z-20 border-b border-zinc-800/80 bg-[#0A0A0D]/95 px-5 py-4 backdrop-blur-md">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3.5">
              <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-red-600 to-red-800 text-white font-black text-base tracking-tight shadow-lg shadow-red-950/60 border border-red-500/40">
                VM
                <span
                  className={`absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[#0A0A0D] ${
                    isOnline ? "bg-emerald-500" : "bg-amber-500"
                  }`}
                />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-lg font-extrabold tracking-tight text-white">VoiceMunshi</h1>
                  <span className="rounded-md bg-red-600/15 border border-red-500/30 px-2 py-0.5 text-[10px] font-bold tracking-wider text-red-400">
                    PRO
                  </span>
                </div>
                <div className="mt-0.5 flex items-center gap-2 text-xs font-medium text-zinc-400">
                  <span className="inline-flex items-center gap-1">
                    <ShieldCheck className="h-3.5 w-3.5 text-red-500" />
                    Owner Voice-Lock
                  </span>
                  <span className="text-zinc-700">•</span>
                  {isOnline ? (
                    <span className="inline-flex items-center gap-1 text-emerald-400">
                      <Wifi className="h-3.5 w-3.5" />
                      Online Ready
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-amber-400">
                      <WifiOff className="h-3.5 w-3.5" />
                      Offline Vault
                    </span>
                  )}
                </div>
              </div>
            </div>

            <button
              onClick={handleResetDemo}
              className="flex items-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-900/90 px-3.5 py-2 text-xs font-semibold text-zinc-300 transition hover:border-red-500/50 hover:bg-zinc-800"
              title="Reset Ledger to Initial State"
            >
              <RotateCcw className="h-3.5 w-3.5 text-red-400" />
              Reset
            </button>
          </div>

          {/* Shopkeeper Language Switcher */}
          <div className="mt-4 grid grid-cols-3 gap-2 rounded-2xl border border-zinc-800/80 bg-zinc-950/90 p-1.5">
            {(["te", "hi", "ta"] as Language[]).map((code) => (
              <button
                key={code}
                onClick={() => handleLanguageChange(code)}
                className={`rounded-xl py-2 text-center text-xs font-bold transition ${
                  lang === code
                    ? "bg-red-600 text-white shadow-md shadow-red-950/80"
                    : "text-zinc-400 hover:text-zinc-100"
                }`}
              >
                {LANGUAGE_LABELS[code].native} · {LANGUAGE_LABELS[code].name}
              </button>
            ))}
          </div>
        </header>

        {/* Main Workspace */}
        <main className="flex-1 space-y-6 px-5 pt-5">
          {/* Domain Navigation Tabs */}
          <nav className="grid grid-cols-5 gap-2">
            {[
              { id: "all", label: "All", icon: Radio },
              { id: "retail", label: "Shop", icon: ShoppingBag },
              { id: "labour", label: "Labour", icon: HardHat },
              { id: "farming", label: "Farm", icon: Sprout },
              { id: "education", label: "Videos", icon: PlayCircle },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as DomainTab)}
                  className={`flex flex-col items-center justify-center rounded-2xl py-3 px-1.5 border text-xs font-bold transition ${
                    isActive
                      ? "border-red-500/70 bg-gradient-to-b from-red-600/20 to-red-950/40 text-white shadow-inner"
                      : "border-zinc-800/80 bg-zinc-900/60 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200"
                  }`}
                >
                  <Icon className={`h-4 w-4 mb-1.5 ${isActive ? "text-red-500" : "text-zinc-400"}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Live Voice Intelligence & Cross-Language Bridge Console */}
          <section className="relative overflow-hidden rounded-2xl border border-zinc-800/90 bg-gradient-to-b from-zinc-900/95 to-zinc-950 p-5 shadow-xl">
            <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-red-600 to-transparent" />

            <div className="flex items-center justify-between mb-3.5">
              <div className="flex items-center gap-2.5">
                <span
                  className={`inline-flex h-2.5 w-2.5 rounded-full ${
                    speakerBlockedAlert ? "bg-amber-500" : "bg-red-500 animate-ping"
                  }`}
                />
                <span className="text-xs font-bold tracking-wide text-zinc-200">
                  {isListening
                    ? "Listening Now — Speak Clearly..."
                    : speakerBlockedAlert
                    ? "Speaker Verification Guard"
                    : "Voice Munshi Engine"}
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <span
                  className={`rounded-full px-3 py-1 text-[11px] font-bold border ${
                    confidence >= 70
                      ? "border-zinc-700/80 bg-zinc-900 text-zinc-200"
                      : "border-red-500/60 bg-red-950/80 text-red-300"
                  }`}
                >
                  Audio {confidence}%
                </span>
                <button
                  onClick={() =>
                    speakText(botReply, lang, botSpokenFallback, customerBridgeBanner || undefined)
                  }
                  className={`rounded-xl border p-2 transition ${
                    isSpeaking
                      ? "border-red-500 bg-red-600 text-white"
                      : "border-zinc-700/80 bg-zinc-800/90 text-zinc-200 hover:border-red-500/60"
                  }`}
                  title="Replay Full Voice Reply"
                >
                  <Volume2 className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Cross-Language Customer Bridge Bar */}
            <div className="mb-4 flex items-center justify-between rounded-xl border border-zinc-800/80 bg-black/50 px-3.5 py-2.5 text-xs">
              <span className="inline-flex items-center gap-1.5 font-semibold text-zinc-300">
                <Languages className="h-4 w-4 text-red-400" />
                Customer Bridge
              </span>
              <div className="flex items-center gap-1.5">
                {(["auto", "hi", "te", "ta"] as const).map((cCode) => (
                  <button
                    key={cCode}
                    onClick={() => handleCustomerBridgeSelect(cCode)}
                    className={`rounded-lg px-2 py-1 text-[11px] font-bold transition ${
                      customerLang === cCode
                        ? "bg-red-600 text-white"
                        : "text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    {cCode === "auto" ? "Auto" : LANGUAGE_LABELS[cCode].native}
                  </button>
                ))}
              </div>
            </div>

            {isListening && (
              <div className="mb-3.5 rounded-xl border border-red-500/50 bg-red-950/30 px-4 py-2.5 text-xs font-medium text-red-200">
                {liveInterimText
                  ? `Hearing: “${liveInterimText}...”`
                  : `Mic active (${
                      micMode === "tenglish" ? "Tenglish / Mixed" : LANGUAGE_LABELS[lang].name
                    }) — speak your transaction or question...`}
              </div>
            )}

            {voiceStatusHint && (
              <div className="mb-3.5 flex items-center gap-2 rounded-xl border border-zinc-700/80 bg-zinc-900/90 px-3.5 py-2.5 text-xs font-medium text-zinc-300">
                <Sparkles className="h-4 w-4 shrink-0 text-red-400" />
                <span>{voiceStatusHint}</span>
              </div>
            )}

            {transcript && !isListening && (
              <div className="mb-3.5 rounded-xl border border-zinc-800/80 bg-black/50 px-3.5 py-2.5 text-xs text-zinc-400">
                “{transcript}”
              </div>
            )}

            {speakerBlockedAlert ? (
              <div className="flex items-start gap-3 rounded-xl border border-amber-500/50 bg-amber-950/40 p-3.5 text-sm text-amber-200">
                <ShieldAlert className="h-5 w-5 shrink-0 text-amber-400 mt-0.5" />
                <p className="font-semibold leading-relaxed">{botReply}</p>
              </div>
            ) : noiseAlert ? (
              <div className="flex items-start gap-3 rounded-xl border border-red-500/50 bg-red-950/50 p-3.5 text-sm text-red-200">
                <AlertTriangle className="h-5 w-5 shrink-0 text-red-500 mt-0.5" />
                <p className="font-semibold leading-relaxed">{botReply}</p>
              </div>
            ) : (
              <div className="space-y-3.5">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-red-400">
                    For Shopkeeper ({LANGUAGE_LABELS[lang].name})
                  </span>
                  <p className="text-[15px] font-semibold leading-relaxed text-white">{botReply}</p>
                </div>

                {customerBridgeBanner && (
                  <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/40 p-3.5 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                        Translated Reply ({LANGUAGE_LABELS[customerBridgeBanner.lang].name})
                      </span>
                      <button
                        onClick={() =>
                          speakText(
                            customerBridgeBanner.text,
                            customerBridgeBanner.lang,
                            customerBridgeBanner.spokenText
                          )
                        }
                        className="inline-flex items-center gap-1 rounded-lg bg-emerald-600/30 px-2.5 py-1 text-[11px] font-bold text-emerald-200 hover:bg-emerald-600/50 transition"
                      >
                        <Volume2 className="h-3.5 w-3.5" /> Speak in{" "}
                        {LANGUAGE_LABELS[customerBridgeBanner.lang].name}
                      </button>
                    </div>
                    <p className="text-sm font-semibold text-emerald-100 leading-relaxed">
                      {customerBridgeBanner.text}
                    </p>
                  </div>
                )}
              </div>
            )}

            {pendingConfirmation && (
              <div className="mt-4 grid grid-cols-2 gap-3 pt-4 border-t border-zinc-800">
                <button
                  onClick={() => handleConfirmUncertainty(true)}
                  className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3 text-sm font-black text-white shadow-lg shadow-emerald-950/60 hover:bg-emerald-500 transition"
                >
                  <Check className="h-5 w-5" />
                  Yes (50 kg)
                </button>
                <button
                  onClick={() => handleConfirmUncertainty(false)}
                  className="flex items-center justify-center gap-2 rounded-xl bg-red-600 py-3 text-sm font-black text-white shadow-lg shadow-red-950/60 hover:bg-red-500 transition"
                >
                  <X className="h-5 w-5" />
                  No, Retry
                </button>
              </div>
            )}
          </section>

          {/* SECTION 1: ALL & SHOP METRICS */}
          {(activeTab === "all" || activeTab === "retail") && (
            <section className="grid grid-cols-2 gap-3.5">
              <div className="rounded-2xl border border-zinc-800/80 bg-zinc-900/70 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-zinc-400">
                    {activeTab === "retail" ? "Shop Sales" : "Total Sales"}
                  </span>
                  <span className="rounded-lg bg-emerald-500/10 p-1.5 text-emerald-400">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
                <p className="mt-2.5 text-2xl font-black tabular-nums text-white">₹{totalSales}</p>
                <p className="mt-1 text-xs text-zinc-400">
                  {todaySales > 0
                    ? `Added today: +₹${todaySales}`
                    : `${retailTransactions.length} shop entries`}
                </p>
              </div>

              <div className="rounded-2xl border border-zinc-800/80 bg-zinc-900/70 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-zinc-400">Expenditure</span>
                  <span className="rounded-lg bg-red-500/15 p-1.5 text-red-400">
                    <ArrowDownRight className="h-4 w-4" />
                  </span>
                </div>
                <p className="mt-2.5 text-2xl font-black tabular-nums text-white">
                  ₹{totalExpenditure}
                </p>
                <p className="mt-1 text-xs text-zinc-400">Rice rate: ₹{unitCosts.Rice || 44}/kg</p>
              </div>

              <button
                onClick={handleSpeakAnalyticsSummary}
                className="rounded-2xl border border-zinc-800/80 bg-zinc-900/70 p-4 text-left transition hover:border-emerald-500/50"
                title="Tap to hear live profit & fertilizer analysis"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-zinc-400">Net Profit</span>
                  <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold text-emerald-400">
                    <TrendingUp className="h-3.5 w-3.5" /> Listen
                  </span>
                </div>
                <p className="mt-2.5 text-2xl font-black tabular-nums text-emerald-400">
                  +₹{totalNetProfit}
                </p>
                <p className="mt-1 text-xs text-zinc-300 truncate">
                  Top: {topProductName} (+₹{topProductProfit})
                </p>
              </button>

              <div className="rounded-2xl border border-red-900/50 bg-gradient-to-br from-red-950/35 to-zinc-900/80 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-red-400">Udhaar Alert</span>
                  <Bell className="h-4 w-4 text-red-500" />
                </div>
                <p className="mt-2.5 text-xs font-bold text-white leading-relaxed">
                  {nextReminder
                    ? `Collect ₹${nextReminder.amount} from ${nextReminder.person} (${nextReminder.dueWhen})`
                    : "No pending udhaar"}
                </p>
              </div>
            </section>
          )}

          {/* SECTION 2: LABOUR TAB VIEW */}
          {activeTab === "labour" && (
            <section className="rounded-2xl border border-red-500/35 bg-zinc-900/80 p-5 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Users className="h-4 w-4 text-red-500" />
                  <h2 className="text-sm font-bold text-white">Daily Wage &amp; Labour Tracker</h2>
                </div>
                <button
                  onClick={handleLogQuickLabour}
                  className="rounded-xl bg-red-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-red-500 transition"
                >
                  + Add 1 Worker (₹400)
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                <div className="rounded-xl border border-zinc-800 bg-black/50 p-3.5">
                  <p className="text-xs text-zinc-400">Total Labour Paid</p>
                  <p className="mt-1.5 text-xl font-black text-white tabular-nums">₹{labourSpend}</p>
                </div>
                <div className="rounded-xl border border-zinc-800 bg-black/50 p-3.5">
                  <p className="text-xs text-zinc-400">Standard Daily Wage</p>
                  <p className="mt-1.5 text-xl font-black text-emerald-400 tabular-nums">
                    ₹400 / day
                  </p>
                </div>
              </div>
            </section>
          )}

          {/* SECTION 3: FARM TAB VIEW */}
          {activeTab === "farming" && (
            <section className="rounded-2xl border border-emerald-500/35 bg-zinc-900/80 p-5 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Leaf className="h-4 w-4 text-emerald-400" />
                  <h2 className="text-sm font-bold text-white">Farm &amp; Fertilizer Analytics</h2>
                </div>
                <button
                  onClick={() => setActiveTab("education")}
                  className="rounded-xl border border-emerald-500/40 bg-emerald-950/60 px-3 py-1.5 text-xs font-bold text-emerald-300 hover:bg-emerald-900/60 transition"
                >
                  Crop Help Guide →
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                <div className="rounded-xl border border-zinc-800 bg-black/50 p-3.5">
                  <p className="text-xs text-zinc-400">Season Fertilizer Spend</p>
                  <p className="mt-1.5 text-xl font-black text-white tabular-nums">
                    ₹{farmingSpend}
                  </p>
                  <p className="mt-1 text-[11px] text-emerald-400">₹400 less vs last season</p>
                </div>
                <div className="rounded-xl border border-zinc-800 bg-black/50 p-3.5">
                  <p className="text-xs text-zinc-400">Active Crops</p>
                  <p className="mt-1.5 text-base font-bold text-white">Tomato &amp; Paddy</p>
                  <p className="mt-1 text-[11px] text-zinc-400">Neem spray schedule active</p>
                </div>
              </div>
            </section>
          )}

          {/* SECTION 4: EDUCATIONAL VIDEO & AUDIO GUIDE PLAYER */}
          {activeTab === "education" && (
            <section className="rounded-2xl border border-red-500/35 bg-zinc-900/80 p-5 space-y-4">
              <div className="grid grid-cols-2 gap-2.5">
                {EDUCATIONAL_VIDEOS.map((vid) => {
                  const selected = activeVideo.id === vid.id;
                  return (
                    <button
                      key={vid.id}
                      onClick={() => {
                        setActiveVideo(vid);
                        setActiveVideoStep(0);
                      }}
                      className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-bold transition ${
                        selected
                          ? "border-red-500 bg-red-600/20 text-white"
                          : "border-zinc-800 bg-black/50 text-zinc-400 hover:text-zinc-200"
                      }`}
                    >
                      <p className="truncate">{vid.titles[lang]}</p>
                      <span className="mt-0.5 block text-[10px] text-red-400">
                        {vid.duration} · Guide
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between pt-1">
                <span className="text-xs font-bold text-red-400">
                  {currentVideoGuide.badge} · {activeVideo.duration}
                </span>
                <button
                  onClick={() => {
                    if (isSpeaking && typeof window !== "undefined") {
                      window.speechSynthesis.cancel();
                      setIsSpeaking(false);
                    } else {
                      speakText(
                        `${activeVideo.titles[lang]}. ${currentVideoGuide.steps[lang].join(" ")}`,
                        lang
                      );
                    }
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-red-500 transition"
                >
                  {isSpeaking ? (
                    <>
                      <Pause className="h-3.5 w-3.5" /> Stop Audio
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" /> Play Full Guide
                    </>
                  )}
                </button>
              </div>

              <h2 className="text-base font-bold text-white leading-snug">
                {activeVideo.titles[lang]}
              </h2>

              <div className="rounded-xl border border-zinc-800 bg-gradient-to-br from-zinc-950 via-black to-red-950/30 p-4 space-y-3.5">
                <div className="flex items-center justify-between">
                  <span className="rounded-md bg-red-600/20 border border-red-500/40 px-2.5 py-0.5 text-[11px] font-bold text-red-300">
                    Step {activeVideoStep + 1} of {currentVideoGuide.steps[lang].length}
                  </span>
                  <div className="flex gap-1.5">
                    {currentVideoGuide.steps[lang].map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          setActiveVideoStep(idx);
                          speakText(currentVideoGuide.steps[lang][idx], lang);
                        }}
                        className={`h-2 w-6 rounded-full transition ${
                          activeVideoStep === idx ? "bg-red-500" : "bg-zinc-700"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <p className="min-h-[68px] text-sm font-semibold leading-relaxed text-white">
                  {currentVideoGuide.steps[lang][activeVideoStep]}
                </p>

                <div className="flex items-center justify-between pt-3 border-t border-zinc-800/80">
                  <button
                    onClick={() => {
                      const nextIdx =
                        (activeVideoStep + 1) % currentVideoGuide.steps[lang].length;
                      setActiveVideoStep(nextIdx);
                      speakText(currentVideoGuide.steps[lang][nextIdx], lang);
                    }}
                    className="rounded-xl border border-zinc-700 bg-zinc-900 px-3.5 py-2 text-xs font-bold text-zinc-200 hover:border-red-500 transition"
                  >
                    Next Step →
                  </button>

                  <a
                    href={currentVideoGuide.youtubeSearchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-400 hover:text-red-300"
                  >
                    Watch on YouTube <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <p className="rounded-xl border border-zinc-800 bg-black/50 p-3.5 text-xs text-zinc-300 leading-relaxed">
                <strong className="text-white">2-Line Quick Summary: </strong>
                {activeVideo.summaries[lang]}
              </p>
            </section>
          )}

          {/* Pending Credit (Udhaar) & Audio Bills */}
          {(activeTab === "all" || activeTab === "retail") && (
            <section className="rounded-2xl border border-zinc-800/80 bg-zinc-900/70 p-5">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-sm font-bold text-white">Pending Credit (Udhaar)</h3>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    Tap Speak Bill to play localized voice reminder
                  </p>
                </div>
                <span className="rounded-full bg-red-600/15 border border-red-500/30 px-2.5 py-1 text-[11px] font-bold text-red-400">
                  {reminders.length} active
                </span>
              </div>

              {billToast && (
                <div className="mb-3.5 flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-950/60 px-3.5 py-2.5 text-xs font-semibold text-emerald-300">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                  {billToast}
                </div>
              )}

              <div className="divide-y divide-zinc-800/80">
                {reminders.map((rem) => (
                  <div
                    key={rem.id}
                    className="flex items-center justify-between py-3.5 first:pt-0 last:pb-0"
                  >
                    <div>
                      <p className="text-sm font-bold text-white">
                        {rem.person} · <span className="text-red-400 tabular-nums">₹{rem.amount}</span>
                      </p>
                      <p className="mt-0.5 text-xs text-zinc-400">Due {rem.dueWhen}</p>
                    </div>
                    <button
                      onClick={() => handleSpeakDebtBill(rem)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-3.5 py-2 text-xs font-bold text-white shadow-sm hover:bg-red-500 transition"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                      Speak Bill
                    </button>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Filtered Khata Ledger */}
          {activeTab !== "education" && (
            <section className="rounded-2xl border border-zinc-800/80 bg-zinc-900/70 p-5">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-sm font-bold text-white">
                    {activeTab === "all"
                      ? "All Ledger Entries"
                      : activeTab === "retail"
                      ? "Shop Purchase & Sale Ledger"
                      : activeTab === "labour"
                      ? "Labour Wage Ledger"
                      : "Farm Input & Crop Ledger"}
                  </h3>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    Real-time verified voice &amp; credit entries
                  </p>
                </div>
                <span className="rounded-lg border border-zinc-800 bg-zinc-950 px-2.5 py-1 text-xs font-medium text-zinc-400">
                  {visibleTransactions.slice(0, 6).length} records
                </span>
              </div>

              <div className="divide-y divide-zinc-800/80">
                {visibleTransactions.slice(0, 6).map((tx) => (
                  <div
                    key={tx.id}
                    className="flex items-center justify-between py-3.5 text-xs first:pt-0 last:pb-0"
                  >
                    <div>
                      <p className="text-sm font-semibold text-white">{tx.item}</p>
                      <p className="mt-0.5 text-zinc-400">{tx.dateLabel}</p>
                    </div>
                    <div className="text-right tabular-nums">
                      <p
                        className={`text-sm font-bold ${
                          tx.type === "sale" ? "text-emerald-400" : "text-red-400"
                        }`}
                      >
                        {tx.type === "sale" ? `+₹${tx.amount}` : `-₹${tx.amount}`}
                      </p>
                      {tx.profit > 0 && (
                        <p className="mt-0.5 text-[11px] font-semibold text-emerald-400/90">
                          Profit +₹{tx.profit}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Dynamic Section-Specific Scenarios & Guardrails */}
          <section className="rounded-2xl border border-zinc-800/80 bg-zinc-900/70 p-5">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-sm font-bold text-white">{activeTabScenarios.sectionTitle}</h3>
                <p className="text-xs text-zinc-400 mt-0.5">{activeTabScenarios.sectionSubtitle}</p>
              </div>
              <span className="rounded-md border border-zinc-800 bg-zinc-950 px-2 py-0.5 text-[10px] uppercase tracking-wider font-bold text-zinc-400">
                {activeTab === "all" ? "Full Suite" : `${activeTab}`}
              </span>
            </div>

            {activeTabScenarios.showGuardrails && (
              <div className="mb-4 grid grid-cols-3 gap-2">
                <button
                  onClick={() => processCommand("50 kg rice konnanu for 2200 rupees", 58)}
                  className="rounded-xl border border-red-500/40 bg-red-950/50 px-2.5 py-2 text-[11px] font-bold text-red-300 hover:bg-red-900/60 transition"
                >
                  Noise &lt;70%
                </button>
                <button
                  onClick={() =>
                    triggerUncertaintyPrompt("Bought 15 or 50 kilos of rice for 2200 rupees")
                  }
                  className="rounded-xl border border-emerald-500/40 bg-emerald-950/40 px-2.5 py-2 text-[11px] font-bold text-emerald-300 hover:bg-emerald-900/50 transition"
                >
                  15 vs 50 kg
                </button>
                <button
                  onClick={simulateUnauthorizedSpeaker}
                  className="rounded-xl border border-amber-500/40 bg-amber-950/40 px-2.5 py-2 text-[11px] font-bold text-amber-300 hover:bg-amber-900/50 transition"
                >
                  Block Bystander
                </button>
              </div>
            )}

            <div className="space-y-3">
              {activeTabScenarios.prompts.map((sample, idx) => (
                <button
                  key={`${activeTab}-${idx}`}
                  onClick={() => processCommand(sample.text, 95)}
                  className="w-full rounded-xl border border-zinc-800/90 bg-black/50 p-3.5 text-left transition hover:border-red-500/60 hover:bg-zinc-950"
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-xs font-bold text-red-400">{sample.label}</span>
                    <span className="shrink-0 rounded-md border border-zinc-700/80 bg-zinc-900 px-2 py-0.5 text-[10px] font-semibold text-zinc-300">
                      {sample.badge}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">“{sample.text}”</p>
                </button>
              ))}
            </div>
          </section>
        </main>

        {/* Anchored Dynamic Bottom Action Dock */}
        <div className="fixed bottom-0 left-1/2 z-30 w-full max-w-lg -translate-x-1/2 border-t border-zinc-800/90 bg-[#0A0A0D]/95 px-5 py-3 backdrop-blur-md">
          <div className="mb-2.5 flex items-center justify-between text-xs">
            <span className="text-zinc-300 font-medium">
              {isListening
                ? `Recording (${micMode === "tenglish" ? "Tenglish" : LANGUAGE_LABELS[lang].native})...`
                : `Active: ${LANGUAGE_LABELS[lang].name} (${micMode === "tenglish" ? "Mixed" : "Native"})`}
            </span>
            <div className="flex rounded-xl border border-zinc-800 bg-zinc-950 p-0.5">
              <button
                onClick={() => setMicMode("tenglish")}
                className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
                  micMode === "tenglish" ? "bg-red-600 text-white" : "text-zinc-400"
                }`}
              >
                Tenglish / Mixed
              </button>
              <button
                onClick={() => setMicMode("native")}
                className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
                  micMode === "native" ? "bg-red-600 text-white" : "text-zinc-400"
                }`}
              >
                Pure {LANGUAGE_LABELS[lang].native}
              </button>
            </div>
          </div>

          <form onSubmit={handleTypedSubmit} className="mb-2.5 flex items-center gap-2">
            <input
              ref={inputRef}
              type="text"
              value={typedCommand}
              onChange={(e) => setTypedCommand(e.target.value)}
              placeholder={`Speak or type in ${LANGUAGE_LABELS[lang].name}, Hindi, or Tenglish...`}
              className="flex-1 rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-xs text-white placeholder:text-zinc-500 focus:border-red-500 focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-xl border border-zinc-700 bg-zinc-800 p-2.5 text-zinc-200 hover:border-red-500 hover:bg-red-600 hover:text-white transition"
              title="Send Command"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>

          <button
            onClick={toggleMicrophone}
            className={`flex w-full items-center justify-center gap-2.5 rounded-2xl py-3.5 text-base font-extrabold text-white shadow-xl transition ${
              isListening
                ? "animate-pulse bg-red-500 shadow-red-600/40"
                : "bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 shadow-red-950/80 active:scale-[0.99]"
            }`}
          >
            {isListening ? (
              <>
                <MicOff className="h-5 w-5" />
                Listening... Tap to Stop
              </>
            ) : (
              <>
                <Mic className="h-5 w-5" />
                Tap &amp; Speak ({LANGUAGE_LABELS[lang].native})
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}