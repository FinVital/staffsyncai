import React from 'react';
import { Activity, AlertCircle, Brain, Calendar, Clock, Settings, Thermometer, Users, Wind } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';
import { useNavigate } from 'react-router-dom';

const mockStaff = [
  { id: 1, name: 'Dr. Sarah Chen', role: 'Emergency', shift: 'Morning', hours: '32h' },
  { id: 2, name: 'Dr. James Wilson', role: 'ICU', shift: 'Morning', hours: '28h' },
  { id: 3, name: 'Dr. Emily Brown', role: 'Pediatrics', shift: 'Evening', hours: '36h' },
  { id: 4, name: 'Dr. Michael Lee', role: 'Surgery', shift: 'Night', hours: '0h' },
  { id: 5, name: 'Dr. Lisa Anderson', role: 'Emergency', shift: 'Morning', hours: '30h' },
  { id: 6, name: 'Dr. David Kim', role: 'ICU', shift: 'Evening', hours: '34h' },
];

const mockData = Array.from({ length: 24 }, (_, i) => ({
  time: `${String(i).padStart(2, '0')}:00`,
  patients: Math.floor(30 + Math.random() * 50),
}));

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();

  const handleAIPredictionClick = () => {
    navigate('/predictive');
  };

  return (
    <div className="p-6 bg-[#0f1520] min-h-screen text-white">
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-3">
          <Activity className="w-8 h-8 text-cyan-400" />
          <div>
            <h1 className="text-2xl font-bold">StaffSync AI</h1>
            <p className="text-gray-400">Over next two weeks</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-cyan-400">1-2</span>
          <span className="text-gray-400">Selected Levels</span>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Staff Grid */}
        <div className="col-span-9">
          <div className="grid grid-cols-2 gap-4 mb-6">
            {mockStaff.map((staff) => (
              <StaffCard key={staff.id} {...staff} />
            ))}
          </div>
          
          {/* Chart */}
          <div className="bg-[#1a1f2e] rounded-xl p-6">
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={mockData}>
                  <defs>
                    <linearGradient id="colorPatients" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2a303f" />
                  <XAxis dataKey="time" stroke="#4b5563" />
                  <YAxis stroke="#4b5563" />
                  <Area
                    type="monotone"
                    dataKey="patients"
                    stroke="#0ea5e9"
                    fillOpacity={1}
                    fill="url(#colorPatients)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Right Side Controls */}
        <div className="col-span-3 space-y-4">
          <div className="bg-[#1a1f2e] rounded-xl p-6">
            <CircularProgress value={75} size={160} />
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[
              { icon: <Brain />, action: handleAIPredictionClick },
              { icon: <Users /> },
              { icon: <Calendar /> },
              { icon: <Wind /> },
              { icon: <Activity /> },
              { icon: <Settings /> },
              { icon: <Clock /> },
              { icon: <AlertCircle /> },
              { icon: <Thermometer /> }
            ].map((item, i) => (
              <ControlButton 
                key={i} 
                icon={item.icon} 
                onClick={item.action}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-6 mt-6">
        <StatCard
          icon={<Users className="w-5 h-5" />}
          title="Active Staff"
          value="24/30"
          subtext="Optimal staffing level"
          trend="+5%"
          trendUp={true}
        />
        <StatCard
          icon={<Clock className="w-5 h-5" />}
          title="Average Shift Time"
          value="6.5h"
          subtext="Below burnout threshold"
          trend="-2%"
          trendUp={false}
        />
        <StatCard
          icon={<Brain className="w-5 h-5" />}
          title="AI Predictions"
          value="95%"
          subtext="Accuracy rate"
          trend="+3%"
          trendUp={true}
        />
        <StatCard
          icon={<AlertCircle className="w-5 h-5" />}
          title="Active Alerts"
          value="3"
          subtext="2 high priority"
          trend="0"
          trendUp={false}
        />
      </div>
    </div>
  );
};

interface StaffCardProps {
  name: string;
  role: string;
  shift: string;
  hours: string;
}

const StaffCard: React.FC<StaffCardProps> = ({ name, role, shift, hours }) => (
  <div className="bg-[#1a1f2e] rounded-xl p-4">
    <div className="flex items-center gap-3 mb-3">
      <div className="w-10 h-10 rounded-full bg-cyan-400/20 flex items-center justify-center">
        <Users className="w-5 h-5 text-cyan-400" />
      </div>
      <div>
        <h3 className="font-semibold">{name}</h3>
        <p className="text-sm text-cyan-400">{role}</p>
      </div>
    </div>
    <div className="flex justify-between items-center">
      <span className="text-gray-400">{shift}</span>
      <span className="text-cyan-400">{hours}</span>
    </div>
  </div>
);

interface CircularProgressProps {
  value: number;
  size: number;
}

const CircularProgress: React.FC<CircularProgressProps> = ({ value, size }) => {
  const strokeWidth = 10;
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#2a303f"
          strokeWidth={strokeWidth}
          fill="none"
        />
        {/* Progress circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#0ea5e9"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          fill="none"
          className="transition-all duration-500 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center flex-col">
        <span className="text-3xl font-bold">{value}%</span>
        <span className="text-sm text-gray-400">Efficiency</span>
      </div>
    </div>
  );
};

interface ControlButtonProps {
  icon: React.ReactNode;
  onClick?: () => void;
}

const ControlButton: React.FC<ControlButtonProps> = ({ icon, onClick }) => (
  <button 
    onClick={onClick}
    className="bg-[#1a1f2e] hover:bg-[#2a303f] transition-colors p-4 rounded-xl text-gray-400 hover:text-cyan-400"
  >
    {icon}
  </button>
);

interface StatCardProps {
  icon: React.ReactNode;
  title: string;
  value: string;
  subtext: string;
  trend: string;
  trendUp: boolean;
}

const StatCard: React.FC<StatCardProps> = ({ icon, title, value, subtext, trend, trendUp }) => (
  <div className="bg-[#1a1f2e] rounded-xl p-4">
    <div className="flex items-center gap-2 mb-3">
      <div className="text-gray-400">{icon}</div>
      <h3 className="text-gray-400">{title}</h3>
    </div>
    <div className="flex items-center justify-between">
      <div>
        <p className="text-xl font-bold mb-1">{value}</p>
        <p className="text-sm text-gray-500">{subtext}</p>
      </div>
      <span className={`text-sm ${trendUp ? 'text-green-400' : 'text-red-400'}`}>
        {trend}
      </span>
    </div>
  </div>
);