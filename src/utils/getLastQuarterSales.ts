import { chartsData } from '../data/chartsData'; // adjust path as needed

type SalesMonth = {
  month: string;
  sales: number;
};

type User = {
  name: string;
  contact: string;
  lastInteraction: string;
  status: string;
  salesPerMonth: SalesMonth[];
  region: string;
};

const LAST_QUARTER_MONTHS = ['October', 'November', 'December'];

export function getLastQuarterSales(data: User[]): number {
  return data.reduce((totalSales, user) => {
    const q4Sales = user.salesPerMonth
      .filter((monthData) => LAST_QUARTER_MONTHS.includes(monthData.month))
      .reduce((userTotal, monthData) => userTotal + monthData.sales, 0);

    return totalSales + q4Sales;
  }, 0);
}

// Example usage:
const lastQuarterTotal = getLastQuarterSales(chartsData);
console.log("Last Quarter Sales Total:", lastQuarterTotal);
