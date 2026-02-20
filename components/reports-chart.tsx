'use client';
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

export default function ReportsChart({ metrics }: { metrics: any[] }) {
  return (
    <div className="card-premium mt-4 h-80 p-4">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={metrics}>
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="revenueBrl" stroke="#8b5cf6" />
          <Line type="monotone" dataKey="orders" stroke="#22d3ee" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
