import React from 'react'
import QuaterlySales from '../../../components/Charts/QuaterlySales'
import CustomerDistribution from '../../../components/Charts/CustomerDistribution'
import { chartsData } from '../../../../src/data/chartsData';
import { getLastQuarterSales } from '@/utils/getLastQuarterSales';

const SalesPerformance: React.FC = () => {
  return (
    <div>
      <h2>Sales Performance</h2>

      <div>
        <p>Quartely Sales</p>
        <p>$ ${getLastQuarterSales(chartsData)}</p>
        <p>Last Quarter <span>+15%</span></p>
        <div>
          <QuaterlySales />
        </div>
      </div>

      <div>
        <p>Customer Distribution by Region</p>
        <p>1000 Customers</p>
        <p>Current <span>+5%</span></p>
        <div>
          <CustomerDistribution data={chartsData} />
        </div>
      </div>
    </div>
  );
};

export default SalesPerformance
