import { HouseholdReading, ModelMetrics, DashboardKPI, RecommendationItem, HeatmapPoint } from "./types";

// Generates an array of household records with realistic smart meter attributes
export const DEMO_HOUSEHOLD_IDS = [
  "HH-1042", "HH-1289", "HH-2130", "HH-3041", "HH-3759",
  "HH-4201", "HH-5112", "HH-6088", "HH-7140", "HH-8025"
];

const tiers: ("Low" | "Medium" | "High")[] = ["Low", "Medium", "High"];

export function generateInitialHouseholds(): HouseholdReading[] {
  const readings: HouseholdReading[] = [];
  const baseTime = new Date();
  
  for (let i = 0; i < 50; i++) {
    const hhId = DEMO_HOUSEHOLD_IDS[i % DEMO_HOUSEHOLD_IDS.length];
    const timeOffset = Math.floor(i / DEMO_HOUSEHOLD_IDS.length) * 3600000; // 1 hr steps back
    const readingTime = new Date(baseTime.getTime() - timeOffset);
    
    // Create base fluctuations
    const hour = readingTime.getHours();
    let baseLoad = 1.2; // kW general idle
    if (hour >= 7 && hour <= 9) baseLoad = 3.5; // Morning peak
    if (hour >= 18 && hour <= 22) baseLoad = 5.8; // Night peak
    
    // Add random variation to feel organic
    const consumption = Math.max(0.2, +(baseLoad * (0.85 + Math.random() * 0.3)).toFixed(2));
    const voltage = +(238.5 + (Math.random() * 4 - 2)).toFixed(1);
    const carbonIntensity = Math.floor(180 + Math.random() * 120); // gCO2/kWh
    const temperature = +(18 + Math.cos(((hour - 14) * Math.PI) / 12) * 6 + (Math.random() * 1 - 0.5)).toFixed(1);
    
    // Determine tier
    let tier: "Low" | "Medium" | "High" = "Medium";
    if (consumption < 1.5) tier = "Low";
    else if (consumption > 4.5) tier = "High";
    
    readings.push({
      id: hhId,
      timestamp: readingTime.toISOString(),
      consumption,
      voltage,
      carbonIntensity,
      temperature,
      tier
    });
  }
  
  return readings;
}

// Generates multi-hour simulated readings for line charts
export function generateHistoricData(householdId: string = "All", days: number = 7): { labels: string[], values: number[] } {
  const labels: string[] = [];
  const values: number[] = [];
  const now = new Date();
  
  // Total hours to generate
  const hours = days * 24;
  for (let i = hours; i >= 0; i -= 2) { // 2-hr intervals to make chart neat
    const time = new Date(now.getTime() - i * 3600 * 1000);
    const hr = time.getHours();
    
    // Base loads based on real grid factors
    let base = 2.1;
    if (hr >= 7 && hr <= 9) base = 4.2;
    if (hr >= 17 && hr <= 21) base = 6.4;
    if (hr >= 1 && hr <= 5) base = 0.8; // Night valleys
    
    // Add weekly rhythm (lower over weekends slightly, or higher depending on HH)
    const isWeekend = time.getDay() === 0 || time.getDay() === 6;
    if (isWeekend) {
      base = base * 0.9 + Math.sin(hr * Math.PI / 12) * 0.8;
    }
    
    const multiplier = householdId === "All" ? 420 : 1.1; // Grid aggregated vs single household
    const activeVal = +(base * multiplier * (0.9 + Math.random() * 0.2)).toFixed(1);
    
    // Neat formatting: "Jun 18, 14:00"
    const datenm = time.toLocaleDateString("en-US", { month: "short", day: "numeric" });
    const timenm = `${String(hr).padStart(2, "0")}:00`;
    labels.push(`${datenm} ${timenm}`);
    values.push(activeVal);
  }
  
  return { labels, values };
}

// Model Specifications with 24 Hours predictions vs actual
const hours24 = Array.from({ length: 24 }, (_, i) => `${String(i).padStart(2, "0")}:00`);

const actualEnergyProfile24 = [
  240, 210, 190, 180, 185, 205, 310, 420, 480, 450, 410, 395, 
  380, 370, 385, 410, 490, 610, 680, 710, 640, 520, 380, 290
];

export const FORECAST_MODELS: ModelMetrics[] = [
  {
    id: "lstm",
    name: "LSTM",
    displayName: "LSTM Deep Neural Network",
    accuracy: 98.6,
    mae: 1.45,
    description: "Long Short-Term Memory recurrent neural network tailored to capturing complex multi-day sequential dependencies and environmental variables (temperature, radiation). Excellent accuracy for highly variable residential nodes.",
    predictions: hours24.map((time, idx) => {
      const act = actualEnergyProfile24[idx];
      // LSTM is highly accurate but slightly smooths extreme peaks
      const noise = idx === 19 ? -15 : (Math.random() * 8 - 4);
      return {
        timeLabel: time,
        actual: act,
        predicted: +(act + noise).toFixed(1)
      };
    })
  },
  {
    id: "arima",
    name: "ARIMA",
    displayName: "ARIMA (Autoregressive Integrated Moving Average)",
    accuracy: 92.1,
    mae: 4.88,
    description: "Classic statistical linear baseline model focusing on auto-correlation and seasonal patterns. Shows moderate lag on instant weather anomalies or massive temperature switches, but delivers highly consistent mid-day forecasting.",
    predictions: hours24.map((time, idx) => {
      const act = actualEnergyProfile24[idx];
      // ARIMA lag: slightly delayed response to sudden slopes
      let arimaPred = act;
      if (idx > 0) {
        arimaPred = actualEnergyProfile24[idx - 1] * 0.8 + act * 0.2 + (Math.random() * 20 - 10);
      } else {
        arimaPred = act - 15;
      }
      return {
        timeLabel: time,
        actual: act,
        predicted: +(Math.max(100, arimaPred)).toFixed(1)
      };
    })
  },
  {
    id: "xgboost",
    name: "XGBoost",
    displayName: "XGBoost Gradient Tree Boosting",
    accuracy: 96.4,
    mae: 2.31,
    description: "Highly optimized gradient boosted decision trees. Leverages meteorological factors and temporal indexes. Fast to train, excellent for structural data, though slightly over-predicts rapid ramp downs.",
    predictions: hours24.map((time, idx) => {
      const act = actualEnergyProfile24[idx];
      // XGBoost overshoots transient sections slightly
      const errorFactor = (idx >= 21) ? 18 : (Math.random() * 14 - 7);
      return {
        timeLabel: time,
        actual: act,
        predicted: +(act + errorFactor).toFixed(1)
      };
    })
  }
];

