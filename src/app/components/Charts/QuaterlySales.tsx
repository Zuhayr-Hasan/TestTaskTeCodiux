import React from 'react';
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

// ---------- Dummy data (replace with your API data) ----------
// const users: User[] = [
//   {
//     name: 'John Doe',
//     contact: '+1-202-555-0123',
//     lastInteraction: '2025-05-20',
//     status: 'active',
//     region: 'north',
//     salesPerMonth: [
//       { month: 'January', sales: 2500 },
//       { month: 'February', sales: 2400 },
//       { month: 'March', sales: 2300 },
//       { month: 'April', sales: 2600 },
//       { month: 'May', sales: 2700 },
//       { month: 'June', sales: 2800 },
//       { month: 'July', sales: 2900 },
//       { month: 'August', sales: 3000 },
//       { month: 'September', sales: 3100 },
//       { month: 'October', sales: 3200 },
//       { month: 'November', sales: 3300 },
//       { month: 'December', sales: 3400 },
//     ],
//   },
//   {
//     name: 'Jane Smith',
//     contact: '+1-202-555-0189',
//     lastInteraction: '2025-04-15',
//     status: 'inactive',
//     region: 'south',
//     salesPerMonth: [
//       { month: 'January', sales: 400 },
//       { month: 'February', sales: 450 },
//       { month: 'March', sales: 500 },
//       { month: 'April', sales: 600 },
//       { month: 'May', sales: 550 },
//       { month: 'June', sales: 580 },
//       { month: 'July', sales: 620 },
//       { month: 'August', sales: 640 },
//       { month: 'September', sales: 700 },
//       { month: 'October', sales: 720 },
//       { month: 'November', sales: 750 },
//       { month: 'December', sales: 800 },
//     ],
//   },
// ];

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
