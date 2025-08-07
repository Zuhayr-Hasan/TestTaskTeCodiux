"use client"
import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import calculateRegionSales from '@/utils/calculateRegionSales';
import { chartsData } from '@/data/chartsData';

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

const regionData = calculateRegionSales(chartsData)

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

  return (
    <div style={{ width: '100%', height: 200 }}>
      {/* <h3 className="text-lg font-semibold mb-4">Total Sales by Region</h3> */}
      <ResponsiveContainer width="100%" height={200}>
        <BarChart
          layout="vertical"
          data={regionData}
          margin={{ top: 10, right: 30, left: 0, bottom: 10 }}
          barCategoryGap={20}
        >
          <YAxis
            dataKey="region"
            type="category"
            tick={{ fill: '#1F2937', fontSize: 14, fontWeight: 500 }}
            axisLine={false}
            tickLine={false}
          />
          <XAxis type="number" hide />
          <Tooltip cursor={false} />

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
