import { FoodAnalysis } from "../types";

const GEMINI_API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY;
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`;

// API anahtarı girilmediyse uygulamanın hata vermemesi için örnek veri
function getDemoAnalysis(foodName: string): FoodAnalysis {
  return {
    id: Date.now().toString(),
    foodName: foodName || "Izgara Tavuk ve Pilav",
    servingSize: "1 porsiyon (yaklaşık 250g)",
    macros: {
      calories: 410,
      protein: 38,
      carbs: 42,
      fat: 8,
      fiber: 2,
    },
    bodyEffects: [
      "Kas liflerinin onarımı için yüksek biyoyararlanımlı amino asit sağlar.",
      "Orta-hızlı sindirilen karbonhidrat ile boşalan glikojen depolarını doldurur.",
      "Düşük yağ oranı sayesinde mideyi yormadan 2-3 saat içinde sindirilir.",
    ],
    healthBenefits: [
      "Antrenman sonrası kas gelişimini ve toparlanmayı hızlandırır.",
      "Uzun süre dengeli tokluk hissi vererek kan şekerini stabil tutar.",
    ],
    idealTiming:
      "Antrenmandan sonraki ilk 1-2 saat içinde veya gün ortası ana öğün olarak tüketilmesi en verimlidir.",
    warnings: [
      "Demo Modu: Gerçek yapay zeka analizi için .env dosyasına Gemini API anahtarını ekle.",
    ],
    analyzedAt: new Date().toISOString(),
  };
}

export async function analyzeFood(params: {
  text?: string;
  imageBase64?: string;
}): Promise<FoodAnalysis> {
  // Anahtar yoksa veya değiştirilmediyse direkt demo verisi dön
  if (!GEMINI_API_KEY || GEMINI_API_KEY.includes("BURAYA_")) {
    await new Promise((resolve) => setTimeout(resolve, 1000)); // Gerçekçi bekleme hissi
    return getDemoAnalysis(params.text || "Taratılan Besin");
  }

  const prompt = `
Sen uzman bir beslenme ve spor fizyolojisi asistanısın.
Kullanıcının verdiği besini analiz et ve SADECE geçerli bir JSON nesnesi döndür. Başka hiçbir açıklama, markdown veya \`\`\`json etiketi yazma.

İstenen JSON formatı:
{
  "foodName": "Besinin Türkçe adı",
  "servingSize": "Tahmini porsiyon (örn: 1 kase / 200g)",
  "macros": {
    "calories": 0,
    "protein": 0,
    "carbs": 0,
    "fat": 0,
    "fiber": 0
  },
  "bodyEffects": [
    "Bu besini yedikten sonra vücutta oluşacak fizyolojik etki 1",
    "Vücutta oluşacak etki 2"
  ],
  "healthBenefits": [
    "Nelere iyi gelir 1",
    "Nelere iyi gelir 2"
  ],
  "idealTiming": "Ne zaman, günün hangi saatinde veya hangi aktivite öncesi/sonrası tüketilmeli?",
  "warnings": [
    "Varsa şeker, sodyum, alerjen veya geç saatte tüketim uyarısı (yoksa boş dizi [])"
  ]
}
${params.text ? `Kullanıcının yazdığı besin: ${params.text}` : "Fotoğraftaki besini tanı ve analiz et."}
`;

  // İsteğe metin ve (varsa) fotoğrafı ekle
  const parts: any[] = [{ text: prompt }];
  if (params.imageBase64) {
    parts.push({
      inline_data: {
        mime_type: "image/jpeg",
        data: params.imageBase64,
      },
    });
  }

  const response = await fetch(GEMINI_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts }],
      generationConfig: {
        responseMimeType: "application/json",
      },
    }),
  });

  if (!response.ok) {
    throw new Error(`API Hatası (${response.status}): İstek başarısız oldu.`);
  }

  const data = await response.json();
  const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;

  if (!rawText) {
    throw new Error("Yapay zekadan boş yanıt döndü.");
  }

  // Olası markdown kalıntılarını temizle ve JSON'a çevir
  const cleanJson = rawText.replace(/```json|```/g, "").trim();
  const parsed = JSON.parse(cleanJson);

  return {
    id: Date.now().toString(),
    foodName: parsed.foodName || "Bilinmeyen Besin",
    servingSize: parsed.servingSize || "1 porsiyon",
    macros: {
      calories: Number(parsed.macros?.calories) || 0,
      protein: Number(parsed.macros?.protein) || 0,
      carbs: Number(parsed.macros?.carbs) || 0,
      fat: Number(parsed.macros?.fat) || 0,
      fiber: Number(parsed.macros?.fiber) || 0,
    },
    bodyEffects: Array.isArray(parsed.bodyEffects) ? parsed.bodyEffects : [],
    healthBenefits: Array.isArray(parsed.healthBenefits)
      ? parsed.healthBenefits
      : [],
    idealTiming:
      parsed.idealTiming || "Günün dengeli bir öğününde tüketilebilir.",
    warnings: Array.isArray(parsed.warnings) ? parsed.warnings : [],
    analyzedAt: new Date().toISOString(),
  };
}
