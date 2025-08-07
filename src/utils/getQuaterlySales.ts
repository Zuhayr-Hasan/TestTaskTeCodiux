import { chartsData } from '../data/chartsData';

export function getQuarterlySales(data = chartsData) {
  // Month-to-quarter mapping
  const quarterMap: Record<string, keyof typeof quarterlyTotals> = {
    January: 'Q1',
    February: 'Q1',
    March: 'Q1',
    April: 'Q2',
    May: 'Q2',
    June: 'Q2',
    July: 'Q3',
    August: 'Q3',
    September: 'Q3',
    October: 'Q4',
    November: 'Q4',
    December: 'Q4',
  };

  // Initialize totals
  const quarterlyTotals = { Q1: 0, Q2: 0, Q3: 0, Q4: 0 };

  // Sum sales per quarter
  data.forEach((customer) => {
    customer.salesPerMonth.forEach(({ month, sales }) => {
      const quarter = quarterMap[month];
      quarterlyTotals[quarter] += sales;
    });
  });

  // Convert to desired format
  return Object.entries(quarterlyTotals).map(([name, sales]) => ({
    name,
    sales,
  }));
}

// Example usage
console.log(getQuarterlySales());
