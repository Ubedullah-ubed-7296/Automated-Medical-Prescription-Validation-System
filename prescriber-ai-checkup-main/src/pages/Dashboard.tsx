
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Upload, FileText, Activity, Phone, Globe, AlertTriangle, Utensils, BarChart3 } from 'lucide-react';
import DocumentUpload from '@/components/DocumentUpload';
import AnalysisResults from '@/components/AnalysisResults';
import TelehealthDashboard from '@/components/TelehealthDashboard';
import PatientReport from '@/components/PatientReport';
import VoiceExplanation from '@/components/VoiceExplanation';
import DietPlan from '@/components/DietPlan';
import SafetyAlerts from '@/components/SafetyAlerts';

const Dashboard = () => {
  const [uploadedDocument, setUploadedDocument] = useState<any>(null);
  const [analysisData, setAnalysisData] = useState<any>(null);
  const [selectedLanguage, setSelectedLanguage] = useState('en');

  const handleDocumentUpload = (document: any) => {
    setUploadedDocument(document);
    // Simulate AI processing
    setTimeout(() => {
      setAnalysisData({
        diagnosis: "Hypertension Grade 1",
        medications: ["Amlodipine 5mg", "Metformin 500mg"],
        vitals: { bp: "140/90", pulse: "72", temp: "98.6°F" },
        riskFactors: ["High sodium diet", "Sedentary lifestyle"],
        deficiencyWarnings: ["Potential Vitamin D deficiency with long-term use"]
      });
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold text-gray-900">
            Automated Prescription Validation System
          </h1>
          <p className="text-lg text-gray-600">
            AI-Powered Healthcare Analysis & Telehealth Platform
          </p>
        </div>

        {/* Language Selector */}
        <Card className="w-fit mx-auto">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Globe className="h-4 w-4" />
              <select 
                value={selectedLanguage} 
                onChange={(e) => setSelectedLanguage(e.target.value)}
                className="bg-transparent border-none outline-none"
              >
                <option value="en">English</option>
                <option value="es">Español</option>
                <option value="fr">Français</option>
                <option value="de">Deutsch</option>
                <option value="hi">हिंदी</option>
                <option value="zh">中文</option>
              </select>
            </div>
          </CardContent>
        </Card>

        {/* Main Tabs */}
        <Tabs defaultValue="upload" className="w-full">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="upload" className="flex items-center gap-2">
              <Upload className="h-4 w-4" />
              Upload & Analyze
            </TabsTrigger>
            <TabsTrigger value="results" className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              Results & EHR
            </TabsTrigger>
            <TabsTrigger value="telehealth" className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              Telehealth
            </TabsTrigger>
            <TabsTrigger value="insights" className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4" />
              Insights
            </TabsTrigger>
            <TabsTrigger value="care" className="flex items-center gap-2">
              <Activity className="h-4 w-4" />
              Care Plan
            </TabsTrigger>
          </TabsList>

          <TabsContent value="upload" className="mt-6">
            <DocumentUpload onUpload={handleDocumentUpload} />
          </TabsContent>

          <TabsContent value="results" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <AnalysisResults data={analysisData} />
              <PatientReport data={analysisData} />
            </div>
          </TabsContent>

          <TabsContent value="telehealth" className="mt-6">
            <TelehealthDashboard />
          </TabsContent>

          <TabsContent value="insights" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <VoiceExplanation 
                data={analysisData} 
                language={selectedLanguage} 
              />
              <div className="space-y-6">
                <SafetyAlerts data={analysisData} />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="care" className="mt-6">
            <DietPlan data={analysisData} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Dashboard;
