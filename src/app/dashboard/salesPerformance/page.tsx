import React from 'react'
import QuaterlySales from '../../../components/Charts/QuaterlySales'
import CustomerDistribution from '../../../components/Charts/CustomerDistribution'
import { chartsData } from '../../../../src/data/chartsData';
import { getLastQuarterSales } from '@/utils/getLastQuarterSales';

const SalesPerformance: React.FC = () => {
  return (
    <div className="mt-8">
      <h2 className="font-bold text-[18px]">Sales Performance</h2>

      <div className="flex mt-5 gap-5">
        {/* Left Column */}
        <div className="w-1/2 p-4 border rounded-lg">
          <p className="font-semibold text-[14px]">Quarterly Sales</p>
          <p className="text-3xl font-bold mt-2">${getLastQuarterSales(chartsData)}</p>
          <p className="mt-3 text-sm text-gray-500">
            Last Quarter <span className="text-green-800">+15%</span>
          </p>
          <div className="mt-4">
            <QuaterlySales />
          </div>
        </div>

        {/* Right Column */}
        <div className="w-1/2 p-4 border rounded-lg">
          <p className="font-semibold text-[14px]">Customer Distribution by Region</p>
          <p className="text-3xl font-bold mt-2">1000 Customers</p>
          <p className="mt-3 text-sm text-gray-500">
            Current <span className="text-green-800">+5%</span>
          </p>
          <div className="mt-4">
            <CustomerDistribution data={chartsData} />
          </div>
        </div>
      </div>

    </div>
  );
};

export default SalesPerformance
