
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { Activity, Heart, Thermometer, Gauge } from 'lucide-react';

interface AnalysisResultsProps {
  data: any;
}

const AnalysisResults: React.FC<AnalysisResultsProps> = ({ data }) => {
  if (!data) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="text-center text-gray-500">
            Upload and process documents to see analysis results
          </div>
        </CardContent>
      </Card>
    );
  }

  const chartConfig = {
    value: { label: "Value", color: "hsl(var(--chart-1))" }
  };

  const vitalsData = [
    { name: 'Blood Pressure', systolic: 140, diastolic: 90, normal: 120 },
    { name: 'Heart Rate', value: 72, normal: 70 },
    { name: 'Temperature', value: 98.6, normal: 98.6 },
  ];

  const riskData = [
    { name: 'High Risk', value: 25, color: '#ef4444' },
    { name: 'Medium Risk', value: 45, color: '#f59e0b' },
    { name: 'Low Risk', value: 30, color: '#10b981' },
  ];

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5" />
            AI Analysis Results
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h4 className="font-semibold text-sm text-gray-600">Diagnosis</h4>
              <p className="text-lg font-medium">{data.diagnosis}</p>
            </div>
            <div>
              <h4 className="font-semibold text-sm text-gray-600">Confidence</h4>
              <Badge variant="default" className="bg-green-100 text-green-800">
                95.2% Accurate
              </Badge>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold text-sm text-gray-600 mb-2">Medications</h4>
            <div className="flex flex-wrap gap-2">
              {data.medications?.map((med: string, index: number) => (
                <Badge key={index} variant="outline">{med}</Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Vital Signs Analysis</CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={vitalsData}>
                <XAxis dataKey="name" />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="value" fill="hsl(var(--chart-1))" />
                <Bar dataKey="systolic" fill="hsl(var(--chart-2))" />
                <Bar dataKey="diastolic" fill="hsl(var(--chart-3))" />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Risk Assessment</CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={riskData}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={80}
                  dataKey="value"
                >
                  {riskData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <ChartTooltip content={<ChartTooltipContent />} />
              </PieChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
};

export default AnalysisResults;
