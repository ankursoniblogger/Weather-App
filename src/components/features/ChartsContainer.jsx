import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900/90 border border-white/10 p-3 rounded-lg shadow-xl backdrop-blur-sm">
        <p className="text-slate-300 text-xs mb-1">{label}</p>
        <p className="text-sky-400 font-bold text-lg">
          {payload[0].value}°
        </p>
      </div>
    );
  }
  return null;
};

const ChartsContainer = ({ data }) => {
  // Expecting data to be format: [{ time: '10:00', temp: 22 }, ...]
  
  // Mock data if none provided (for visualization during dev)
  const chartData = data || [
    { time: 'Now', temp: 22 },
    { time: '13:00', temp: 23 },
    { time: '14:00', temp: 24 },
    { time: '15:00', temp: 25 },
    { time: '16:00', temp: 24 },
    { time: '17:00', temp: 22 },
    { time: '18:00', temp: 20 },
    { time: '19:00', temp: 19 },
    { time: '20:00', temp: 18 },
  ];

  return (
    <div className="w-full h-[300px] mt-4">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={chartData}
          margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
        >
          <defs>
            <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#38bdf8" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
          <XAxis 
            dataKey="time" 
            stroke="#94a3b8" 
            fontSize={12} 
            tickLine={false} 
            axisLine={false}
          />
          <YAxis 
            stroke="#94a3b8" 
            fontSize={12} 
            tickLine={false} 
            axisLine={false}
            tickFormatter={(value) => `${value}°`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area 
            type="monotone" 
            dataKey="temp" 
            stroke="#38bdf8" 
            strokeWidth={3}
            fillOpacity={1} 
            fill="url(#colorTemp)" 
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ChartsContainer;
