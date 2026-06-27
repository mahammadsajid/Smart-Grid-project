export interface HouseholdReading {
  id: string;
  timestamp: string;
  consumption: number; // kWh
  voltage: number; // V
  carbonIntensity: number; // gCO2/kWh
  temperature: number; // °C
  tier: "Low" | "Medium" | "High";
}

export interface ForecastPoint {
  timeLabel: string;
  actual: number;
  predicted: number;
}

export interface ModelMetrics {
  id: string;
  name: string;
  displayName: string;
  accuracy: number; // %
  mae: number; // kWh
  description: string;
  whyUsed: string;
  whatItShowed: string;
  predictions: ForecastPoint[];
}

export interface DashboardKPI {
  id: string;
  title: string;
  value: string | number;
  unit?: string;
  changeValue: string;
  isPositive: boolean;
  description: string;
  subValue?: string;
}

export interface RecommendationItem {
  id: string;
  title: string;
  impact: string;
  impactType: "success" | "info" | "warning";
  priority: "High" | "Medium" | "Low";
  category: string;
  detail: string;
  actionableStep: string;
}

export interface HeatmapPoint {
  hour: number;
  weekdayVal: number;
  weekendVal: number;
}
