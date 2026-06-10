import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function RegionalPerformanceChart({ mockNodesData }: { mockNodesData?: any[] }) {
  const defaultData = [
    { time: 'T-00:10', USEast: 4000, EUWest: 2400, APAC: 2400 },
    { time: 'T-00:08', USEast: 3000, EUWest: 1398, APAC: 2210 },
    { time: 'T-00:06', USEast: 2000, EUWest: 9800, APAC: 2290 },
    { time: 'T-00:04', USEast: 2780, EUWest: 3908, APAC: 2000 },
    { time: 'T-00:02', USEast: 1890, EUWest: 4800, APAC: 2181 },
    { time: 'T-00:00', USEast: 2390, EUWest: 3800, APAC: 2500 }
  ];

  const data = mockNodesData || defaultData;

  return (
    <div className="w-full h-40 bg-black/50 rounded border border-zinc-900 mt-3 p-2">
        <span className="text-[9px] uppercase font-bold text-zinc-500 font-mono mb-2 block">Performance Divergence Monitoring</span>
        <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 0, right: 0, left: -25, bottom: 0 }}>
                <defs>
                    <linearGradient id="colorUSEast" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#34d399" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#34d399" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorEUWest" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#fb7185" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#fb7185" stopOpacity={0}/>
                    </linearGradient>
                </defs>
                <XAxis dataKey="time" stroke="#52525b" fontSize={9} />
                <YAxis stroke="#52525b" fontSize={9} />
                <Tooltip 
                    contentStyle={{ backgroundColor: '#09090b', borderColor: '#27272a', fontSize: '10px' }}
                    itemStyle={{ fontSize: '10px' }}
                />
                <Area type="monotone" dataKey="USEast" stroke="#34d399" fillOpacity={1} fill="url(#colorUSEast)" />
                <Area type="monotone" dataKey="EUWest" stroke="#fb7185" fillOpacity={1} fill="url(#colorEUWest)" />
            </AreaChart>
        </ResponsiveContainer>
    </div>
  );
}