// Weekday vs Weekend Hourly Heatmap Profiles
export const DEMAND_HEAT_DATA: HeatmapPoint[] = hours24.map((time, hr) => {
  // Weekday curves: Morning spike (7am-9am), Evening peak (6pm-10pm)
  let wkday = 220;
  if (hr >= 7 && hr <= 9) wkday = 490;
  else if (hr >= 10 && hr <= 16) wkday = 340;
  else if (hr >= 18 && hr <= 22) wkday = 680;
  else if (hr >= 0 && hr <= 5) wkday = 160;

  // Weekend curves: Distributed midday leisure load (11am-4pm), lower night spike
  let wkend = 280;
  if (hr >= 11 && hr <= 16) wkend = 510;
  else if (hr >= 18 && hr <= 21) wkend = 550;
  else if (hr >= 0 && hr <= 5) wkend = 190;

  // Add minute variance to design a robust baseline
  return {
    hour: hr,
    weekdayVal: +(wkday * (0.95 + Math.random() * 0.1)).toFixed(1),
    weekendVal: +(wkend * (0.95 + Math.random() * 0.1)).toFixed(1)
  };
});

// Primary Grid Optimization KPIs
export const GRID_KPIS: DashboardKPI[] = [
  {
    id: "peak-reduction",
    title: "Peak Demand Reduction",
    value: "14.8",
    unit: "%",
    changeValue: "+2.4% over benchmark",
    isPositive: true,
    description: "Peak-shaving ratio during high-load grid intervals (18:00 - 22:00)."
  },
  {
    id: "wastage-saved",
    title: "Energy Wastage Saved",
    value: "84,290",
    unit: "kWh",
    changeValue: "+12,140 kWh this month",
    isPositive: true,
    description: "Avoided excess thermal starter generation owing to advanced forecasted standby reserves."
  },
  {
    id: "cost-savings",
    title: "Associated Grid Savings",
    value: "42,145",
    unit: "$",
    changeValue: "18.5% total OpEx decrease",
    isPositive: true,
    description: "Net operational expense saved by battery discharge targeting and carbon pricing offsets."
  },
  {
    id: "stability-score",
    title: "Grid Stability Index",
    value: "98.4",
    unit: "%",
    changeValue: "Optimal range (98.0-99.5%)",
    isPositive: true,
    description: "Mean voltage frequency synchrony ratio under extreme forecasted distribution spikes."
  }
];

// Grid Recommendations
export const GRID_RECOMMENDATIONS: RecommendationItem[] = [
  {
    id: "rec-1",
    title: "Deploy Automated HVAC Load Curtailment",
    impact: "Reduces peak evening surge by 45 kW",
    impactType: "success",
    priority: "High",
    category: "Demand Response",
    detail: "Our LSTM model forecasts a massive evening spike at 18:30 due to extreme temperature thresholds. Deploying automatic 1.5°C thermostat increments to Tier-3 (High Consumption) residential nodes between 18:00 and 19:30 will shave off local node saturation peaks safely.",
    actionableStep: "Trigger pre-cooling scripts for participating buildings at 16:30, then initiate a rolling 90-minute curtailment protocol starting at 18:00."
  },
  {
    id: "rec-2",
    title: "Pre-empt Battery Storage Charging Dispatch",
    impact: "Saves up to $8,400 in distribution charges",
    impactType: "info",
    priority: "High",
    category: "ESS Optimization",
    detail: "During weekends, the midday solar generation curve yields a supply surplus between 11:00 and 15:00, visible in our weekend load metrics. Dispatch charging commands to Node-B Substation battery arrays during this clean window to prevent curtailment and ready the cells for evening support.",
    actionableStep: "Schedule dynamic charging dispatch starting at 11:15 to charge localized utility-scale batteries (totalling 2.4MWh storage) up to 92% capacity."
  },
  {
    id: "rec-3",
    title: "Dispatch Industrial Load Offsetting",
    impact: "Lowers carbon offset intensity by 24%",
    impactType: "warning",
    priority: "Medium",
    category: "Generation Sourcing",
    detail: "ARIMA predictions highlight a significant wind generation lull tomorrow afternoon coupled with medium consumer requirements. Dispatch optional offsets to industrial production partners to defer high-wattage heavy-machinery cycles to windier midnight intervals.",
    actionableStep: "Send programmatic load-shifting notifications to registered high-density manufacturing partners, offering a 12% spot rate discount for shift offsets."
  }
];
