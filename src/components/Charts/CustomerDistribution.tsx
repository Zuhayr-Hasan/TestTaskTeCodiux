"use client"
import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  LabelList,
} from 'recharts';
import { chartsData } from '../../data/chartsData';

// Type definitions
interface SalesData {
  month: string;
  sales: number;
}

interface User {
  name: string;
  contact: string;
  lastInteraction: string;
  status: string;
  region: string;
  salesPerMonth: SalesData[];
}

interface Props {
  data: User[];
}

const regionData = [
  { region: 'North', totalSales: 200 },
  { region: 'South', totalSales: 400 },
  { region: 'East', totalSales: 800 },
  { region: 'West', totalSales: 300 },
];

const RegionSalesBarChart: React.FC<Props> = ({ data }) => {
  // Calculate total sales by region
  const salesByRegion: Record<string, number> = {};

  data.forEach((user) => {
    const totalSales = user.salesPerMonth.reduce((acc, curr) => acc + curr.sales, 0);
    if (salesByRegion[user.region]) {
      salesByRegion[user.region] += totalSales;
    } else {
      salesByRegion[user.region] = totalSales;
    }
  });

  // Prepare data for recharts
  const chartsData = Object.entries(salesByRegion).map(([region, totalSales]) => ({
    region,
    totalSales,
  }));

  return (
    <div style={{ width: '100%', height: 200 }}>
      {/* <h3 className="text-lg font-semibold mb-4">Total Sales by Region</h3> */}
      <ResponsiveContainer width="100%" height={200}>
        <BarChart
          layout="vertical"
          data={regionData}
          margin={{ top: 10, right: 30, left: 30, bottom: 10 }}
          barCategoryGap={20}
        >
          <YAxis dataKey="region" type="category" tick={{ fill: '#1F2937', fontSize: 14, fontWeight: 500 }} axisLine={false} tickLine={false} />
          <XAxis type="number" hide />
          <Tooltip cursor={false} />
          <Bar
            dataKey="totalSales"
            fill="#E5E7EB"
            barSize={20}
            radius={[0, 2, 2, 0]}
          />
          <Bar
            dataKey="totalSales"
            fill="#eee"
            barSize={20}
            radius={[0, 2, 2, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default RegionSalesBarChart;
