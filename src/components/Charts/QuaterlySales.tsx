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
import {
  BarChart,
  Bar,
  LabelList,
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

  const quarterlyData = [
    { name: 'Q1', sales: 50000 },
    { name: 'Q2', sales: 60000 },
    { name: 'Q3', sales: 70000 },
    { name: 'Q4', sales: 70000 },
  ];

  return (
    <div className="w-full">
      <ResponsiveContainer width="40%" height={150}>
        <BarChart data={quarterlyData} barCategoryGap={30}>
          <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#4B5563', fontSize: 12 }} />
          <Tooltip cursor={{ fill: 'transparent' }} />
          <Bar
            dataKey="sales"
            fill="#eee" // light gray
            barSize={20}
            radius={[4, 4, 0, 0]}
          >
            <LabelList dataKey="sales" position="top" content={() => null} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default MultiUserSalesChart;
