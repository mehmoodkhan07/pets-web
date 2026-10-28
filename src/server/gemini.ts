/**
 * Server-side AI Search Assistant using @google/genai (Gemini 3.8 Flash)
 * Translates English, Urdu, and Roman Urdu voice & text inputs into structured marketplace filters.
 */

import { GoogleGenAI, Type } from '@google/genai';

const apiKey = process.env.GEMINI_API_KEY || '';

const ai = apiKey
  ? new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    })
  : null;

export interface VoiceSearchIntent {
  intent: 'search_listings' | 'filter_listings' | 'browse_category' | 'unknown';
  species?: string[];
  categoryKey?: string;
  minPrice?: number;
  maxPrice?: number;
  city?: string;
  breed?: string;
  sex?: 'male' | 'female' | 'pair' | 'chick';
  verifiedOnly?: boolean;
  sort?: 'relevant' | 'newest' | 'price_asc' | 'price_desc';
  friendlyExplanationEn: string;
  friendlyExplanationUr: string;
}

export async function parseVoiceQuery(query: string, language: string = 'ur'): Promise<VoiceSearchIntent> {
  const cleanQuery = (query || '').trim();
  if (!cleanQuery) {
    return {
      intent: 'search_listings',
      friendlyExplanationEn: 'Showing all active poultry and birds listings.',
      friendlyExplanationUr: 'تمام فعال پرندوں اور مرغیوں کے اشتہارات دکھائے جا رہے ہیں۔',
    };
  }

  // 1. Try Gemini 3.8 Flash if API key is configured
  if (ai) {
    try {
      const systemInstruction = `You are the bilingual AI voice assistant for "AseelBazaar", a marketplace for poultry, gamefowl, pigeons, and birds in Pakistan.
Users speak or type in English, Urdu (اردو script), or Roman Urdu (Urdu typed in English alphabet, e.g. "mujhe 10000 rupay tak ka murgha chahiye", "lahore mein aseel").
Interpret the user's intent and extract search filters:
- canonical species/category keys: "aseel" (roosters, gamefowl, murgha), "hens" (desi murgi, layers, eggs), "parrots" (tota, lovebirds, raw), "pigeons" (kabootar, lakka, fantail, highflyer), "chicks" (choozay, day-old), "ducks" (batakh), "quails" (batair, teetar), "turkeys".
- minPrice and maxPrice in Pakistani Rupees (PKR integer). Parse numeric expressions like "10 hazar" (10000), "15k" (15000), "5000 tak" (maxPrice 5000), "8000 se 12000" (min 8000, max 12000).
- city: popular Pakistani cities like "Lahore", "Karachi", "Islamabad", "Rawalpindi", "Mianwali", "Faisalabad", "Multan", "Peshawar", "Gujranwala".
- breed: e.g. "Sindhi", "Mianwali", "Fantail", "Ringneck", "Lakka", "Teddy", "Golden Misri".
- sex: 'male', 'female', 'pair', 'chick'.
- verifiedOnly: true if user says "verified sellers", "tasdeeq shuda", "authentic breeders".
- sort: 'relevant' | 'newest' | 'price_asc' | 'price_desc'.
- friendlyExplanationEn: one concise friendly sentence explaining in English what filters were applied.
- friendlyExplanationUr: one concise friendly sentence in Urdu explaining what filters were applied.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.8-flash',
        contents: `User Query: "${cleanQuery}" (User language preference: ${language})`,
        config: {
          systemInstruction,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              intent: { type: Type.STRING },
              species: { type: Type.ARRAY, items: { type: Type.STRING } },
              categoryKey: { type: Type.STRING },
              minPrice: { type: Type.NUMBER },
              maxPrice: { type: Type.NUMBER },
              city: { type: Type.STRING },
              breed: { type: Type.STRING },
              sex: { type: Type.STRING },
              verifiedOnly: { type: Type.BOOLEAN },
              sort: { type: Type.STRING },
              friendlyExplanationEn: { type: Type.STRING },
              friendlyExplanationUr: { type: Type.STRING },
            },
            required: ['intent', 'friendlyExplanationEn', 'friendlyExplanationUr'],
          },
        },
      });

      const text = response.text?.trim() || '';
      if (text) {
        const parsed = JSON.parse(text) as VoiceSearchIntent;
        return parsed;
      }
    } catch (err) {
      console.warn('Gemini AI voice parsing warning, applying resilient heuristic parser:', err);
    }
  }

  // 2. Resilient Rule-based Heuristic Fallback
  return fallbackHeuristicParser(cleanQuery, language);
}

function fallbackHeuristicParser(query: string, language: string): VoiceSearchIntent {
  const lower = query.toLowerCase();
  const intent: VoiceSearchIntent = {
    intent: 'search_listings',
    friendlyExplanationEn: `Searching for: "${query}"`,
    friendlyExplanationUr: `تلاش کی جا رہی ہے: "${query}"`,
  };

  // Species detection
  if (lower.includes('aseel') || lower.includes('murgha') || lower.includes('اصیل') || lower.includes('مرغا') || lower.includes('rooster') || lower.includes('cock')) {
    intent.categoryKey = 'aseel';
    intent.species = ['aseel'];
  } else if (lower.includes('murgi') || lower.includes('murghi') || lower.includes('مرغی') || lower.includes('hen') || lower.includes('desi')) {
    intent.categoryKey = 'hens';
    intent.species = ['hens'];
  } else if (lower.includes('parrot') || lower.includes('tota') || lower.includes('طوطا') || lower.includes('طوطے') || lower.includes('mithu') || lower.includes('lovebird') || lower.includes('ringneck')) {
    intent.categoryKey = 'parrots';
    intent.species = ['parrots'];
  } else if (lower.includes('pigeon') || lower.includes('kabootar') || lower.includes('کبوتر') || lower.includes('lakka') || lower.includes('fantail')) {
    intent.categoryKey = 'pigeons';
    intent.species = ['pigeons'];
  } else if (lower.includes('chick') || lower.includes('chooza') || lower.includes('choozay') || lower.includes('چوزے') || lower.includes('چوزہ')) {
    intent.categoryKey = 'chicks';
    intent.species = ['chicks'];
  } else if (lower.includes('duck') || lower.includes('batakh') || lower.includes('بطخ')) {
    intent.categoryKey = 'ducks';
    intent.species = ['ducks'];
  } else if (lower.includes('quail') || lower.includes('batair') || lower.includes('بٹیر') || lower.includes('teetar')) {
    intent.categoryKey = 'quails';
    intent.species = ['quails'];
  }

  // City detection
  const cities = ['Lahore', 'Karachi', 'Islamabad', 'Rawalpindi', 'Mianwali', 'Multan', 'Faisalabad', 'Peshawar', 'Gujranwala', 'Sialkot'];
  for (const c of cities) {
    if (lower.includes(c.toLowerCase())) {
      intent.city = c;
      break;
    }
  }

  // Urdu cities
  if (query.includes('لاہور')) intent.city = 'Lahore';
  if (query.includes('کراچی')) intent.city = 'Karachi';
  if (query.includes('راولپنڈی')) intent.city = 'Rawalpindi';
  if (query.includes('اسلام آباد')) intent.city = 'Islamabad';
  if (query.includes('میانوالی')) intent.city = 'Mianwali';
  if (query.includes('ملتان')) intent.city = 'Multan';

  // Price parsing (e.g., "10000", "10k", "10 hazar")
  const kMatch = lower.match(/(\d+)\s*k/);
  const hazarMatch = lower.match(/(\d+)\s*(hazar|ہزار)/);
  const directMatch = lower.match(/(\d{4,6})/);

  let detectedPrice: number | undefined;
  if (kMatch) detectedPrice = parseInt(kMatch[1], 10) * 1000;
  else if (hazarMatch) detectedPrice = parseInt(hazarMatch[1], 10) * 1000;
  else if (directMatch) detectedPrice = parseInt(directMatch[1], 10);

  if (detectedPrice) {
    if (lower.includes('tak') || lower.includes('under') || lower.includes('below') || lower.includes('تک') || lower.includes('کم')) {
      intent.maxPrice = detectedPrice;
    } else {
      intent.maxPrice = detectedPrice;
    }
  }

  // Sex detection
  if (lower.includes('female') || lower.includes('madi') || lower.includes('مادی')) intent.sex = 'female';
  else if (lower.includes('male') || lower.includes('nar') || lower.includes('نر')) intent.sex = 'male';
  else if (lower.includes('pair') || lower.includes('jora') || lower.includes('جوڑا')) intent.sex = 'pair';

  // Verified
  if (lower.includes('verified') || lower.includes('tasdeeq') || lower.includes('تصدیق')) {
    intent.verifiedOnly = true;
  }

  // Craft friendly explanations
  const partsEn: string[] = [];
  const partsUr: string[] = [];

  if (intent.categoryKey) {
    partsEn.push(`category: ${intent.categoryKey}`);
    partsUr.push(`قسم: ${intent.categoryKey}`);
  }
  if (intent.city) {
    partsEn.push(`in ${intent.city}`);
    partsUr.push(`شہر: ${intent.city}`);
  }
  if (intent.maxPrice) {
    partsEn.push(`under Rs ${intent.maxPrice.toLocaleString()}`);
    partsUr.push(`${intent.maxPrice.toLocaleString()} روپے تک`);
  }
  if (intent.sex) {
    partsEn.push(`(${intent.sex})`);
    partsUr.push(`(${intent.sex})`);
  }

  if (partsEn.length > 0) {
    intent.friendlyExplanationEn = `Filters applied: ${partsEn.join(', ')}`;
    intent.friendlyExplanationUr = `فلٹرز لاگو کیے گئے: ${partsUr.join('، ')}`;
  }

  return intent;
}
