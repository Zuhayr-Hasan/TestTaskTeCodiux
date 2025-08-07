import React from 'react'
import QuaterlySales from '../../../components/Charts/QuaterlySales'
import CustomerDistribution from '../../../components/Charts/CustomerDistribution'
import { chartsData } from '../../../../src/data/chartsData';
import { getLastQuarterSales } from '@/utils/getLastQuarterSales';

const SalesPerformance: React.FC = () => {
  return (
    <div>
      <h2>Sales Performance</h2>

      <div className="flex">
        {/* Left Column */}
        <div className="w-1/2 p-4">
          <p className="font-semibold">Quarterly Sales</p>
          <p className="text-xl font-bold">$ {getLastQuarterSales(chartsData)}</p>
          <p className="text-sm text-gray-500">
            Last Quarter <span className="text-green-500">+15%</span>
          </p>
          <div className="mt-4">
            <QuaterlySales />
          </div>
        </div>

        {/* Right Column */}
        <div className="w-1/2 p-4">
          <p className="font-semibold">Customer Distribution by Region</p>
          <p className="text-xl font-bold">1000 Customers</p>
          <p className="text-sm text-gray-500">
            Current <span className="text-green-500">+5%</span>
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
