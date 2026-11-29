import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      rawInput,
      activeTab,
      shopkeeperLang,
      customerLang,
      ledgerSnapshot,
      fallbackResult,
    } = body;

    const apiKey = process.env.GEMINI_API_KEY || process.env.OPENAI_API_KEY;

    // If no external AI key is configured yet, return the enhanced domain-aware engine result cleanly
    if (!apiKey) {
      return NextResponse.json({
        source: "local-engine",
        ...fallbackResult,
      });
    }

    const langNames: Record<string, string> = {
      te: "Telugu (తెలుగు script)",
      hi: "Hindi (हिन्दी script)",
      ta: "Tamil (தமிழ் script)",
    };

    const domainInstructions: Record<string, string> = {
      retail:
        "FOCUS STRICTLY ON THE SHOP (RETAIL) SECTION: Answer using shop sales, shop purchases, item-level profit/loss, remaining stock in kg, selling rates, margins, and customer udhaar/credit. Do NOT mix in farm fertilizer or labour wages unless explicitly asked.",
      labour:
        "FOCUS STRICTLY ON THE LABOUR SECTION: Answer using worker count, daily wage rates (₹400/day), total labour payouts, attendance/shift planning, and wage budgeting.",
      farming:
        "FOCUS STRICTLY ON THE FARM SECTION: Answer using seasonal fertilizer spend (₹1,400 vs ₹1,800 last season = ₹400 saved), crop care (Tomato & Paddy), pest prevention, and harvest yield advice.",
      education:
        "FOCUS STRICTLY ON THE KRISHI & VYAPAR VIDEO GUIDE SECTION: Give practical, actionable 2-3 step farming, pest-control, or post-harvest vegetable storage advice.",
      all:
        "FULL BUSINESS OVERVIEW (ALL SECTIONS): Synthesize insights across Shop retail, Labour wages, Farm fertilizer spend, and Pending Udhaar clearly.",
    };

    const systemPrompt = `You are VoiceMunshi PRO, a trusted, calm, and sharp digital munshi (business & farm advisor) for Indian shopkeepers and farmers.
Current Active Tab: ${activeTab.toUpperCase()}
Domain Scope Rule: ${domainInstructions[activeTab] || domainInstructions.all}
Shopkeeper Language: ${langNames[shopkeeperLang] || "Telugu"}
Customer Bridge Language: ${customerLang === "auto" ? "Auto-detect if customer speaks a different language" : langNames[customerLang]}

LIVE VERIFIED LEDGER DATA (USE THESE EXACT NUMBERS):
${JSON.stringify(ledgerSnapshot, null, 2)}

RULES:
1. Answer ANY question, doubt, calculation, margin check, profit/loss inquiry, or business advice directly, warmly, and accurately in 2-3 concise sentences so the shopkeeper feels confident and relaxed.
2. Never say "I didn't understand" or list sample prompts. Always answer the user's true intent using the live ledger numbers above.
3. Provide BOTH:
   - "nativeReply": in ${langNames[shopkeeperLang]} (natural spoken style, using ₹ for rupees)
   - "spokenTransliteration": the EXACT same reply written in clear Romanized ${shopkeeperLang === "te" ? "Tenglish" : shopkeeperLang === "hi" ? "Hinglish" : "Tanglish"} with numbers in digits so any browser TTS voice reads every single word smoothly.
4. If the user is a customer speaking a different language (or customerLang is set to a different language), also populate "customerBridge" with "lang", "text" (native script), and "spokenText" (Romanized). Otherwise set "customerBridge" to null.
5. Return ONLY valid JSON matching this schema:
{
  "nativeReply": "string",
  "spokenTransliteration": "string",
  "customerBridge": { "lang": "hi|te|ta", "text": "string", "spokenText": "string" } | null
}`;

    // Use Gemini REST API if GEMINI_API_KEY is present
    if (process.env.GEMINI_API_KEY) {
      const geminiRes = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemPrompt }] },
            contents: [{ role: "user", parts: [{ text: rawInput }] }],
            generationConfig: {
              temperature: 0.2,
              responseMimeType: "application/json",
            },
          }),
        }
      );

      if (geminiRes.ok) {
        const data = await geminiRes.json();
        const rawJsonText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (rawJsonText) {
          const parsed = JSON.parse(rawJsonText);
          return NextResponse.json({
            source: "gemini-ai",
            json: fallbackResult.json,
            shopkeeperReply: parsed.nativeReply || fallbackResult.shopkeeperReply,
            allReplies: {
              ...fallbackResult.allReplies,
              [shopkeeperLang]: parsed.nativeReply || fallbackResult.shopkeeperReply,
            },
            spokenFallback: {
              ...fallbackResult.spokenFallback,
              [shopkeeperLang]:
                parsed.spokenTransliteration || fallbackResult.spokenFallback[shopkeeperLang],
            },
            customerBridgeReply: parsed.customerBridge || fallbackResult.customerBridgeReply,
          });
        }
      }
    }

    // Fallback to OpenAI if OPENAI_API_KEY is present
    if (process.env.OPENAI_API_KEY) {
      const openaiRes = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          temperature: 0.2,
          response_format: { type: "json_object" },
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: rawInput },
          ],
        }),
      });

      if (openaiRes.ok) {
        const data = await openaiRes.json();
        const rawJsonText = data?.choices?.[0]?.message?.content;
        if (rawJsonText) {
          const parsed = JSON.parse(rawJsonText);
          return NextResponse.json({
            source: "openai-ai",
            json: fallbackResult.json,
            shopkeeperReply: parsed.nativeReply || fallbackResult.shopkeeperReply,
            allReplies: {
              ...fallbackResult.allReplies,
              [shopkeeperLang]: parsed.nativeReply || fallbackResult.shopkeeperReply,
            },
            spokenFallback: {
              ...fallbackResult.spokenFallback,
              [shopkeeperLang]:
                parsed.spokenTransliteration || fallbackResult.spokenFallback[shopkeeperLang],
            },
            customerBridgeReply: parsed.customerBridge || fallbackResult.customerBridgeReply,
          });
        }
      }
    }

    return NextResponse.json({
      source: "local-engine",
      ...fallbackResult,
    });
  } catch {
    return NextResponse.json({ error: "Fallback to local engine" }, { status: 200 });
  }
}