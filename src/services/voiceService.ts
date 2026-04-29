// Voice Assistant Service using Web Speech API

// Type declarations for Web Speech API
interface SpeechRecognitionEvent extends Event {
  resultIndex: number;
  results: SpeechRecognitionResultList;
}

interface SpeechRecognitionErrorEvent extends Event {
  error: string;
  message: string;
}

interface SpeechRecognitionInstance extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start(): void;
  stop(): void;
  abort(): void;
  onresult: ((event: SpeechRecognitionEvent) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;
  onstart: (() => void) | null;
}

declare global {
  interface Window {
    SpeechRecognition: new () => SpeechRecognitionInstance;
    webkitSpeechRecognition: new () => SpeechRecognitionInstance;
  }
}

export interface VoiceResult {
  transcript: string;
  language: string;
  confidence: number;
}

export interface TranslationResult {
  translatedText: string;
  sourceLang: string;
  targetLang: string;
}

// Check if Web Speech API is supported
export const isSpeechRecognitionSupported = () => {
  return 'SpeechRecognition' in window || 'webkitSpeechRecognition' in window;
};

export const isSpeechSynthesisSupported = () => {
  return 'speechSynthesis' in window;
};

// Create Speech Recognition instance
export const createSpeechRecognition = (): SpeechRecognitionInstance | null => {
  if (!isSpeechRecognitionSupported()) return null;
  
  const SpeechRecognitionClass = window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognition = new SpeechRecognitionClass();
  
  recognition.continuous = false;
  recognition.interimResults = true;
  recognition.lang = 'en-US';
  
  return recognition;
};

// Speak text using Speech Synthesis
export const speakText = (text: string, lang: string = 'en-US'): Promise<void> => {
  return new Promise((resolve, reject) => {
    if (!isSpeechSynthesisSupported()) {
      reject(new Error('Speech synthesis not supported'));
      return;
    }

    // Cancel any ongoing speech
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = 0.9;
    utterance.pitch = 1;
    utterance.volume = 1;

    utterance.onend = () => resolve();
    utterance.onerror = (e) => reject(e);

    window.speechSynthesis.speak(utterance);
  });
};

// Mock translation service (replace with real API in production)
const mockTranslations: Record<string, Record<string, string>> = {
  'hello': { hi: 'नमस्ते', es: 'hola', fr: 'bonjour' },
  'how are you': { hi: 'आप कैसे हैं', es: '¿cómo estás?', fr: 'comment allez-vous' },
  'find hotels in goa': { hi: 'गोवा में होटल खोजें', es: 'encontrar hoteles en goa', fr: 'trouver des hôtels à goa' },
  'book a cab': { hi: 'कैब बुक करें', es: 'reservar un taxi', fr: 'réserver un taxi' },
  'thank you': { hi: 'धन्यवाद', es: 'gracias', fr: 'merci' },
  'good morning': { hi: 'सुप्रभात', es: 'buenos días', fr: 'bonjour' },
  'where is the hotel': { hi: 'होटल कहाँ है', es: '¿dónde está el hotel?', fr: 'où est l\'hôtel' },
  'i need a room': { hi: 'मुझे एक कमरा चाहिए', es: 'necesito una habitación', fr: 'j\'ai besoin d\'une chambre' }
};

export const translateText = async (
  text: string, 
  targetLang: string,
  sourceLang?: string
): Promise<TranslationResult> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));

  const lowerText = text.toLowerCase().trim();
  
  // Check mock translations
  if (mockTranslations[lowerText] && mockTranslations[lowerText][targetLang]) {
    return {
      translatedText: mockTranslations[lowerText][targetLang],
      sourceLang: sourceLang || 'en',
      targetLang
    };
  }

  // For demo, return a simulated translation
  const prefix = targetLang === 'hi' ? '[हिंदी] ' : 
                 targetLang === 'es' ? '[ES] ' : 
                 targetLang === 'fr' ? '[FR] ' : '';
  
  return {
    translatedText: `${prefix}${text}`,
    sourceLang: sourceLang || 'auto',
    targetLang
  };
};

// Detect language from text (mock)
export const detectLanguage = (text: string): string => {
  // Simple detection based on character patterns
  if (/[\u0900-\u097F]/.test(text)) return 'hi';
  if (/[àâäéèêëïîôùûüÿç]/i.test(text)) return 'fr';
  if (/[áéíóúüñ¿¡]/i.test(text)) return 'es';
  return 'en';
};

// Parse voice command to extract search intent
export const parseVoiceCommand = (transcript: string): { action: string; params: Record<string, string> } | null => {
  const lower = transcript.toLowerCase();
  
  // Hotel search patterns
  if (lower.includes('hotel') || lower.includes('stay') || lower.includes('room')) {
    const cityMatch = lower.match(/in\s+(\w+)/);
    const dateMatch = lower.match(/(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\s*(\d{1,2})/i);
    
    return {
      action: 'search_hotel',
      params: {
        destination: cityMatch ? cityMatch[1] : '',
        date: dateMatch ? `${dateMatch[1]} ${dateMatch[2]}` : ''
      }
    };
  }

  // Bus search patterns
  if (lower.includes('bus') || lower.includes('coach')) {
    const fromToMatch = lower.match(/from\s+(\w+)\s+to\s+(\w+)/);
    
    return {
      action: 'search_bus',
      params: {
        origin: fromToMatch ? fromToMatch[1] : '',
        destination: fromToMatch ? fromToMatch[2] : ''
      }
    };
  }

  // Cab booking patterns
  if (lower.includes('cab') || lower.includes('taxi') || lower.includes('ride')) {
    return {
      action: 'book_cab',
      params: {}
    };
  }

  return null;
};

// Available languages for translation
export const availableLanguages = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिंदी' },
  { code: 'es', name: 'Spanish', nativeName: 'Español' },
  { code: 'fr', name: 'French', nativeName: 'Français' },
  { code: 'de', name: 'German', nativeName: 'Deutsch' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語' },
  { code: 'zh', name: 'Chinese', nativeName: '中文' }
];
