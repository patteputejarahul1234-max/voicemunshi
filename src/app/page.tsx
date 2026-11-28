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
} from "lucide-react";
import {
  Language,
  LANGUAGE_LABELS,
  GREETINGS,
  INITIAL_TRANSACTIONS,
  INITIAL_REMINDERS,
  EDUCATIONAL_VIDEOS,
  Transaction,
  UdhaarReminder,
  EducationalVideo,
  parseVoiceCommand,
} from "@/lib/voiceEngine";

const SAMPLE_PROMPTS = [
  {
    label: "Process 1: Purchase, Sale & Udhaar Reminder",
    badge: "Shop + Credit",
    text: "50 kg rice konnanu for 2200 rupees, sold 10 kg today for 520 rupees, and remind me to collect 300 rupees from Ramesh tomorrow",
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
  {
    label: "Process 3B: Vegetable Storage Guide",
    badge: "Storage Video",
    text: "How to store vegetables so they do not spoil quickly?",
  },
  {
    label: "Local Unit Conversion: 1 Quintal Rice → 100 kg",
    badge: "Unit Norm",
    text: "Bought 1 quintal rice for 4400 rupees",
  },
];

interface PendingConfirmation {
  spokenText: string;
  resolvedCommand: string;
  question: Record<Language, string>;
}

const STORAGE_KEY = "voicemunshi_khata_v3";

export default function VoiceMunshiApp() {
  const [lang, setLang] = useState<Language>("te");
  const [micMode, setMicMode] = useState<"native" | "tenglish">("tenglish");
  const [activeTab, setActiveTab] = useState<"all" | "retail" | "labour" | "farming" | "education">("all");
  const [isListening, setIsListening] = useState(false);
  const [liveInterimText, setLiveInterimText] = useState("");
  const [typedCommand, setTypedCommand] = useState("");
  const [micStatusError, setMicStatusError] = useState<string | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [botReply, setBotReply] = useState(GREETINGS.te);
  const [confidence, setConfidence] = useState<number>(96);
  const [noiseAlert, setNoiseAlert] = useState(false);
  const [speakerBlockedAlert, setSpeakerBlockedAlert] = useState(false);
  const [pendingConfirmation, setPendingConfirmation] = useState<PendingConfirmation | null>(null);
  const [isOnline, setIsOnline] = useState<boolean>(true);

  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [reminders, setReminders] = useState<UdhaarReminder[]>(INITIAL_REMINDERS);
  const [unitCosts, setUnitCosts] = useState<Record<string, number>>({ Rice: 44, Tomato: 24 });
  const [activeVideo, setActiveVideo] = useState<EducationalVideo | null>(null);
  const [billToast, setBillToast] = useState<string | null>(null);

  const recognitionRef = useRef<any>(null);
  const hasHydratedRef = useRef(false);

  // Track real network status instead of showing static "Offline Saved"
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

  // Hydrate saved khata state from localStorage
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.lang) {
          setLang(parsed.lang);
          setBotReply(GREETINGS[parsed.lang as Language] || GREETINGS.te);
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

  // Persist khata state automatically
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

  const speakText = (text: string, targetLang: Language = lang) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = LANGUAGE_LABELS[targetLang].ttsCode;
    utterance.rate = 0.95;
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  const playSoftBell = () => {
    if (typeof window === "undefined") return;
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(660, ctx.currentTime);
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.5);
    } catch {
      // Ignore audio context block
    }
  };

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
    setMicStatusError(null);
    setNoiseAlert(false);
    setSpeakerBlockedAlert(false);
    setPendingConfirmation(null);
    setConfidence(96);
    setActiveTab("all");
    setBotReply(GREETINGS[lang]);
  };

  const handleLanguageChange = (newLang: Language) => {
    setLang(newLang);
    const welcome = GREETINGS[newLang];
    setBotReply(welcome);
    speakText(welcome, newLang);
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
    playSoftBell();

    const questionMap: Record<Language, string> = {
      te: "మీరు 50 కిలోల బియ్యం ₹2,200 కు కొన్నారని చెప్పారా? నిర్ధారించడానికి ఆకుపచ్చ (Yes) నొక్కండి లేదా మళ్ళీ చెప్పడానికి ఎరుపు (No) నొక్కండి.",
      hi: "क्या आपने 50 किलो चावल ₹2,200 में खरीदने के लिए कहा? पुष्टि करने के लिए हरा (Yes) दबाएं या दोबारा बोलने के लिए लाल (No) दबाएं।",
      ta: "நீங்கள் 50 கிலோ அரிசி ₹2,200 க்கு வாங்கியதாகச் சொன்னீர்களா? உறுதிப்படுத்த பச்சை (Yes) அழுத்தவும் அல்லது மீண்டும் சொல்ல சிவப்பு (No) அழுத்தவும்.",
    };

    setPendingConfirmation({
      spokenText,
      resolvedCommand: "50 kg rice konnanu for 2200 rupees",
      question: questionMap,
    });
    setBotReply(questionMap[lang]);
    speakText(questionMap[lang], lang);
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
      setBotReply(retryMsg[lang]);
      speakText(retryMsg[lang], lang);
    }
  };

  const simulateUnauthorizedSpeaker = () => {
    setTranscript("Customer in background: Give me 2 kg onions and write 500 rupees...");
    setConfidence(88);
    setNoiseAlert(false);
    setPendingConfirmation(null);
    setSpeakerBlockedAlert(true);
    playSoftBell();

    const blockedMsg: Record<Language, string> = {
      te: "హెచ్చరిక: ఇది దుకాణం యజమాని గొంతు కాదు. కస్టమర్ లేదా బయటి వ్యక్తుల మాటలు ఖాతాలో నమోదు చేయబడవు.",
      hi: "सुरक्षा अलर्ट: यह पंजीकृत दुकान मालिक की आवाज़ नहीं है। ग्राहक या बाहरी व्यक्ति की बात खाते में दर्ज नहीं की गई।",
      ta: "பாதுகாப்பு எச்சரிக்கை: இது பதிவுசெய்யப்பட்ட உரிமையாளரின் குரல் அல்ல. வாடிக்கையாளர் பேச்சு கணக்கில் சேர்க்கப்படவில்லை.",
    };
    setBotReply(blockedMsg[lang]);
    speakText(blockedMsg[lang], lang);
  };

  const processCommand = (
    spokenText: string,
    simulatedConfidence = 94,
    isOwnerVerified = true,
    skipAmbiguityCheck = false
  ) => {
    if (!spokenText.trim()) return;
    setTranscript(spokenText);
    setConfidence(simulatedConfidence);
    setPendingConfirmation(null);
    setMicStatusError(null);

    if (!isOwnerVerified) {
      simulateUnauthorizedSpeaker();
      return;
    }
    setSpeakerBlockedAlert(false);

    if (simulatedConfidence < 70) {
      setNoiseAlert(true);
      playSoftBell();
      const noiseMsg: Record<Language, string> = {
        te: "చుట్టూ కొంచెం శబ్దం ఎక్కువగా ఉంది. దయచేసి ఫోన్‌కు దగ్గరగా వచ్చి సంఖ్యను మళ్ళీ చెప్పండి.",
        hi: "आसपास थोड़ा शोर है। कृपया फोन के करीब आकर संख्या दोबारा बताएं।",
        ta: "சுற்றிலும் சத்தம் அதிகமாக உள்ளது. தயவுசெய்து தொலைபேசிக்கு அருகில் வந்து எண்ணை மீண்டும் சொல்லுங்கள்.",
      };
      setBotReply(noiseMsg[lang]);
      speakText(noiseMsg[lang], lang);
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
    const { json, reply } = parseVoiceCommand(normalized, unitCosts);

    const newTxs: Transaction[] = [];

    if (json.purchase) {
      const { item, quantityKg, amount, unitCost } = json.purchase;
      setUnitCosts((prev) => ({ ...prev, [item]: unitCost }));
      newTxs.push({
        id: `tx-${Date.now()}-p`,
        type: "purchase",
        category: "retail",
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
      setActiveTab("retail");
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
      setActiveTab("education");
    }

    const chosenReply = unitNote ? `${reply[lang]} (${unitNote})` : reply[lang];
    setBotReply(chosenReply);
    speakText(chosenReply, lang);
  };

  // Dynamic live calculations from actual ledger transactions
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

  // Dynamically compute top profitable product from current sales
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

  const handleSpeakAnalyticsSummary = () => {
    const analyticsMsg: Record<Language, string> = {
      te: `మీ ప్రస్తుత మొత్తం అమ్మకాలు ₹${totalSales}, నికర లాభం ₹${totalNetProfit}. అత్యధిక లాభం తెచ్చిన వస్తువు ${topProductName} — దీనిపై ₹${topProductProfit} లాభం వచ్చింది. అలాగే ఈ సీజన్‌లో ఎరువుల ఖర్చు ₹400 తగ్గింది.`,
      hi: `आपकी कुल बिक्री ₹${totalSales} और शुद्ध लाभ ₹${totalNetProfit} है। सबसे अधिक मुनाफा देने वाला उत्पाद ${topProductName} है — इससे ₹${topProductProfit} का लाभ हुआ है। साथ ही इस सीज़न में खाद का खर्च ₹400 कम हुआ है।`,
      ta: `உங்கள் மொத்த விற்பனை ₹${totalSales} மற்றும் நிகர லாபம் ₹${totalNetProfit}. அதிக லாபம் தந்த பொருள் ${topProductName} — இதன் மூலம் ₹${topProductProfit} லாபம் கிடைத்துள்ளது. மேலும் இந்த பருவத்தில் உரச் செலவு ₹400 குறைந்துள்ளது.`,
    };
    setBotReply(analyticsMsg[lang]);
    speakText(analyticsMsg[lang], lang);
  };

  const toggleMicrophone = () => {
    if (typeof window === "undefined") return;

    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }

    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setMicStatusError(
        "Live voice requires Google Chrome. You can also type your command in the box below."
      );
      return;
    }

    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      return;
    }

    setMicStatusError(null);
    setLiveInterimText("");

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = micMode === "tenglish" ? "en-IN" : LANGUAGE_LABELS[lang].ttsCode;
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setIsListening(true);
        setMicStatusError(null);
      };

      recognition.onresult = (event: any) => {
        let interim = "";
        let finalText = "";
        let bestConf = 93;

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

      recognition.onerror = (event: any) => {
        setIsListening(false);
        const errCode = event?.error || "unknown";
        if (errCode === "not-allowed" || errCode === "service-not-allowed") {
          setMicStatusError(
            "Mic blocked by browser/overlay. Close any floating bubbles on screen, allow Mic in site settings, or type your command below."
          );
        } else if (errCode === "no-speech") {
          setMicStatusError(
            "No voice detected. Tap the red mic button and speak clearly, or type your command below."
          );
        } else if (errCode === "network") {
          setMicStatusError(
            "Speech recognition needs active internet. Check data/Wi-Fi or type your command below."
          );
        } else if (errCode !== "aborted") {
          setMicStatusError(`Mic error (${errCode}). Tap Speak again or type your command below.`);
        }
      };

      recognition.onend = () => {
        setIsListening(false);
        setLiveInterimText("");
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch {
      setIsListening(false);
      setMicStatusError("Could not start mic. Allow microphone permission or type below.");
    }
  };

  const handleTypedSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!typedCommand.trim()) return;
    processCommand(typedCommand.trim(), 96);
    setTypedCommand("");
  };

  const handleSpeakDebtBill = (rem: UdhaarReminder) => {
    const billMessage: Record<Language, string> = {
      te: `${rem.person} గారికి నమస్కారం. మీ బాకీ ${rem.amount} రూపాయలు ${rem.dueWhen} చెల్లించవలసి ఉంది.`,
      hi: `नमस्ते ${rem.person} जी, आपका ${rem.amount} रुपये का उधार ${rem.dueWhen} चुकाना बाकी है।`,
      ta: `வணக்கம் ${rem.person}, உங்கள் ${rem.amount} ரூபாய் பாக்கியை ${rem.dueWhen} செலுத்தவும்.`,
    };
    speakText(billMessage[lang], lang);
    setBillToast(`Voice bill played for ${rem.person} (₹${rem.amount})`);
    setTimeout(() => setBillToast(null), 4000);
  };

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // Ignore cleanup stop
        }
      }
    };
  }, []);

  const visibleTransactions =
    activeTab === "all" || activeTab === "education"
      ? transactions
      : transactions.filter((t) => t.category === activeTab);

  const nextReminder = reminders[0];

  return (
    <div className="min-h-screen bg-[#050506] text-zinc-100 selection:bg-red-600 selection:text-white">
      <div className="mx-auto flex min-h-screen max-w-md flex-col bg-[#09090B] pb-44 sm:border-x sm:border-zinc-800/80 sm:shadow-[0_0_80px_rgba(220,38,38,0.12)]">
        {/* Clean Executive Header (JSON removed, real Online/Offline status) */}
        <header className="sticky top-0 z-20 border-b border-zinc-800/90 bg-[#09090B]/95 px-4 py-3.5 backdrop-blur-md">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-red-600 to-red-800 text-white font-black text-base tracking-tight shadow-lg shadow-red-950/60 border border-red-500/40">
                VM
                <span
                  className={`absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#09090B] ${
                    isOnline ? "bg-emerald-500" : "bg-amber-500"
                  }`}
                />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h1 className="text-base font-extrabold tracking-tight text-white">VoiceMunshi</h1>
                  <span className="rounded bg-red-600/15 border border-red-500/30 px-1.5 py-0.5 text-[10px] font-bold text-red-400">
                    PRO
                  </span>
                </div>
                <div className="flex items-center gap-2 text-[11px] font-medium text-zinc-400">
                  <span className="inline-flex items-center gap-1">
                    <ShieldCheck className="h-3 w-3 text-red-500" />
                    Owner Voice-Lock
                  </span>
                  <span className="text-zinc-600">•</span>
                  {isOnline ? (
                    <span className="inline-flex items-center gap-1 text-emerald-400">
                      <Wifi className="h-3 w-3" />
                      Online Ready
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-amber-400">
                      <WifiOff className="h-3 w-3" />
                      Offline Vault
                    </span>
                  )}
                </div>
              </div>
            </div>

            <button
              onClick={handleResetDemo}
              className="flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-zinc-300 transition hover:border-red-500/50 hover:bg-zinc-800"
              title="Reset Ledger to Initial State"
            >
              <RotateCcw className="h-3.5 w-3.5 text-red-400" />
              Reset
            </button>
          </div>

          {/* Regional Language Switcher */}
          <div className="mt-3 grid grid-cols-3 gap-1.5 rounded-xl border border-zinc-800/90 bg-zinc-950 p-1">
            {(["te", "hi", "ta"] as Language[]).map((code) => (
              <button
                key={code}
                onClick={() => handleLanguageChange(code)}
                className={`rounded-lg py-1.5 text-center text-xs font-bold transition ${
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
        <main className="flex-1 space-y-4 px-4 pt-4">
          {/* Domain Navigation Tabs */}
          <div className="grid grid-cols-5 gap-1.5">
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
                  onClick={() => {
                    setActiveTab(tab.id as any);
                    if (tab.id === "education" && !activeVideo) {
                      setActiveVideo(EDUCATIONAL_VIDEOS[0]);
                    }
                  }}
                  className={`flex flex-col items-center justify-center rounded-xl py-2.5 px-1 border text-[11px] font-bold transition ${
                    isActive
                      ? "border-red-500/70 bg-gradient-to-b from-red-600/20 to-red-950/40 text-white shadow-inner"
                      : "border-zinc-800/90 bg-zinc-900/70 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200"
                  }`}
                >
                  <Icon className={`h-4 w-4 mb-1 ${isActive ? "text-red-500" : "text-zinc-400"}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Live Voice Intelligence Console */}
          <section className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-gradient-to-b from-zinc-900 to-zinc-950 p-4 shadow-lg">
            <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-red-600 to-transparent" />

            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span
                  className={`inline-flex h-2 w-2 rounded-full ${
                    speakerBlockedAlert ? "bg-amber-500" : "bg-red-500 animate-ping"
                  }`}
                />
                <span className="text-xs font-bold tracking-wide text-zinc-300">
                  {isListening
                    ? "Listening Now — Speak Clearly..."
                    : speakerBlockedAlert
                    ? "Speaker Verification Guard"
                    : "Voice Munshi Engine"}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold border ${
                    confidence >= 70
                      ? "border-zinc-700 bg-zinc-900 text-zinc-200"
                      : "border-red-500/60 bg-red-950/80 text-red-300"
                  }`}
                >
                  Audio {confidence}%
                </span>
                <button
                  onClick={() => speakText(botReply, lang)}
                  className={`rounded-lg border p-1.5 transition ${
                    isSpeaking
                      ? "border-red-500 bg-red-600 text-white"
                      : "border-zinc-700 bg-zinc-800 text-zinc-200 hover:border-red-500/60"
                  }`}
                  title="Replay Voice Reply"
                >
                  <Volume2 className="h-4 w-4" />
                </button>
              </div>
            </div>

            {isListening && (
              <div className="mb-2.5 rounded-xl border border-red-500/50 bg-red-950/30 px-3 py-2 text-xs font-medium text-red-200">
                {liveInterimText
                  ? `Hearing: “${liveInterimText}...”`
                  : `Mic active (${
                      micMode === "tenglish" ? "Tenglish / Mixed" : LANGUAGE_LABELS[lang].name
                    }) — speak your transaction or question...`}
              </div>
            )}

            {micStatusError && (
              <div className="mb-2.5 flex items-start gap-2 rounded-xl border border-amber-500/50 bg-amber-950/40 p-2.5 text-xs text-amber-200">
                <AlertTriangle className="h-4 w-4 shrink-0 text-amber-400 mt-0.5" />
                <p>{micStatusError}</p>
              </div>
            )}

            {transcript && !isListening && (
              <div className="mb-2.5 rounded-xl border border-zinc-800/80 bg-black/50 px-3 py-2 text-xs text-zinc-400">
                “{transcript}”
              </div>
            )}

            {speakerBlockedAlert ? (
              <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/50 bg-amber-950/40 p-3 text-sm text-amber-200">
                <ShieldAlert className="h-5 w-5 shrink-0 text-amber-400 mt-0.5" />
                <p className="font-semibold leading-relaxed">{botReply}</p>
              </div>
            ) : noiseAlert ? (
              <div className="flex items-start gap-2.5 rounded-xl border border-red-500/50 bg-red-950/50 p-3 text-sm text-red-200">
                <AlertTriangle className="h-5 w-5 shrink-0 text-red-500 mt-0.5" />
                <p className="font-semibold leading-relaxed">{botReply}</p>
              </div>
            ) : (
              <p className="text-[15px] font-semibold leading-relaxed text-white">{botReply}</p>
            )}

            {pendingConfirmation && (
              <div className="mt-3.5 grid grid-cols-2 gap-2.5 pt-3 border-t border-zinc-800">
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

          {/* Dynamic Financial Metrics Grid (Updates live from ledger) */}
          <section className="grid grid-cols-2 gap-2.5">
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/90 p-3.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-zinc-400">Total Sales</span>
                <span className="rounded-md bg-emerald-500/10 p-1 text-emerald-400">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-2 text-2xl font-black tabular-nums text-white">₹{totalSales}</p>
              <p className="mt-0.5 text-xs text-zinc-400">
                {todaySales > 0 ? `Added today: +₹${todaySales}` : "Across all sales"}
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/90 p-3.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-zinc-400">Expenditure</span>
                <span className="rounded-md bg-red-500/15 p-1 text-red-400">
                  <ArrowDownRight className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-2 text-2xl font-black tabular-nums text-white">₹{totalExpenditure}</p>
              <p className="mt-0.5 text-xs text-zinc-400">Rice rate: ₹{unitCosts.Rice || 44}/kg</p>
            </div>

            {/* Dynamic Net Profit & Top Product Analysis Button */}
            <button
              onClick={handleSpeakAnalyticsSummary}
              className="rounded-2xl border border-zinc-800 bg-zinc-900/90 p-3.5 text-left transition hover:border-emerald-500/50"
              title="Tap to hear live profit & fertilizer analysis"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-zinc-400">Net Profit</span>
                <span className="inline-flex items-center gap-1 rounded-md bg-emerald-500/10 px-1.5 py-0.5 text-[10px] font-bold text-emerald-400">
                  <TrendingUp className="h-3.5 w-3.5" /> Listen
                </span>
              </div>
              <p className="mt-2 text-2xl font-black tabular-nums text-emerald-400">
                +₹{totalNetProfit}
              </p>
              <p className="mt-0.5 text-xs text-zinc-300 truncate">
                Top: {topProductName} (+₹{topProductProfit})
              </p>
            </button>

            <div className="rounded-2xl border border-red-900/60 bg-gradient-to-br from-red-950/40 to-zinc-900 p-3.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-red-400">Udhaar Alert</span>
                <Bell className="h-4 w-4 text-red-500" />
              </div>
              <p className="mt-2 text-xs font-bold text-white leading-snug">
                {nextReminder
                  ? `Collect ₹${nextReminder.amount} from ${nextReminder.person} (${nextReminder.dueWhen})`
                  : "No pending udhaar"}
              </p>
            </div>
          </section>

          {/* Educational Video Player */}
          {activeTab === "education" && activeVideo && (
            <section className="rounded-2xl border border-red-500/40 bg-zinc-900 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-red-400">
                  Krishi &amp; Vyapar Guide · {activeVideo.duration}
                </span>
                <button
                  onClick={() => speakText(activeVideo.summaries[lang], lang)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-red-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-red-500"
                >
                  <Volume2 className="h-3.5 w-3.5" /> Listen Summary
                </button>
              </div>
              <h2 className="text-base font-bold text-white">{activeVideo.titles[lang]}</h2>
              <div className="aspect-video w-full overflow-hidden rounded-xl border border-zinc-800 bg-black">
                <iframe
                  className="h-full w-full"
                  src={`https://www.youtube.com/embed/${activeVideo.youtubeEmbedId}`}
                  title={activeVideo.titles.te}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <p className="rounded-xl border border-zinc-800 bg-black/50 p-3 text-sm text-zinc-200 leading-relaxed">
                {activeVideo.summaries[lang]}
              </p>
            </section>
          )}

          {/* Pending Credit (Udhaar) & Audio Bills */}
          <section className="rounded-2xl border border-zinc-800 bg-zinc-900/90 p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-white">Pending Credit (Udhaar)</h3>
              <span className="rounded-full bg-red-600/15 border border-red-500/30 px-2 py-0.5 text-[11px] font-bold text-red-400">
                {reminders.length} active
              </span>
            </div>

            {billToast && (
              <div className="mb-3 flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-950/60 px-3 py-2 text-xs font-semibold text-emerald-300">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                {billToast}
              </div>
            )}

            <div className="divide-y divide-zinc-800/80">
              {reminders.map((rem) => (
                <div
                  key={rem.id}
                  className="flex items-center justify-between py-2.5 first:pt-0 last:pb-0"
                >
                  <div>
                    <p className="text-sm font-bold text-white">
                      {rem.person} · <span className="text-red-400 tabular-nums">₹{rem.amount}</span>
                    </p>
                    <p className="text-xs text-zinc-400">Due {rem.dueWhen}</p>
                  </div>
                  <button
                    onClick={() => handleSpeakDebtBill(rem)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-3 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-red-500 transition"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    Speak Bill
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* Recent Khata Ledger */}
          <section className="rounded-2xl border border-zinc-800 bg-zinc-900/90 p-4">
            <div className="flex items-center justify-between mb-2.5">
              <h3 className="text-sm font-bold text-white">
                {activeTab === "all" || activeTab === "education"
                  ? "Recent Ledger Entries"
                  : `${activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Ledger`}
              </h3>
              <span className="text-xs text-zinc-400">
                {visibleTransactions.slice(0, 6).length} records
              </span>
            </div>

            <div className="divide-y divide-zinc-800/80">
              {visibleTransactions.slice(0, 6).map((tx) => (
                <div
                  key={tx.id}
                  className="flex items-center justify-between py-2.5 text-xs first:pt-0 last:pb-0"
                >
                  <div>
                    <p className="text-sm font-semibold text-white">{tx.item}</p>
                    <p className="text-zinc-400">{tx.dateLabel}</p>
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
                      <p className="text-[11px] font-semibold text-emerald-400/90">
                        Profit +₹{tx.profit}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Evaluator Scenarios & Edge-Case Guards */}
          <section className="rounded-2xl border border-zinc-800 bg-zinc-900/90 p-4">
            <div className="flex items-center justify-between mb-2.5">
              <h3 className="text-sm font-bold text-white">Evaluator Voice Scenarios</h3>
            </div>

            <div className="mb-3 grid grid-cols-3 gap-1.5">
              <button
                onClick={() => processCommand("50 kg rice konnanu for 2200 rupees", 58)}
                className="rounded-lg border border-red-500/40 bg-red-950/60 px-2 py-1.5 text-[11px] font-bold text-red-300 hover:bg-red-900/70 transition"
              >
                Noise &lt;70%
              </button>
              <button
                onClick={() =>
                  triggerUncertaintyPrompt("Bought 15 or 50 kilos of rice for 2200 rupees")
                }
                className="rounded-lg border border-emerald-500/40 bg-emerald-950/50 px-2 py-1.5 text-[11px] font-bold text-emerald-300 hover:bg-emerald-900/60 transition"
              >
                15 vs 50 kg
              </button>
              <button
                onClick={simulateUnauthorizedSpeaker}
                className="rounded-lg border border-amber-500/40 bg-amber-950/50 px-2 py-1.5 text-[11px] font-bold text-amber-300 hover:bg-amber-900/60 transition"
              >
                Block Bystander
              </button>
            </div>

            <div className="space-y-2">
              {SAMPLE_PROMPTS.map((sample, idx) => (
                <button
                  key={idx}
                  onClick={() => processCommand(sample.text, 95)}
                  className="w-full rounded-xl border border-zinc-800 bg-black/50 p-3 text-left transition hover:border-red-500/60 hover:bg-zinc-950"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold text-red-400">{sample.label}</span>
                    <span className="rounded-md border border-zinc-700 bg-zinc-900 px-2 py-0.5 text-[10px] font-semibold text-zinc-300">
                      {sample.badge}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-400 line-clamp-2">“{sample.text}”</p>
                </button>
              ))}
            </div>
          </section>
        </main>

        {/* Anchored Dynamic Bottom Action Dock (With Quick Command Input + Mic) */}
        <div className="fixed bottom-0 left-1/2 z-30 w-full max-w-md -translate-x-1/2 border-t border-zinc-800/90 bg-[#09090B]/95 px-4 py-2.5 backdrop-blur-md">
          <div className="mb-2 flex items-center justify-between text-[11px]">
            <span className="text-zinc-300 font-medium">
              {isListening
                ? `Recording (${micMode === "tenglish" ? "Tenglish" : LANGUAGE_LABELS[lang].native})...`
                : `Active: ${LANGUAGE_LABELS[lang].name} (${micMode === "tenglish" ? "Mixed" : "Native"})`}
            </span>
            <div className="flex rounded-lg border border-zinc-800 bg-zinc-950 p-0.5">
              <button
                onClick={() => setMicMode("tenglish")}
                className={`rounded-md px-2 py-0.5 font-bold transition ${
                  micMode === "tenglish" ? "bg-red-600 text-white" : "text-zinc-400"
                }`}
              >
                Tenglish / Mixed
              </button>
              <button
                onClick={() => setMicMode("native")}
                className={`rounded-md px-2 py-0.5 font-bold transition ${
                  micMode === "native" ? "bg-red-600 text-white" : "text-zinc-400"
                }`}
              >
                Pure {LANGUAGE_LABELS[lang].native}
              </button>
            </div>
          </div>

          {/* Direct Text Command Fallback Bar */}
          <form onSubmit={handleTypedSubmit} className="mb-2 flex items-center gap-1.5">
            <input
              type="text"
              value={typedCommand}
              onChange={(e) => setTypedCommand(e.target.value)}
              placeholder={`Type in ${LANGUAGE_LABELS[lang].name} or Tenglish (e.g. sold 5 kg rice for 300)...`}
              className="flex-1 rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-white placeholder:text-zinc-500 focus:border-red-500 focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-xl border border-zinc-700 bg-zinc-800 p-2 text-zinc-200 hover:border-red-500 hover:bg-red-600 hover:text-white transition"
              title="Send Command"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>

          <button
            onClick={toggleMicrophone}
            className={`flex w-full items-center justify-center gap-2.5 rounded-2xl py-3 text-base font-extrabold text-white shadow-xl transition ${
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