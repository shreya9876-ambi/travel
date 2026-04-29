import React, { useState, useCallback, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, MicOff, Volume2, X, Languages, MessageSquare, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  createSpeechRecognition,
  speakText,
  translateText,
  isSpeechRecognitionSupported,
  isSpeechSynthesisSupported,
  availableLanguages,
  parseVoiceCommand,
  detectLanguage
} from '@/services/voiceService';
import { useSearch } from '@/contexts/AppContext';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';

// Type for our speech recognition instance
interface SpeechRecognitionInstance {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start(): void;
  stop(): void;
  abort(): void;
  onresult: ((event: any) => void) | null;
  onerror: ((event: any) => void) | null;
  onend: (() => void) | null;
  onstart: (() => void) | null;
}

const VoiceAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isTranslating, setIsTranslating] = useState(false);
  const [targetLanguage, setTargetLanguage] = useState('hi');
  const [detectedLanguage, setDetectedLanguage] = useState('');
  const [error, setError] = useState<string | null>(null);
  
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const { updateSearch } = useSearch();
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    if (isSpeechRecognitionSupported()) {
      recognitionRef.current = createSpeechRecognition();
      
      if (recognitionRef.current) {
        recognitionRef.current.onresult = (event: any) => {
          const current = event.resultIndex;
          const result = event.results[current];
          const transcriptText = result[0].transcript;
          
          setTranscript(transcriptText);
          
          if (result.isFinal) {
            handleTranslation(transcriptText);
          }
        };

        recognitionRef.current.onerror = (event: any) => {
          console.error('Speech recognition error:', event.error);
          setError(`Error: ${event.error}`);
          setIsListening(false);
        };

        recognitionRef.current.onend = () => {
          setIsListening(false);
        };
      }
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
    };
  }, []);

  const handleTranslation = async (text: string) => {
    setIsTranslating(true);
    setError(null);
    
    try {
      const detected = detectLanguage(text);
      setDetectedLanguage(detected);
      
      const result = await translateText(text, targetLanguage, detected);
      setTranslatedText(result.translatedText);
      
      // Check for voice commands
      const command = parseVoiceCommand(text);
      if (command) {
        handleVoiceCommand(command);
      }
      
      // Speak the translation
      if (isSpeechSynthesisSupported()) {
        setIsSpeaking(true);
        await speakText(result.translatedText, targetLanguage);
        setIsSpeaking(false);
      }
    } catch (err) {
      setError('Translation failed');
    } finally {
      setIsTranslating(false);
    }
  };

  const handleVoiceCommand = (command: { action: string; params: Record<string, string> }) => {
    switch (command.action) {
      case 'search_hotel':
        if (command.params.destination) {
          updateSearch({ 
            type: 'hotel', 
            destination: command.params.destination 
          });
          toast({
            title: 'Searching hotels',
            description: `Finding hotels in ${command.params.destination}`
          });
          navigate('/hotels');
        }
        break;
      case 'search_bus':
        if (command.params.origin && command.params.destination) {
          updateSearch({ 
            type: 'bus',
            origin: command.params.origin,
            destination: command.params.destination 
          });
          navigate('/buses');
        }
        break;
      case 'book_cab':
        updateSearch({ type: 'cab' });
        navigate('/cabs');
        break;
    }
  };

  const toggleListening = useCallback(() => {
    if (!isSpeechRecognitionSupported()) {
      setError('Speech recognition not supported in this browser');
      return;
    }

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    } else {
      setTranscript('');
      setTranslatedText('');
      setError(null);
      recognitionRef.current?.start();
      setIsListening(true);
    }
  }, [isListening]);

  const handleSpeak = async () => {
    if (translatedText && isSpeechSynthesisSupported()) {
      setIsSpeaking(true);
      await speakText(translatedText, targetLanguage);
      setIsSpeaking(false);
    }
  };

  return (
    <>
      {/* Floating Button */}
      <motion.div
        className="fixed bottom-6 right-6 z-50"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', duration: 0.5 }}
      >
        <Button
          onClick={() => setIsOpen(!isOpen)}
          size="icon-lg"
          className={`rounded-full shadow-elevated ${
            isOpen ? 'bg-accent' : 'gradient-hero'
          }`}
        >
          {isOpen ? <X className="h-6 w-6" /> : <Mic className="h-6 w-6" />}
        </Button>
        
        {/* Pulse animation when listening */}
        {isListening && (
          <motion.div
            className="absolute inset-0 rounded-full bg-accent/30"
            animate={{ scale: [1, 1.5, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        )}
      </motion.div>

      {/* Voice Assistant Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 right-6 z-50 w-80 md:w-96"
          >
            <Card className="overflow-hidden shadow-elevated border-0">
              {/* Header */}
              <div className="gradient-hero p-4 text-white">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/20 rounded-lg">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Voice Assistant</h3>
                    <p className="text-sm text-white/80">Speak & translate</p>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-4 space-y-4">
                {/* Language Selector */}
                <div className="flex items-center gap-2">
                  <Languages className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Translate to:</span>
                  <Select value={targetLanguage} onValueChange={setTargetLanguage}>
                    <SelectTrigger className="flex-1 h-9">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {availableLanguages.map(lang => (
                        <SelectItem key={lang.code} value={lang.code}>
                          {lang.name} ({lang.nativeName})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Microphone Button */}
                <div className="flex justify-center py-4">
                  <Button
                    onClick={toggleListening}
                    size="xl"
                    variant={isListening ? 'accent' : 'outline'}
                    className={`rounded-full h-20 w-20 ${
                      isListening ? 'animate-pulse-soft' : ''
                    }`}
                  >
                    {isListening ? (
                      <MicOff className="h-8 w-8" />
                    ) : (
                      <Mic className="h-8 w-8" />
                    )}
                  </Button>
                </div>

                {/* Status */}
                <p className="text-center text-sm text-muted-foreground">
                  {isListening ? 'Listening... Speak now' : 
                   isTranslating ? 'Translating...' :
                   isSpeaking ? 'Speaking...' :
                   'Tap the mic to start'}
                </p>

                {/* Transcript */}
                {transcript && (
                  <div className="bg-secondary rounded-xl p-3">
                    <div className="flex items-start gap-2">
                      <MessageSquare className="h-4 w-4 text-primary mt-0.5" />
                      <div className="flex-1">
                        <p className="text-xs text-muted-foreground mb-1">
                          You said {detectedLanguage && `(${detectedLanguage})`}:
                        </p>
                        <p className="text-sm">{transcript}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Translation */}
                {translatedText && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-primary/10 rounded-xl p-3"
                  >
                    <div className="flex items-start gap-2">
                      <Languages className="h-4 w-4 text-primary mt-0.5" />
                      <div className="flex-1">
                        <p className="text-xs text-muted-foreground mb-1">
                          Translation ({targetLanguage}):
                        </p>
                        <p className="text-sm font-medium">{translatedText}</p>
                      </div>
                      <Button
                        size="icon-sm"
                        variant="ghost"
                        onClick={handleSpeak}
                        disabled={isSpeaking}
                      >
                        <Volume2 className={`h-4 w-4 ${isSpeaking ? 'animate-pulse' : ''}`} />
                      </Button>
                    </div>
                  </motion.div>
                )}

                {/* Error */}
                {error && (
                  <p className="text-sm text-destructive text-center">{error}</p>
                )}

                {/* Tips */}
                <div className="border-t pt-3">
                  <p className="text-xs text-muted-foreground">
                    💡 Try saying: "Find hotels in Goa" or "Book a cab"
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default VoiceAssistant;
