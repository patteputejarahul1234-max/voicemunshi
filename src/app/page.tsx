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
  Code2,
  RotateCcw,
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
  ParsedIntentJSON,
  parseVoiceCommand,
} from "@/lib/voiceEngine";

const SAMPLE_PROMPTS = [
  {
    label: "Record Purchase, Sale & Udhaar Reminder",
    badge: "Shopkeeping",
    text: "50 kg rice konnanu for 2200 rupees, sold 10 kg today for 520 rupees, and remind me to collect 300 rupees from Ramesh tomorrow",
  },
  {
    label: "Ask Weekly Profit & Fertilizer Usage",
    badge: "Analytics",
    text: "Which was my most profitable item last week and did I use more fertilizer this season?",
  },
  {
    label: "Ask About Tomato Leaf Curl Disease",
    badge: "Crop Help",
    text: "Why are my tomato plant leaves curling and becoming twisted?",
  },
  {
    label: "Ask How to Store Fresh Vegetables",
    badge: "Storage",
    text: "How to store vegetables so they do not spoil quickly?",
  },
];

export default function VoiceMunshiApp() {
  const [lang, setLang] = useState<Language>("te");
  const [activeTab, setActiveTab] = useState<"retail" | "labour" | "farming" | "education">("retail");
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [botReply, setBotReply] = useState(GREETINGS.te);
  const [confidence, setConfidence] = useState<number>(94);
  const [noiseAlert, setNoiseAlert] = useState(false);
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [reminders, setReminders] = useState<UdhaarReminder[]>(INITIAL_REMINDERS);
  const [unitCosts, setUnitCosts] = useState<Record<string, number>>({ Rice: 44, Tomato: 24 });
  const [lastHighlight, setLastHighlight] = useState<{
    income?: number;
    expense?: number;
    profit?: number;
    reminder?: string;
    topProfitItem?: string;
  }>({
    income: 520,
    expense: 2200,
    profit: 80,
    reminder: "Collect ₹300 from Ramesh tomorrow",
    topProfitItem: "Rice (₹640 profit)",
  });
  const [activeVideo, setActiveVideo] = useState<EducationalVideo | null>(null);
  const [lastJson, setLastJson] = useState<ParsedIntentJSON | null>(null);
  const [showJsonInspector, setShowJsonInspector] = useState(false);
  const [billToast, setBillToast] = useState<string | null>(null);

  const recognitionRef = useRef<any>(null);

  const speakText = (text: string, targetLang: Language = lang) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = LANGUAGE_LABELS[targetLang].ttsCode;
    utterance.rate = 0.95;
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
      // Ignore audio context block if not yet interacted
    }
  };

  const handleResetDemo = () => {
    setTransactions(INITIAL_TRANSACTIONS);
    setReminders(INITIAL_REMINDERS);
    setTranscript("");
    setNoiseAlert(false);
    setConfidence(94);
    setBotReply(GREETINGS[lang]);
    setLastHighlight({
      income: 520,
      expense: 2200,
      profit: 80,
      reminder: "Collect ₹300 from Ramesh tomorrow",
      topProfitItem: "Rice (₹640 profit)",
    });
  };

  const handleLanguageChange = (newLang: Language) => {
    setLang(newLang);
    const welcome = GREETINGS[newLang];
    setBotReply(welcome);
    speakText(welcome, newLang);
  };

  const processCommand = (spokenText: string, simulatedConfidence = 92) => {
    setTranscript(spokenText);
    setConfidence(simulatedConfidence);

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
    const { json, reply } = parseVoiceCommand(spokenText, unitCosts);
    setLastJson(json);

    const newTxs: Transaction[] = [];
    const updatedHighlight = { ...lastHighlight };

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
        dateLabel: "Just Now",
      });
      updatedHighlight.expense = amount;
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
        dateLabel: "Just Now",
      });
      updatedHighlight.income = amount;
      updatedHighlight.profit = profit;
    }

    if (newTxs.length > 0) {
      // Deduplicate identical "Just Now" demo entries so repeated clicks stay clean
      setTransactions((prev) => {
        const filtered = prev.filter(
          (existing) =>
            !newTxs.some(
              (n) =>
                existing.dateLabel === "Just Now" &&
                existing.item === n.item &&
                existing.type === n.type
            )
        );
        return [...newTxs, ...filtered];
      });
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
      updatedHighlight.reminder = `Collect ₹${amount} from ${person} (${dueWhen})`;
    }

    if (json.analyticsQuery) {
      updatedHighlight.topProfitItem = "Rice (₹640 profit)";
    }

    if (json.videoQuery) {
      const matched =
        EDUCATIONAL_VIDEOS.find((v) =>
          v.topicKeywords.some((kw) => json.videoQuery!.includes(kw))
        ) || EDUCATIONAL_VIDEOS[0];
      setActiveVideo(matched);
      setActiveTab("education");
    }

    setLastHighlight(updatedHighlight);
    const chosenReply = reply[lang];
    setBotReply(chosenReply);
    speakText(chosenReply, lang);
  };

  const toggleMicrophone = () => {
    if (typeof window === "undefined") return;
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      processCommand(SAMPLE_PROMPTS[0].text, 95);
      return;
    }

    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = LANGUAGE_LABELS[lang].ttsCode;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onerror = () => {
      setIsListening(false);
      processCommand(SAMPLE_PROMPTS[0].text, 94);
    };
    recognition.onresult = (event: any) => {
      const result = event.results[0][0];
      const spoken = result.transcript;
      const conf = result.confidence ? Math.round(result.confidence * 100) : 91;
      processCommand(spoken, conf);
    };

    recognitionRef.current = recognition;
    recognition.start();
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
    };
  }, []);

  const totalIncome = transactions
    .filter((t) => t.type === "sale")
    .reduce((acc, t) => acc + t.amount, 0);
  const totalExpense = transactions
    .filter((t) => t.type !== "sale")
    .reduce((acc, t) => acc + t.amount, 0);
  const totalProfit = transactions
    .filter((t) => t.type === "sale")
    .reduce((acc, t) => acc + t.profit, 0);

  return (
    <div className="mx-auto flex min-h-screen max-w-md flex-col bg-[#FAF8F5] text-[#1C1917] pb-32 sm:my-4 sm:min-h-[calc(100vh-2rem)] sm:rounded-3xl sm:border sm:border-stone-200 sm:shadow-sm">
      {/* Top Bar: Bahi-Khata Header & Language Switcher */}
      <header className="sticky top-0 z-20 bg-[#FAF8F5]/95 backdrop-blur border-b border-stone-200/90 px-4 py-3.5 sm:rounded-t-3xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-700 text-white font-bold text-base tracking-tight">
              VM
            </div>
            <div>
              <h1 className="text-base font-bold tracking-tight text-stone-900">VoiceMunshi</h1>
              <p className="text-xs text-stone-500">Voice Bookkeeping &amp; Khata</p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={handleResetDemo}
              className="flex items-center gap-1 rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 text-xs font-medium text-stone-600 hover:bg-stone-100"
              title="Reset Demo Data"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
            <button
              onClick={() => setShowJsonInspector(!showJsonInspector)}
              className={`flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition ${
                showJsonInspector
                  ? "border-emerald-700 bg-emerald-50 text-emerald-800"
                  : "border-stone-200 bg-white text-stone-600 hover:bg-stone-100"
              }`}
              title="Inspect Structured Intent JSON"
            >
              <Code2 className="h-3.5 w-3.5" />
              JSON
            </button>
          </div>
        </div>

        {/* Regional Language Segmented Switcher */}
        <div className="mt-3 grid grid-cols-3 gap-1.5 rounded-xl bg-stone-200/70 p-1">
          {(["te", "hi", "ta"] as Language[]).map((code) => (
            <button
              key={code}
              onClick={() => handleLanguageChange(code)}
              className={`rounded-lg py-1.5 text-center text-xs font-semibold transition ${
                lang === code
                  ? "bg-white text-emerald-800 shadow-xs"
                  : "text-stone-600 hover:text-stone-900"
              }`}
            >
              {LANGUAGE_LABELS[code].native} · {LANGUAGE_LABELS[code].name}
            </button>
          ))}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 space-y-4 px-4 pt-4">
        {/* Clean Category Navigation */}
        <div className="grid grid-cols-4 gap-2">
          {[
            { id: "retail", label: "Shop", icon: ShoppingBag },
            { id: "labour", label: "Labour", icon: HardHat },
            { id: "farming", label: "Farming", icon: Sprout },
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
                className={`flex flex-col items-center justify-center rounded-xl py-2.5 px-2 border text-xs font-semibold transition ${
                  isActive
                    ? "border-emerald-700 bg-emerald-700 text-white"
                    : "border-stone-200 bg-white text-stone-700 hover:bg-stone-50"
                }`}
              >
                <Icon className="h-5 w-5 mb-1" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Voice Assistant Card */}
        <section className="rounded-2xl border border-stone-200 bg-white p-4">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-xs font-semibold text-stone-500">Voice Assistant</span>
            <div className="flex items-center gap-2">
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                  confidence >= 70
                    ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                    : "bg-red-50 text-red-700 border border-red-200"
                }`}
              >
                Clarity {confidence}%
              </span>
              <button
                onClick={() => speakText(botReply, lang)}
                className="rounded-lg border border-stone-200 bg-stone-50 p-1.5 text-stone-700 hover:bg-stone-100"
                title="Replay Voice Reply"
              >
                <Volume2 className="h-4 w-4" />
              </button>
            </div>
          </div>

          {transcript && (
            <div className="mb-2.5 rounded-xl bg-stone-100 px-3 py-2 text-xs text-stone-600">
              “{transcript}”
            </div>
          )}

          {noiseAlert ? (
            <div className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-900">
              <AlertTriangle className="h-5 w-5 shrink-0 text-red-600 mt-0.5" />
              <p className="font-medium leading-relaxed">{botReply}</p>
            </div>
          ) : (
            <p className="text-[15px] font-semibold leading-relaxed text-stone-900">{botReply}</p>
          )}
        </section>

        {/* Optional Developer JSON Inspector */}
        {showJsonInspector && (
          <section className="rounded-2xl border border-stone-200 bg-stone-900 p-3.5 text-stone-100">
            <p className="text-xs font-medium text-emerald-400 mb-1.5">
              Structured Intent Output (JSON)
            </p>
            <pre className="overflow-x-auto text-xs text-stone-300">
              {JSON.stringify(
                lastJson ?? { status: "Ready — tap any voice example or speak to inspect JSON" },
                null,
                2
              )}
            </pre>
          </section>
        )}

        {/* Khata Summary Strip (Unified Palette: Emerald for Income/Profit, Amber/Terracotta for Expense/Udhaar) */}
        <section className="grid grid-cols-2 gap-2.5">
          <div className="rounded-2xl border border-stone-200 bg-white p-3.5">
            <div className="flex items-center justify-between text-emerald-700">
              <span className="text-xs font-medium text-stone-500">Today’s Sale</span>
              <ArrowUpRight className="h-4 w-4" />
            </div>
            <p className="mt-1.5 text-2xl font-bold tabular-nums text-stone-900">
              ₹{lastHighlight.income ?? totalIncome}
            </p>
            <p className="mt-0.5 text-xs text-stone-500">Total sales: ₹{totalIncome}</p>
          </div>

          <div className="rounded-2xl border border-stone-200 bg-white p-3.5">
            <div className="flex items-center justify-between text-amber-700">
              <span className="text-xs font-medium text-stone-500">Expenditure</span>
              <ArrowDownRight className="h-4 w-4" />
            </div>
            <p className="mt-1.5 text-2xl font-bold tabular-nums text-stone-900">
              ₹{lastHighlight.expense ?? totalExpense}
            </p>
            <p className="mt-0.5 text-xs text-stone-500">Rice cost: ₹{unitCosts.Rice || 44}/kg</p>
          </div>

          <div className="rounded-2xl border border-stone-200 bg-white p-3.5">
            <div className="flex items-center justify-between text-emerald-700">
              <span className="text-xs font-medium text-stone-500">Net Profit</span>
              <TrendingUp className="h-4 w-4" />
            </div>
            <p className="mt-1.5 text-2xl font-bold tabular-nums text-emerald-700">
              +₹{lastHighlight.profit ?? totalProfit}
            </p>
            <p className="mt-0.5 text-xs text-stone-500 truncate">Top: {lastHighlight.topProfitItem}</p>
          </div>

          <div className="rounded-2xl border border-amber-200/80 bg-amber-50/70 p-3.5">
            <div className="flex items-center justify-between text-amber-800">
              <span className="text-xs font-medium text-amber-800">Next Reminder</span>
              <Bell className="h-4 w-4" />
            </div>
            <p className="mt-1.5 text-xs font-semibold text-stone-900 leading-snug">
              {lastHighlight.reminder}
            </p>
          </div>
        </section>

        {/* Educational Video Player */}
        {activeTab === "education" && activeVideo && (
          <section className="rounded-2xl border border-stone-200 bg-white p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-stone-500">
                Krishi &amp; Vyapar Guide · {activeVideo.duration}
              </span>
              <button
                onClick={() => speakText(activeVideo.summaries[lang], lang)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-800"
              >
                <Volume2 className="h-3.5 w-3.5" /> Listen Summary
              </button>
            </div>
            <h2 className="text-base font-bold text-stone-900">{activeVideo.titles[lang]}</h2>
            <div className="aspect-video w-full overflow-hidden rounded-xl border border-stone-200 bg-stone-950">
              <iframe
                className="h-full w-full"
                src={`https://www.youtube.com/embed/${activeVideo.youtubeEmbedId}`}
                title={activeVideo.titles.te}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <p className="rounded-xl bg-stone-100 p-3 text-sm text-stone-800 leading-relaxed">
              {activeVideo.summaries[lang]}
            </p>
          </section>
        )}

        {/* Pending Credit (Udhaar) & Audio Bills */}
        <section className="rounded-2xl border border-stone-200 bg-white p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-stone-900">Pending Credit (Udhaar)</h3>
            <span className="text-xs text-stone-500">{reminders.length} due</span>
          </div>

          {billToast && (
            <div className="mb-3 flex items-center gap-2 rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs font-medium text-emerald-900">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" />
              {billToast}
            </div>
          )}

          <div className="divide-y divide-stone-100">
            {reminders.map((rem) => (
              <div
                key={rem.id}
                className="flex items-center justify-between py-2.5 first:pt-0 last:pb-0"
              >
                <div>
                  <p className="text-sm font-semibold text-stone-900">
                    {rem.person} · <span className="text-amber-700 tabular-nums">₹{rem.amount}</span>
                  </p>
                  <p className="text-xs text-stone-500">Due {rem.dueWhen}</p>
                </div>
                <button
                  onClick={() => handleSpeakDebtBill(rem)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-900 hover:bg-amber-100"
                >
                  <Volume2 className="h-3.5 w-3.5 text-amber-700" />
                  Speak Bill
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Recent Khata Ledger */}
        <section className="rounded-2xl border border-stone-200 bg-white p-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-bold text-stone-900">Recent Khata Entries</h3>
            <span className="text-xs text-stone-500">Latest 5</span>
          </div>
          <div className="divide-y divide-stone-100">
            {transactions.slice(0, 5).map((tx) => (
              <div
                key={tx.id}
                className="flex items-center justify-between py-2.5 text-xs first:pt-0 last:pb-0"
              >
                <div>
                  <p className="text-sm font-semibold text-stone-900">{tx.item}</p>
                  <p className="text-stone-500">{tx.dateLabel}</p>
                </div>
                <div className="text-right tabular-nums">
                  <p
                    className={`text-sm font-bold ${
                      tx.type === "sale" ? "text-emerald-700" : "text-amber-800"
                    }`}
                  >
                    {tx.type === "sale" ? `+₹${tx.amount}` : `-₹${tx.amount}`}
                  </p>
                  {tx.profit > 0 && (
                    <p className="text-[11px] font-medium text-emerald-600">
                      Profit +₹{tx.profit}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Try a Voice Example */}
        <section className="rounded-2xl border border-stone-200 bg-white p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-stone-900">Try a Voice Example</h3>
            <button
              onClick={() => processCommand("50 kg rice konnanu for 2200 rupees", 58)}
              className="rounded-lg border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-medium text-red-700 hover:bg-red-100"
            >
              Simulate Noise
            </button>
          </div>
          <div className="space-y-2">
            {SAMPLE_PROMPTS.map((sample, idx) => (
              <button
                key={idx}
                onClick={() => processCommand(sample.text, 94)}
                className="w-full rounded-xl border border-stone-200 bg-stone-50/70 p-3 text-left transition hover:border-emerald-600 hover:bg-white"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-semibold text-emerald-800">{sample.label}</span>
                  <span className="rounded-md bg-stone-200/80 px-2 py-0.5 text-[11px] font-medium text-stone-700">
                    {sample.badge}
                  </span>
                </div>
                <p className="text-xs text-stone-600 line-clamp-2">“{sample.text}”</p>
              </button>
            ))}
          </div>
        </section>
      </main>

      {/* Anchored Bottom Voice Bar */}
      <div className="fixed bottom-0 left-1/2 z-30 w-full max-w-md -translate-x-1/2 border-t border-stone-200 bg-[#FAF8F5]/95 px-4 py-3 backdrop-blur">
        <button
          onClick={toggleMicrophone}
          className={`flex w-full items-center justify-center gap-2.5 rounded-2xl py-3.5 text-base font-bold text-white shadow-sm transition ${
            isListening
              ? "animate-pulse bg-red-600"
              : "bg-emerald-700 hover:bg-emerald-800 active:scale-[0.99]"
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
  );
}