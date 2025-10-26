
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { FileText, Download, Share, Calendar } from 'lucide-react';

interface PatientReportProps {
  data: any;
}

const PatientReport: React.FC<PatientReportProps> = ({ data }) => {
  if (!data) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="text-center text-gray-500">
            No report data available
          </div>
        </CardContent>
      </Card>
    );
  }

  const generateEHR = () => {
    // Simulate EHR generation
    console.log('Generating EHR record...');
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileText className="h-5 w-5" />
          Electronic Health Record (EHR)
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Patient Summary */}
        <div className="border rounded-lg p-4 bg-blue-50">
          <h3 className="font-semibold mb-2">Patient Summary</h3>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-medium">Patient ID:</span> PAT-2024-001
            </div>
            <div>
              <span className="font-medium">Date:</span> {new Date().toLocaleDateString()}
            </div>
            <div>
              <span className="font-medium">Provider:</span> Dr. Sarah Wilson
            </div>
            <div>
              <span className="font-medium">Department:</span> Cardiology
            </div>
          </div>
        </div>

        {/* Clinical Findings */}
        <div>
          <h4 className="font-semibold mb-2">Clinical Findings</h4>
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span>Primary Diagnosis:</span>
              <Badge variant="outline">{data.diagnosis}</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span>Blood Pressure:</span>
              <span className="font-medium">140/90 mmHg</span>
            </div>
            <div className="flex justify-between items-center">
              <span>Heart Rate:</span>
              <span className="font-medium">72 bpm</span>
            </div>
          </div>
        </div>

        {/* Treatment Plan */}
        <div>
          <h4 className="font-semibold mb-2">Treatment Plan</h4>
          <div className="space-y-2">
            {data.medications?.map((med: string, index: number) => (
              <div key={index} className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm">{med}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Risk Factors */}
        <div>
          <h4 className="font-semibold mb-2">Risk Factors</h4>
          <div className="flex flex-wrap gap-2">
            {data.riskFactors?.map((risk: string, index: number) => (
              <Badge key={index} variant="secondary">{risk}</Badge>
            ))}
          </div>
        </div>

        {/* Follow-up */}
        <div className="border rounded-lg p-4 bg-yellow-50">
          <h4 className="font-semibold mb-2 flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            Follow-up Required
          </h4>
          <p className="text-sm text-gray-600">
            Schedule follow-up appointment in 4 weeks to monitor blood pressure response to medication.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <Button onClick={generateEHR} className="flex-1">
            <Download className="h-4 w-4 mr-2" />
            Download EHR
          </Button>
          <Button variant="outline" className="flex-1">
            <Share className="h-4 w-4 mr-2" />
            Share Report
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default PatientReport;
