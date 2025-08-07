import { chartsData } from '../data/chartsData';

type SalesMonth = {
  month: string;
  sales: number;
};

type ChartEntry = {
  name: string;
  contact: string;
  lastInteraction: string;
  status: string;
  salesPerMonth: SalesMonth[];
  region: string;
};

type RegionData = {
  region: string;
  totalSales: number;
};

export default function calculateRegionSales(data: ChartEntry[]): RegionData[] {
  const regionSalesMap: Record<string, number> = {};

  data.forEach((entry) => {
    const region = entry.region.toLowerCase();

    const totalSalesForUser = entry.salesPerMonth.reduce(
      (sum, month) => sum + month.sales,
      0
    );

    if (regionSalesMap[region]) {
      regionSalesMap[region] += totalSalesForUser;
    } else {
      regionSalesMap[region] = totalSalesForUser;
    }
  });

  const regionData: RegionData[] = Object.entries(regionSalesMap).map(
    ([region, totalSales]) => ({
      region: region.charAt(0).toUpperCase() + region.slice(1),
      totalSales,
    })
  );

  return regionData;
}

// Example usage
const regionData = calculateRegionSales(chartsData);
console.log(regionData);
