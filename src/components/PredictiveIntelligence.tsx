import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Activity, ArrowLeft, Cloud, Calendar, Brush as Virus, Building, Brain } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';

const mockForecastData = Array.from({ length: 14 }, (_, i) => ({
  day: `Day ${i + 1}`,
  patients: Math.floor(80 + Math.random() * 40),
  predicted: Math.floor(75 + Math.random() * 45)
}));

const predictionFactors = [
  {
    icon: <Calendar className="w-5 h-5" />,
    title: "Seasonal Trends",
    value: "High Impact",
    detail: "Winter flu season peak expected"
  },
  {
    icon: <Cloud className="w-5 h-5" />,
    title: "Weather Conditions",
    value: "Moderate",
    detail: "Upcoming storm system"
  },
  {
    icon: <Building className="w-5 h-5" />,
    title: "Local Events",
    value: "Low Impact",
    detail: "No major events scheduled"
  },
  {
    icon: <Virus className="w-5 h-5" />,
    title: "Disease Surveillance",
    value: "Elevated",
    detail: "Respiratory infections trending up"
  }
];

export const PredictiveIntelligence: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="text-white">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/')}
            className="p-2 rounded-lg bg-[#1a1f2e] hover:bg-[#2a303f] text-cyan-400"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div className="flex items-center gap-3">
            <Brain className="w-8 h-8 text-cyan-400" />
            <div>
              <h1 className="text-2xl font-bold">Predictive Staffing Intelligence</h1>
              <p className="text-gray-400">AI-driven predictions for optimal staffing</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Activity className="w-6 h-6 text-cyan-400" />
          <span className="text-xl font-bold text-cyan-400">95%</span>
          <span className="text-gray-400">Prediction Accuracy</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-12 gap-6">
        {/* Left Side - Forecast Chart */}
        <div className="col-span-8 bg-[#1a1f2e] rounded-xl p-6">
          <h2 className="text-xl font-bold mb-6">Patient Volume Forecast</h2>
          <div className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockForecastData}>
                <defs>
                  <linearGradient id="colorPatients" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a303f" />
                <XAxis dataKey="day" stroke="#4b5563" />
                <YAxis stroke="#4b5563" />
                <Area
                  type="monotone"
                  dataKey="patients"
                  stroke="#0ea5e9"
                  fillOpacity={1}
                  fill="url(#colorPatients)"
                  name="Actual Patients"
                />
                <Area
                  type="monotone"
                  dataKey="predicted"
                  stroke="#22c55e"
                  fillOpacity={1}
                  fill="url(#colorPredicted)"
                  name="Predicted Volume"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right Side - Prediction Factors */}
        <div className="col-span-4 space-y-4">
          {predictionFactors.map((factor, index) => (
            <div key={index} className="bg-[#1a1f2e] rounded-xl p-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="text-cyan-400">
                  {factor.icon}
                </div>
                <div>
                  <h3 className="text-sm text-gray-400">{factor.title}</h3>
                  <p className="text-lg font-bold">{factor.value}</p>
                </div>
              </div>
              <p className="text-sm text-gray-500">{factor.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Section - FHIR Integration Status */}
      <div className="mt-6 bg-[#1a1f2e] rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">Data Integration Status</h2>
          <span className="px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-sm">
            Active
          </span>
        </div>
        <div className="grid grid-cols-3 gap-6">
          <div>
            <h3 className="text-sm text-gray-400 mb-1">FHIR Patient Data</h3>
            <p className="text-lg font-bold text-cyan-400">Real-time Sync</p>
          </div>
          <div>
            <h3 className="text-sm text-gray-400 mb-1">Public Health Data</h3>
            <p className="text-lg font-bold text-cyan-400">Updated Hourly</p>
          </div>
          <div>
            <h3 className="text-sm text-gray-400 mb-1">Weather API</h3>
            <p className="text-lg font-bold text-cyan-400">15min Intervals</p>
          </div>
        </div>
      </div>
    </div>
  );
};