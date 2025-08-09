import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Slider } from './ui/slider';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Save, Download, Share2, Calculator, Clock, DollarSign } from 'lucide-react';
import { useToast } from '../hooks/use-toast';
import { mockData } from '../utils/mock';

const MeetingValueCalculator = () => {
  const [meetings, setMeetings] = useState(5);
  const [ote, setOte] = useState(150000);
  const [currency, setCurrency] = useState('USD');
  const [savedCalculations, setSavedCalculations] = useState([]);
  const { toast } = useToast();

  // Currency symbols and rates (mock rates for demo)
  const currencies = {
    USD: { symbol: '$', rate: 1, label: 'US Dollar' },
    GBP: { symbol: '£', rate: 0.79, label: 'British Pound' },
    EUR: { symbol: '€', rate: 0.85, label: 'Euro' }
  };

  // Calculate values
  const minsSaved = (20 - 2) * meetings * 5; // 18 minutes saved per meeting, 5 days a week
  const hoursSaved = minsSaved / 60;
  const hourly = (ote * currencies[currency].rate) / 2080; // 2080 working hours per year
  const payRate = hoursSaved * hourly;
  const loaded = payRate * 1.29; // US multiplier for loaded cost

  useEffect(() => {
    // Load saved calculations on component mount
    setSavedCalculations(mockData.savedCalculations);
  }, []);

  const handleSaveCalculation = () => {
    const calculation = {
      id: Date.now(),
      meetings,
      ote,
      currency,
      hoursSaved: hoursSaved.toFixed(1),
      valueWeek: Math.round(payRate),
      valueLoaded: Math.round(loaded),
      savedAt: new Date().toLocaleDateString()
    };
    
    const updated = [...savedCalculations, calculation];
    setSavedCalculations(updated);
    
    toast({
      title: "Calculation Saved",
      description: `Saved calculation for ${meetings} meetings/day at ${currencies[currency].symbol}${ote.toLocaleString()} OTE`
    });
  };

  const handleExport = () => {
    const data = {
      meetings,
      ote,
      currency: currencies[currency].label,
      hoursSaved: hoursSaved.toFixed(1),
      weeklyValue: Math.round(payRate),
      weeklyValueLoaded: Math.round(loaded),
      exportedAt: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `meeting-value-calculation-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    
    toast({
      title: "Calculation Exported",
      description: "Download started successfully"
    });
  };

  const handleShare = async () => {
    const shareText = `Meeting Efficiency ROI Calculator Results:
    
📊 ${meetings} meetings per day
💰 ${currencies[currency].symbol}${ote.toLocaleString()} annual OTE
⏰ ${hoursSaved.toFixed(1)} hours saved per week
💵 ${currencies[currency].symbol}${Math.round(payRate)} weekly value (pay rate)
📈 ${currencies[currency].symbol}${Math.round(loaded)} weekly value (loaded cost)
    
Calculate your own savings at our Meeting Value Calculator!`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Meeting Efficiency ROI Calculator',
          text: shareText
        });
        toast({
          title: "Shared Successfully",
          description: "Calculation shared successfully"
        });
      } catch (err) {
        console.log('Share cancelled');
      }
    } else {
      navigator.clipboard.writeText(shareText);
      toast({
        title: "Copied to Clipboard",
        description: "Calculation results copied to clipboard"
      });
    }
  };

  const loadCalculation = (calc) => {
    setMeetings(calc.meetings);
    setOte(calc.ote);
    setCurrency(calc.currency);
    toast({
      title: "Calculation Loaded",
      description: `Loaded calculation from ${calc.savedAt}`
    });
  };

  return (
    <div className="min-h-screen bg-white p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-black text-white px-4 py-2 rounded-lg mb-4">
            <Calculator className="w-5 h-5" />
            <span className="font-semibold">Meeting Value Calculator</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-black mb-2">
            Calculate Your Meeting Efficiency ROI
          </h1>
          <p className="text-gray-600 text-lg">
            Discover the financial impact of reducing meeting times by 18 minutes
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Calculator Card */}
          <div className="lg:col-span-2">
            <Card className="border-2 border-black shadow-lg">
              <CardHeader className="bg-[#FFDF00] border-b-2 border-black">
                <CardTitle className="text-black text-xl">Merlin Research Agent ROI calculator</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-8">
                {/* Currency Selection */}
                <div className="space-y-2">
                  <label className="text-black font-semibold text-sm">Currency</label>
                  <Select value={currency} onValueChange={setCurrency}>
                    <SelectTrigger className="border-2 border-gray-300 focus:border-[#FFDF00]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(currencies).map(([code, curr]) => (
                        <SelectItem key={code} value={code}>
                          {curr.symbol} {curr.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Meetings per day */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <label className="text-black font-semibold">Meetings per day</label>
                    <Badge variant="outline" className="border-2 border-black text-black font-bold">
                      {meetings}
                    </Badge>
                  </div>
                  <Slider
                    value={[meetings]}
                    onValueChange={(value) => setMeetings(value[0])}
                    min={1}
                    max={10}
                    step={1}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>1</span>
                    <span>10</span>
                  </div>
                </div>

                {/* Annual OTE */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <label className="text-black font-semibold">Annual OTE</label>
                    <Badge variant="outline" className="border-2 border-black text-black font-bold">
                      {currencies[currency].symbol}{(ote * currencies[currency].rate).toLocaleString()}
                    </Badge>
                  </div>
                  <Slider
                    value={[ote]}
                    onValueChange={(value) => setOte(value[0])}
                    min={50000}
                    max={250000}
                    step={5000}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>{currencies[currency].symbol}50k</span>
                    <span>{currencies[currency].symbol}250k</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-3 pt-4 border-t">
                  <Button 
                    onClick={handleSaveCalculation}
                    className="bg-black text-white hover:bg-gray-800 border-2 border-black"
                  >
                    <Save className="w-4 h-4 mr-2" />
                    Save
                  </Button>
                  <Button 
                    onClick={handleExport}
                    variant="outline"
                    className="border-2 border-black text-black hover:bg-[#FFDF00]"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Export
                  </Button>
                  <Button 
                    onClick={handleShare}
                    variant="outline"
                    className="border-2 border-black text-black hover:bg-[#FFDF00]"
                  >
                    <Share2 className="w-4 h-4 mr-2" />
                    Share
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Results Card */}
          <div className="space-y-6">
            <Card className="border-2 border-black shadow-lg">
              <CardHeader className="bg-[#FFDF00] border-b-2 border-black">
                <CardTitle className="text-black text-xl flex items-center gap-2">
                  <DollarSign className="w-5 h-5" />
                  Results
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div className="text-center">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <Clock className="w-5 h-5 text-gray-600" />
                    <span className="font-semibold text-black">Weekly Hours Saved</span>
                  </div>
                  <div className="text-3xl font-bold text-black">
                    {hoursSaved.toFixed(1)}
                  </div>
                  <div className="text-sm text-gray-600">hours per week</div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-black">Value/Week (Pay Rate)</span>
                    <span className="text-2xl font-bold text-black">
                      {currencies[currency].symbol}{Math.round(payRate).toLocaleString()}
                    </span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-black">Value/Week (Loaded)</span>
                    <span className="text-2xl font-bold text-black">
                      {currencies[currency].symbol}{Math.round(loaded).toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg border-2 border-gray-200">
                  <div className="text-center">
                    <div className="text-sm text-gray-600 mb-1">Annual Impact (Loaded)</div>
                    <div className="text-xl font-bold text-black">
                      {currencies[currency].symbol}{Math.round(loaded * 52).toLocaleString()}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Saved Calculations */}
            {savedCalculations.length > 0 && (
              <Card className="border-2 border-black shadow-lg">
                <CardHeader className="bg-[#FFDF00] border-b-2 border-black">
                  <CardTitle className="text-black text-lg">Saved Calculations</CardTitle>
                </CardHeader>
                <CardContent className="p-4 max-h-80 overflow-y-auto">
                  <div className="space-y-3">
                    {savedCalculations.slice(-5).reverse().map((calc) => (
                      <div 
                        key={calc.id}
                        className="p-3 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors"
                        onClick={() => loadCalculation(calc)}
                      >
                        <div className="flex justify-between items-start">
                          <div>
                            <div className="font-semibold text-sm">
                              {calc.meetings} meetings/day
                            </div>
                            <div className="text-xs text-gray-600">
                              {currencies[calc.currency]?.symbol}{calc.ote.toLocaleString()} OTE
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-bold text-sm">
                              {currencies[calc.currency]?.symbol}{calc.valueLoaded}/week
                            </div>
                            <div className="text-xs text-gray-600">{calc.savedAt}</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-12 text-center">
          <div className="bg-[#FFDF00] border-2 border-black rounded-lg p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-black mb-4">
              Ready to Start Saving Time?
            </h3>
            <p className="text-black mb-6 text-lg">
              Transform your meetings with Merlin's AI-powered research agent
            </p>
            <Button 
              asChild
              className="bg-black text-white hover:bg-gray-800 border-2 border-black text-lg px-8 py-3 h-auto"
            >
              <a 
                href="https://app.usemerlin.io" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2"
              >
                Sign up for a free trial
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </Button>
          </div>
        </div>

        {/* Footer Info */}
        <div className="mt-8 text-center text-gray-600">
          <p className="text-sm">
            Calculation assumes 18 minutes saved per meeting (from 20 to 2 minutes) × 5 days per week
          </p>
          <p className="text-sm mt-1">
            Loaded cost includes 29% multiplier for benefits and overhead
          </p>
        </div>
      </div>
    </div>
  );
};

export default MeetingValueCalculator;