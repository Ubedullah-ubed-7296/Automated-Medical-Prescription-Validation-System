import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Video, Phone, Mic, MicOff, VideoOff, MessageCircle, Square, MapPin, User } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const TelehealthDashboard = () => {
  const [isCallActive, setIsCallActive] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  const { toast } = useToast();

  const startCall = (type: 'audio' | 'video') => {
    setIsCallActive(true);
    toast({
      title: `${type.charAt(0).toUpperCase() + type.slice(1)} Call Started`,
      description: "Connected to healthcare provider",
    });
  };

  const endCall = () => {
    setIsCallActive(false);
    setIsRecording(false);
    toast({
      title: "Call Ended",
      description: "Session recorded and saved to patient records",
    });
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    toast({
      title: isRecording ? "Recording Stopped" : "Recording Started",
      description: isRecording ? "Session saved" : "Session being recorded",
    });
  };

  const recommendedProviders = [
    {
      name: "Dr. Sarah Wilson",
      specialty: "Cardiology",
      hospital: "Metro General Hospital",
      rating: 4.9,
      distance: "2.3 miles",
      available: true
    },
    {
      name: "Dr. Michael Chen",
      specialty: "Internal Medicine", 
      hospital: "City Medical Center",
      rating: 4.8,
      distance: "3.1 miles",
      available: true
    },
    {
      name: "Dr. Emily Rodriguez",
      specialty: "Endocrinology",
      hospital: "University Hospital",
      rating: 4.7,
      distance: "4.5 miles",
      available: false
    }
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Video Call Interface */}
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <Video className="h-5 w-5" />
              Telehealth Session
            </span>
            {isCallActive && (
              <Badge variant={isRecording ? "destructive" : "secondary"}>
                {isRecording ? "Recording" : "Live"}
              </Badge>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="aspect-video bg-gray-900 rounded-lg mb-4 flex items-center justify-center">
            {isCallActive ? (
              <div className="text-white text-center">
                <User className="h-16 w-16 mx-auto mb-2" />
                <p>Dr. Sarah Wilson</p>
                <p className="text-sm text-gray-300">Cardiology Specialist</p>
              </div>
            ) : (
              <div className="text-gray-400 text-center">
                <Video className="h-16 w-16 mx-auto mb-2" />
                <p>Ready to start consultation</p>
              </div>
            )}
          </div>

          <div className="flex justify-center space-x-4">
            {!isCallActive ? (
              <>
                <Button onClick={() => startCall('audio')} className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  Audio Call
                </Button>
                <Button onClick={() => startCall('video')} className="flex items-center gap-2">
                  <Video className="h-4 w-4" />
                  Video Call
                </Button>
              </>
            ) : (
              <>
                <Button
                  variant={isMuted ? "destructive" : "outline"}
                  onClick={() => setIsMuted(!isMuted)}
                >
                  {isMuted ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                </Button>
                <Button
                  variant={isVideoOff ? "destructive" : "outline"}
                  onClick={() => setIsVideoOff(!isVideoOff)}
                >
                  {isVideoOff ? <VideoOff className="h-4 w-4" /> : <Video className="h-4 w-4" />}
                </Button>
                <Button
                  variant={isRecording ? "destructive" : "outline"}
                  onClick={toggleRecording}
                >
                  <Square className="h-4 w-4" />
                </Button>
                <Button variant="destructive" onClick={endCall}>
                  End Call
                </Button>
              </>
            )}
          </div>

          {/* Chat Interface */}
          {isCallActive && (
            <div className="mt-6 border-t pt-4">
              <h4 className="font-semibold mb-2 flex items-center gap-2">
                <MessageCircle className="h-4 w-4" />
                Session Chat
              </h4>
              <div className="space-y-2 max-h-32 overflow-y-auto mb-2">
                <div className="bg-blue-50 p-2 rounded text-sm">
                  <strong>Dr. Wilson:</strong> How are you feeling today?
                </div>
                <div className="bg-gray-50 p-2 rounded text-sm">
                  <strong>You:</strong> I've been experiencing some chest discomfort.
                </div>
              </div>
              <div className="flex gap-2">
                <Input
                  placeholder="Type your message..."
                  value={chatMessage}
                  onChange={(e) => setChatMessage(e.target.value)}
                />
                <Button size="sm">Send</Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Recommended Providers */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5" />
            Recommended Providers
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {recommendedProviders.map((provider, index) => (
            <div key={index} className="border rounded-lg p-3 space-y-2">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-semibold">{provider.name}</h4>
                  <p className="text-sm text-gray-600">{provider.specialty}</p>
                  <p className="text-xs text-gray-500">{provider.hospital}</p>
                </div>
                <Badge variant={provider.available ? "default" : "secondary"}>
                  {provider.available ? "Available" : "Busy"}
                </Badge>
              </div>
              <div className="flex justify-between text-sm">
                <span>⭐ {provider.rating}</span>
                <span>{provider.distance}</span>
              </div>
              <Button 
                size="sm" 
                className="w-full" 
                disabled={!provider.available}
                onClick={() => startCall('video')}
              >
                {provider.available ? 'Connect Now' : 'Schedule Later'}
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
};

export default TelehealthDashboard;
