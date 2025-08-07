"use client"

import React, { createContext } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import { chartsData } from '../../data/chartsData'

// ---------- Types ----------
type SalesEntry = {
  month: string;
  sales: number;
};

type User = {
  name: string;
  contact: string;
  lastInteraction: string;
  status: string;
  salesPerMonth: SalesEntry[];
  region: string;
};

type ChartDataPoint = {
  month: string;
  [userName: string]: string | number;
};

// ---------- Transform Function ----------
const getChartData = (users: User[]): ChartDataPoint[] => {
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];

  return months.map((month) => {
    const dataPoint: ChartDataPoint = { month };

    users.forEach((user) => {
      const monthData = user.salesPerMonth.find((m) => m.month === month);
      dataPoint[user.name] = monthData ? monthData.sales : 0;
    });

    return dataPoint;
  });
};

// ---------- Component ----------
const MultiUserSalesChart: React.FC = () => {
  const chartData = getChartData(chartsData);

  return (
    <div className="w-full h-[400px]">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Legend />

          {chartsData.map((user, index) => (
            <Line
              key={user.name}
              type="monotone"
              dataKey={user.name}
              stroke={`hsl(${(index * 60) % 360}, 70%, 50%)`}
              strokeWidth={2}
              dot={false}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default MultiUserSalesChart;
