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
    <div style={{ width: '100%', height: 400 }}>
      {/* <h3 className="text-lg font-semibold mb-4">Total Sales by Region</h3> */}
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={chartsData}
          layout="vertical"
          margin={{ top: 20, right: 30, left: 80, bottom: 20 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis type="number" />
          <YAxis dataKey="region" type="category" />
          <Tooltip />
          <Bar dataKey="totalSales" fill="#8884d8">
            <LabelList dataKey="totalSales" position="right" />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default RegionSalesBarChart;
