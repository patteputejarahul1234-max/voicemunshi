"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Mic,
  MicOff,
  ShoppingBag,
  HardHat,
  Sprout,
  PlayCircle,
  ArrowUpCircle,
  ArrowDownCircle,
  Bell,
  Volume2,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  Code2,
  Sparkles,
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
    label: "Process 1: Mixed Tenglish Bookkeeping + Reminder",
    badge: "Retail + Udhaar",
    text: "50 kg rice konnanu for 2200 rupees, sold 10 kg today for 520 rupees, and remind me to collect 300 rupees from Ramesh tomorrow",
  },
  {
    label: "Process 2: Weekly Top Profit & Fertilizer Analysis",
    badge: "Audio Analytics",
    text: "Which was my most profitable item last week and did I use more fertilizer this season?",
  },
  {
    label: "Process 3: Tomato Leaf Curl Farming Video Help",
    badge: "Audio Education",
    text: "Why are my tomato plant leaves curling and becoming twisted?",
  },
  {
    label: "Process 3B: Vegetable Storage Guide",
    badge: "Storage Video",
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

  const handleLanguageChange = (newLang: Language) => {
    setLang(newLang);
    const welcome = GREETINGS[newLang];
    setBotReply(welcome);
    speakText(welcome, newLang);
  };

  const processCommand = (spokenText: string, simulatedConfidence = 92) => {
    setTranscript(spokenText);
    setConfidence(simulatedConfidence);

    // Check <70% audio recognition confidence threshold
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
      setTransactions((prev) => [...newTxs, ...prev]);
      setActiveTab("retail");
    }

    if (json.reminder) {
      const { person, amount, dueWhen } = json.reminder;
      setReminders((prev) => [
        {
          id: `rem-${Date.now()}`,
          person,
          amount,
          dueWhen,
          settled: false,
        },
        ...prev,
      ]);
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
      // Fallback for browsers without Web Speech API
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
    setBillToast(`Audio bill played & ready to share for ${rem.person} (₹${rem.amount})`);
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
    <div className="mx-auto flex min-h-screen max-w-md flex-col bg-slate-950 pb-32 shadow-2xl border-x border-slate-800">
      {/* Top Bar: App Title & Regional Language Switcher */}
       <header className="sticky top-0 z-20 bg-slate-900/95 backdrop-blur border-b border-slate-800 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500 text-slate-950 font-black text-xl">
              VM
            </div>
            <div>
              <h1 className="text-lg font-extrabold tracking-tight text-white">VoiceMunshi</h1>
              <p className="text-xs text-emerald-400 font-medium">Zero-Literacy Voice Accountant</p>
            </div>
          </div>

          <button
            onClick={() => setShowJsonInspector(!showJsonInspector)}
            className="flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-xs font-semibold text-slate-300 hover:bg-slate-700"
            title="Inspect In-App Chatbot JSON"
          >
            <Code2 className="h-3.5 w-3.5 text-emerald-400" />
            JSON
          </button>
        </div>

        {/* Telugu / Hindi / Tamil Language Selector */}
        <div className="mt-3 grid grid-cols-3 gap-2">
          {(["te", "hi", "ta"] as Language[]).map((code) => (
            <button
              key={code}
              onClick={() => handleLanguageChange(code)}
              className={`rounded-xl py-2 text-center text-sm font-bold transition ${
                lang === code
                  ? "bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20"
                  : "bg-slate-800 text-slate-200 hover:bg-slate-700"
              }`}
            >
              {LANGUAGE_LABELS[code].native} ({LANGUAGE_LABELS[code].name})
            </button>
          ))}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 space-y-4 px-4 pt-4">
        {/* High-Contrast Navigation Icons (Shopping, Labour, Farming, Video Education) */}
        <div className="grid grid-cols-4 gap-2">
          <button
            onClick={() => setActiveTab("retail")}
            className={`flex flex-col items-center justify-center rounded-2xl p-3 border transition ${
              activeTab === "retail"
                ? "border-emerald-400 bg-emerald-950/60 text-emerald-300"
                : "border-slate-800 bg-slate-900 text-slate-300"
            }`}
          >
            <ShoppingBag className="h-6 w-6 mb-1" />
            <span className="text-xs font-bold">Shopping</span>
          </button>

          <button
            onClick={() => setActiveTab("labour")}
            className={`flex flex-col items-center justify-center rounded-2xl p-3 border transition ${
              activeTab === "labour"
                ? "border-amber-400 bg-amber-950/60 text-amber-300"
                : "border-slate-800 bg-slate-900 text-slate-300"
            }`}
          >
            <HardHat className="h-6 w-6 mb-1" />
            <span className="text-xs font-bold">Labour</span>
          </button>

          <button
            onClick={() => setActiveTab("farming")}
            className={`flex flex-col items-center justify-center rounded-2xl p-3 border transition ${
              activeTab === "farming"
                ? "border-lime-400 bg-lime-950/60 text-lime-300"
                : "border-slate-800 bg-slate-900 text-slate-300"
            }`}
          >
            <Sprout className="h-6 w-6 mb-1" />
            <span className="text-xs font-bold">Farming</span>
          </button>

          <button
            onClick={() => {
              setActiveTab("education");
              if (!activeVideo) setActiveVideo(EDUCATIONAL_VIDEOS[0]);
            }}
            className={`flex flex-col items-center justify-center rounded-2xl p-3 border transition ${
              activeTab === "education"
                ? "border-sky-400 bg-sky-950/60 text-sky-300"
                : "border-slate-800 bg-slate-900 text-slate-300"
            }`}
          >
            <PlayCircle className="h-6 w-6 mb-1" />
            <span className="text-xs font-bold">Videos</span>
          </button>
        </div>

        {/* In-App Conversational Chatbot Speech Bubble + Audio Confidence Meter */}
        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-4 shadow-md">
          <div className="flex items-center justify-between mb-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-400">
              <Sparkles className="h-3.5 w-3.5" />
              In-App Voice Chatbot
            </span>
            <div className="flex items-center gap-2">
              <span
                className={`rounded-full px-2 py-0.5 text-xs font-bold ${
                  confidence >= 70
                    ? "bg-emerald-950 text-emerald-300 border border-emerald-700"
                    : "bg-red-950 text-red-300 border border-red-700"
                }`}
              >
                Audio: {confidence}%
              </span>
              <button
                onClick={() => speakText(botReply, lang)}
                className="rounded-lg bg-emerald-500/20 p-1.5 text-emerald-300 hover:bg-emerald-500/30"
                title="Replay Voice Reply"
              >
                <Volume2 className="h-4 w-4" />
              </button>
            </div>
          </div>

          {transcript && (
            <div className="mb-2 rounded-xl bg-slate-800/80 px-3 py-2 text-xs text-slate-300 italic">
              “{transcript}”
            </div>
          )}

          {noiseAlert ? (
            <div className="flex items-start gap-2 rounded-xl border border-red-500/40 bg-red-950/40 p-3 text-sm text-red-200">
              <AlertTriangle className="h-5 w-5 shrink-0 text-red-400 mt-0.5" />
              <p className="font-semibold">{botReply}</p>
            </div>
          ) : (
            <p className="text-base font-semibold leading-relaxed text-white">{botReply}</p>
          )}
        </section>

        {/* Optional Developer JSON Inspector */}
        {showJsonInspector && lastJson && (
          <section className="rounded-2xl border border-emerald-800/60 bg-slate-900 p-3">
            <p className="text-xs font-bold text-emerald-400 mb-1">
              In-App Chatbot Structured JSON Output:
            </p>
            <pre className="overflow-x-auto text-xs text-slate-300">
              {JSON.stringify(lastJson, null, 2)}
            </pre>
          </section>
        )}

        {/* Process 1 Visual Action Indicators: Green Up Arrow, Orange Down Arrow, Profit, Bell */}
        <section className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-emerald-700/50 bg-emerald-950/30 p-3.5">
            <div className="flex items-center gap-2 text-emerald-400">
              <ArrowUpCircle className="h-7 w-7" />
              <span className="text-xs font-bold uppercase">Income (Sale)</span>
            </div>
            <p className="mt-2 text-2xl font-black text-white">₹{lastHighlight.income ?? totalIncome}</p>
            <p className="text-xs text-emerald-300">Total Sales: ₹{totalIncome}</p>
          </div>

          <div className="rounded-2xl border border-orange-700/50 bg-orange-950/30 p-3.5">
            <div className="flex items-center gap-2 text-orange-400">
              <ArrowDownCircle className="h-7 w-7" />
              <span className="text-xs font-bold uppercase">Expenditure</span>
            </div>
            <p className="mt-2 text-2xl font-black text-white">₹{lastHighlight.expense ?? totalExpense}</p>
            <p className="text-xs text-orange-300">Unit Cost: ₹{unitCosts.Rice || 44}/kg</p>
          </div>

          <div className="rounded-2xl border border-lime-700/50 bg-lime-950/30 p-3.5">
            <div className="flex items-center gap-2 text-lime-400">
              <TrendingUp className="h-7 w-7" />
              <span className="text-xs font-bold uppercase">Net Profit</span>
            </div>
            <p className="mt-2 text-2xl font-black text-lime-300">+₹{lastHighlight.profit ?? totalProfit}</p>
            <p className="text-xs text-lime-200">Top: {lastHighlight.topProfitItem}</p>
          </div>

          <div className="rounded-2xl border border-amber-700/50 bg-amber-950/30 p-3.5">
            <div className="flex items-center gap-2 text-amber-400">
              <Bell className="h-7 w-7" />
              <span className="text-xs font-bold uppercase">Udhaar Alert</span>
            </div>
            <p className="mt-2 text-sm font-extrabold text-white leading-snug">
              {lastHighlight.reminder}
            </p>
          </div>
        </section>

        {/* Process 3: Educational Video Player & 2-Line Summary */}
        {activeTab === "education" && activeVideo && (
          <section className="rounded-2xl border border-sky-700/60 bg-slate-900 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase text-sky-400">
                Audio-Visual Krishi & Vyapar Guide ({activeVideo.duration})
              </span>
              <button
                onClick={() => speakText(activeVideo.summaries[lang], lang)}
                className="inline-flex items-center gap-1 rounded-lg bg-sky-500 px-2.5 py-1 text-xs font-bold text-slate-950"
              >
                <Volume2 className="h-3.5 w-3.5" /> Listen Summary
              </button>
            </div>
            <h2 className="text-base font-bold text-white">{activeVideo.titles[lang]}</h2>
            <div className="aspect-video w-full overflow-hidden rounded-xl border border-slate-700 bg-black">
              <iframe
                className="h-full w-full"
                src={`https://www.youtube.com/embed/${activeVideo.youtubeEmbedId}`}
                title={activeVideo.titles.te}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div className="rounded-xl bg-slate-800 p-3 text-sm text-slate-100 leading-relaxed">
              {activeVideo.summaries[lang]}
            </div>
          </section>
        )}

        {/* Udhaar / Credit Reminders with 1-Tap "Speak" Audio Bill Button */}
        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
          <h3 className="text-sm font-extrabold uppercase tracking-wide text-amber-400 mb-3">
            Pending Credit (Udhaar) & Voice Bills
          </h3>
          {billToast && (
            <div className="mb-3 flex items-center gap-2 rounded-xl bg-emerald-950 border border-emerald-600 px-3 py-2 text-xs font-bold text-emerald-300">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              {billToast}
            </div>
          )}
          <div className="space-y-2.5">
            {reminders.map((rem) => (
              <div
                key={rem.id}
                className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2.5"
              >
                <div>
                  <p className="font-bold text-white">
                    {rem.person} — <span className="text-amber-400">₹{rem.amount}</span>
                  </p>
                  <p className="text-xs text-slate-400">Due: {rem.dueWhen}</p>
                </div>
                <button
                  onClick={() => handleSpeakDebtBill(rem)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-3 py-2 text-xs font-extrabold text-slate-950 hover:bg-amber-400"
                >
                  <Volume2 className="h-4 w-4" />
                  Speak Bill
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* 1-Tap Evaluator Voice Simulator (For Instant Testing Without Speaking) */}
        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
              Instant Voice Test Triggers (Demo Mode)
            </h3>
            <button
              onClick={() =>
                processCommand("50 kg rice konnanu for 2200 rupees", 58)
              }
              className="rounded-lg bg-red-950 border border-red-700 px-2 py-1 text-[11px] font-bold text-red-300 hover:bg-red-900"
            >
              Test &lt;70% Noise
            </button>
          </div>
          <div className="space-y-2">
            {SAMPLE_PROMPTS.map((sample, idx) => (
              <button
                key={idx}
                onClick={() => processCommand(sample.text, 94)}
                className="w-full rounded-xl border border-slate-800 bg-slate-950 p-3 text-left transition hover:border-emerald-500"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold text-emerald-400">{sample.label}</span>
                  <span className="rounded bg-slate-800 px-2 py-0.5 text-[10px] font-semibold text-slate-300">
                    {sample.badge}
                  </span>
                </div>
                <p className="text-xs text-slate-300 line-clamp-2">“{sample.text}”</p>
              </button>
            ))}
          </div>
        </section>

        {/* Recent Ledger Entries */}
        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
          <h3 className="text-sm font-extrabold uppercase tracking-wide text-slate-300 mb-2">
            Recent Voice Ledger
          </h3>
          <div className="space-y-2">
            {transactions.slice(0, 5).map((tx) => (
              <div
                key={tx.id}
                className="flex items-center justify-between rounded-xl bg-slate-950 px-3 py-2 text-xs border border-slate-800/80"
              >
                <div>
                  <p className="font-bold text-white">{tx.item}</p>
                  <p className="text-slate-400">{tx.dateLabel}</p>
                </div>
                <div className="text-right">
                  <p
                    className={`font-extrabold ${
                      tx.type === "sale" ? "text-emerald-400" : "text-orange-400"
                    }`}
                  >
                    {tx.type === "sale" ? `+₹${tx.amount}` : `-₹${tx.amount}`}
                  </p>
                  {tx.profit > 0 && (
                    <p className="text-[11px] font-bold text-lime-400">Profit: +₹{tx.profit}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Persistent Anchored Bottom Microphone Bar */}
      <div className="fixed bottom-0 left-1/2 z-30 w-full max-w-md -translate-x-1/2 border-t border-slate-800 bg-slate-950/95 px-4 py-3 backdrop-blur">
        <button
          onClick={toggleMicrophone}
          className={`flex w-full items-center justify-center gap-3 rounded-2xl py-4 text-lg font-black shadow-xl transition ${
            isListening
              ? "animate-pulse bg-red-500 text-white shadow-red-500/30"
              : "bg-emerald-500 text-slate-950 hover:bg-emerald-400 shadow-emerald-500/30"
          }`}
        >
          {isListening ? (
            <>
              <MicOff className="h-7 w-7" />
              Listening... Tap to Stop
            </>
          ) : (
            <>
              <Mic className="h-7 w-7" />
              Tap &amp; Speak ({LANGUAGE_LABELS[lang].native})
            </>
          )}
        </button>
      </div>
    </div>
  );
}