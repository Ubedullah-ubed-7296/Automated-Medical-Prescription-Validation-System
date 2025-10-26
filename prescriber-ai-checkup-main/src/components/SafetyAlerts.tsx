
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { AlertTriangle, Shield, Clock, Pill } from 'lucide-react';

interface SafetyAlertsProps {
  data: any;
}

const SafetyAlerts: React.FC<SafetyAlertsProps> = ({ data }) => {
  const safetyAlerts = [
    {
      type: 'warning',
      title: 'Drug Interaction Alert',
      message: 'Amlodipine may interact with grapefruit juice. Avoid grapefruit consumption.',
      severity: 'Medium',
      icon: AlertTriangle
    },
    {
      type: 'info',
      title: 'Vitamin D Deficiency Risk',
      message: 'Long-term use of prescribed medications may lead to Vitamin D deficiency. Consider supplementation.',
      severity: 'Low',
      icon: Shield
    },
    {
      type: 'warning',
      title: 'Monitoring Required',
      message: 'Regular blood pressure monitoring required every 2 weeks for first month.',
      severity: 'High',
      icon: Clock
    }
  ];

  const futureRisks = [
    {
      medication: 'Amlodipine',
      timeframe: '6-12 months',
      deficiency: 'Vitamin D',
      probability: 'Medium',
      prevention: 'Regular sun exposure, Vitamin D supplements'
    },
    {
      medication: 'Metformin',
      timeframe: '1-2 years',
      deficiency: 'Vitamin B12',
      probability: 'High',
      prevention: 'B12 monitoring, supplements if needed'
    }
  ];

  const contraindications = [
    'Avoid NSAIDs (ibuprofen, aspirin) - may increase blood pressure',
    'Limit alcohol consumption - may enhance medication effects',
    'Avoid decongestants - may counteract blood pressure medication',
    'Monitor potassium levels - medication affects electrolyte balance'
  ];

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" />
            Safety Alerts & Warnings
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {safetyAlerts.map((alert, index) => {
            const IconComponent = alert.icon;
            return (
              <Alert key={index} className={`${
                alert.type === 'warning' ? 'border-yellow-500 bg-yellow-50' : 'border-blue-500 bg-blue-50'
              }`}>
                <div className="flex items-start gap-3">
                  <IconComponent className="h-5 w-5 mt-0.5" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-semibold">{alert.title}</h4>
                      <Badge 
                        variant={alert.severity === 'High' ? 'destructive' : 
                                alert.severity === 'Medium' ? 'default' : 'secondary'}
                      >
                        {alert.severity}
                      </Badge>
                    </div>
                    <AlertDescription>{alert.message}</AlertDescription>
                  </div>
                </div>
              </Alert>
            );
          })}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Pill className="h-5 w-5" />
            Future Deficiency Predictions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {futureRisks.map((risk, index) => (
              <div key={index} className="border rounded-lg p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold">{risk.medication}</h4>
                  <Badge variant="outline">{risk.timeframe}</Badge>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium">Potential Deficiency:</span>
                    <p className="text-gray-600">{risk.deficiency}</p>
                  </div>
                  <div>
                    <span className="font-medium">Risk Level:</span>
                    <p className="text-gray-600">{risk.probability}</p>
                  </div>
                </div>
                <div>
                  <span className="font-medium text-sm">Prevention:</span>
                  <p className="text-sm text-gray-600">{risk.prevention}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            Contraindications & Precautions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {contraindications.map((item, index) => (
              <div key={index} className="flex items-start gap-3 p-2 border rounded">
                <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                <span className="text-sm">{item}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SafetyAlerts;
