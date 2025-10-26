
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Volume2, Play, Pause, Languages, Download, Settings } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface VoiceExplanationProps {
  data: any;
  language: string;
}

const VoiceExplanation: React.FC<VoiceExplanationProps> = ({ data, language }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSection, setCurrentSection] = useState('');
  const [apiKey, setApiKey] = useState('');
  const [showApiInput, setShowApiInput] = useState(false);
  const [currentAudio, setCurrentAudio] = useState<HTMLAudioElement | null>(null);
  const { toast } = useToast();

  const explanationSections = [
    {
      id: 'diagnosis',
      title: 'Your Diagnosis & Disease Information',
      content: data ? `Based on your medical reports, you have been diagnosed with ${data.diagnosis}. This condition affects your cardiovascular system and requires immediate attention. Your blood pressure readings indicate hypertension which can lead to serious complications if left untreated.` : 'Please upload your medical report for diagnosis analysis.',
      duration: '1:15'
    },
    {
      id: 'medications',
      title: 'Prescribed Medications & Treatment', 
      content: data ? `You have been prescribed ${data.medications?.join(' and ')} to manage your condition. Take Amlodipine once daily in the morning to control blood pressure. Metformin should be taken with meals to help manage blood sugar levels. Follow the dosage instructions carefully.` : 'No medication data available.',
      duration: '0:45'
    },
    {
      id: 'precautions',
      title: 'Important Precautions & Lifestyle Changes',
      content: 'Important precautions: Avoid high sodium foods, limit alcohol consumption, and monitor your blood pressure daily. Regular exercise like walking for 30 minutes daily is recommended. Stress management through meditation or yoga can significantly help. Quit smoking if applicable.',
      duration: '0:55'
    },
    {
      id: 'surgery',
      title: 'Surgery & Advanced Treatment Options',
      content: data ? 'Based on your current condition, surgery is not immediately required. However, if medication and lifestyle changes do not improve your condition within 3-6 months, we may need to consider interventional procedures. Continue monitoring and follow-up appointments are essential.' : 'Surgery assessment requires medical data.',
      duration: '0:50'
    }
  ];

  const getVoiceId = (languageCode: string) => {
    const voiceMap: { [key: string]: string } = {
      'en': 'EXAVITQu4vr4xnSDxMaL', // Sarah
      'es': 'TX3LPaxmHKxFdv7VOQHJ', // Liam
      'fr': 'XB0fDUnXU5powFXDhCwa', // Charlotte
      'de': 'bIHbv24MWmeRgasZH58o', // Will
      'hi': 'cgSgspJ2msm6clMCkdW9', // Jessica
      'zh': 'onwK4e9ZLuTAKqWW03F9'  // Daniel
    };
    return voiceMap[languageCode] || voiceMap['en'];
  };

  const playExplanation = async (sectionId: string) => {
    if (!apiKey) {
      setShowApiInput(true);
      toast({
        title: "ElevenLabs API Key Required",
        description: "Please enter your ElevenLabs API key to use voice synthesis",
        variant: "destructive"
      });
      return;
    }

    const section = explanationSections.find(s => s.id === sectionId);
    if (!section) return;

    // Stop current audio if playing
    if (currentAudio) {
      currentAudio.pause();
      setCurrentAudio(null);
    }

    if (isPlaying && currentSection === sectionId) {
      setIsPlaying(false);
      setCurrentSection('');
      return;
    }

    setIsPlaying(true);
    setCurrentSection(sectionId);

    try {
      const response = await fetch('https://api.elevenlabs.io/v1/text-to-speech/' + getVoiceId(language), {
        method: 'POST',
        headers: {
          'Accept': 'audio/mpeg',
          'Content-Type': 'application/json',
          'xi-api-key': apiKey
        },
        body: JSON.stringify({
          text: section.content,
          model_id: 'eleven_multilingual_v2',
          voice_settings: {
            stability: 0.5,
            similarity_boost: 0.75,
            style: 0.3,
            use_speaker_boost: true
          }
        })
      });

      if (!response.ok) {
        throw new Error('Failed to generate speech');
      }

      const audioBlob = await response.blob();
      const audioUrl = URL.createObjectURL(audioBlob);
      const audio = new Audio(audioUrl);
      
      setCurrentAudio(audio);
      
      audio.onended = () => {
        setIsPlaying(false);
        setCurrentSection('');
        setCurrentAudio(null);
        URL.revokeObjectURL(audioUrl);
      };

      audio.onerror = () => {
        setIsPlaying(false);
        setCurrentSection('');
        setCurrentAudio(null);
        toast({
          title: "Audio Playback Error",
          description: "Failed to play the audio",
          variant: "destructive"
        });
      };

      await audio.play();

      toast({
        title: "Playing Medical Explanation",
        description: `${section.title} in ${getLanguageName(language)}`,
      });

    } catch (error) {
      setIsPlaying(false);
      setCurrentSection('');
      toast({
        title: "Speech Generation Failed",
        description: "Please check your API key and try again",
        variant: "destructive"
      });
    }
  };

  const getLanguageName = (code: string) => {
    const languages: { [key: string]: string } = {
      'en': 'English',
      'es': 'Spanish',
      'fr': 'French', 
      'de': 'German',
      'hi': 'Hindi',
      'zh': 'Chinese'
    };
    return languages[code] || 'English';
  };

  const downloadReport = async () => {
    if (!apiKey) {
      toast({
        title: "API Key Required",
        description: "Please enter your ElevenLabs API key first",
        variant: "destructive"
      });
      return;
    }

    const fullReport = explanationSections.map(section => section.content).join(' ');
    
    try {
      const response = await fetch('https://api.elevenlabs.io/v1/text-to-speech/' + getVoiceId(language), {
        method: 'POST',
        headers: {
          'Accept': 'audio/mpeg',
          'Content-Type': 'application/json',
          'xi-api-key': apiKey
        },
        body: JSON.stringify({
          text: fullReport,
          model_id: 'eleven_multilingual_v2',
          voice_settings: {
            stability: 0.5,
            similarity_boost: 0.75
          }
        })
      });

      if (!response.ok) {
        throw new Error('Failed to generate speech');
      }

      const audioBlob = await response.blob();
      const url = URL.createObjectURL(audioBlob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `medical-report-${new Date().getTime()}.mp3`;
      a.click();
      URL.revokeObjectURL(url);

      toast({
        title: "Report Downloaded",
        description: "Complete audio report downloaded successfully",
      });
    } catch (error) {
      toast({
        title: "Download Failed",
        description: "Failed to generate audio report",
        variant: "destructive"
      });
    }
  };

  if (!data) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="text-center text-gray-500">
            Please upload and analyze a medical document to hear voice explanations
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Volume2 className="h-5 w-5" />
          AI Medical Voice Assistant
        </CardTitle>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Languages className="h-4 w-4" />
            Speaking in {getLanguageName(language)}
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowApiInput(!showApiInput)}
          >
            <Settings className="h-4 w-4 mr-1" />
            API Settings
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {showApiInput && (
          <div className="border rounded-lg p-4 bg-blue-50">
            <h4 className="font-semibold mb-2">ElevenLabs API Configuration</h4>
            <div className="space-y-2">
              <Input
                type="password"
                placeholder="Enter your ElevenLabs API key"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
              />
              <p className="text-xs text-gray-600">
                Get your API key from <a href="https://elevenlabs.io" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">ElevenLabs.io</a>
              </p>
            </div>
          </div>
        )}

        {explanationSections.map((section) => (
          <div key={section.id} className="border rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-semibold">{section.title}</h4>
              <span className="text-sm text-gray-500">{section.duration}</span>
            </div>
            
            <p className="text-sm text-gray-600 mb-3">{section.content}</p>
            
            <div className="flex items-center gap-2">
              <Button
                size="sm"
                variant={currentSection === section.id && isPlaying ? "destructive" : "default"}
                onClick={() => playExplanation(section.id)}
                disabled={isPlaying && currentSection !== section.id}
              >
                {currentSection === section.id && isPlaying ? (
                  <Pause className="h-4 w-4" />
                ) : (
                  <Play className="h-4 w-4" />
                )}
                {currentSection === section.id && isPlaying ? 'Pause' : 'Listen'}
              </Button>
              
              {currentSection === section.id && isPlaying && (
                <div className="flex-1 bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full w-1/3 animate-pulse"></div>
                </div>
              )}
            </div>
          </div>
        ))}

        <div className="border-t pt-4">
          <Button onClick={downloadReport} variant="outline" className="w-full">
            <Download className="h-4 w-4 mr-2" />
            Download Complete Audio Report
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default VoiceExplanation;
