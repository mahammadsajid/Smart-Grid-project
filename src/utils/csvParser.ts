import { HouseholdReading } from "../types";

export interface ParsedCSVResult {
  readings: HouseholdReading[];
  summary: {
    totalRecords: number;
    householdsCount: number;
    minDate: string;
    maxDate: string;
    avgConsumption: number;
  };
}

/**
 * Parses smart meter CSV string and converts it to typed HouseholdReadings.
 * Supports flexible column headers matching the Kaggle datasets.
 */
export function parseSmartMeterCSV(csvText: string): ParsedCSVResult {
  const lines = csvText.split(/\r?\n/);
  if (lines.length < 2) {
    throw new Error("CSV file does not contain enough data (missing header or rows).");
  }

  // Detect delimiter (comma or semicolon)
  const headerLine = lines[0];
  const delimiter = headerLine.includes(";") ? ";" : ",";
  
  // Split headers and clean them up
  const headers = headerLine.split(delimiter).map(h => h.trim().replace(/^["']|["']$/g, ""));

  // Identify column indexes based on keywords
  let hhIdx = -1;
  let timeIdx = -1;
  let consIdx = -1;
  let voltIdx = -1;
  let tempIdx = -1;

  headers.forEach((header, idx) => {
    const hLower = header.toLowerCase();
    
    // Household mapping (e.g. LCLid, HouseholdID, id, household_id, MeterID)
    if (
      hLower.includes("lclid") || 
      hLower.includes("household") || 
      hLower.includes("meter") || 
      hLower === "id" || 
      hLower.includes("client") || 
      (hLower.includes("node") && !hLower.includes("voltage"))
    ) {
      if (hhIdx === -1) hhIdx = idx;
    }
    
    // Timestamp mapping (e.g. DateTime, date, timestamp, time, t_stamp)
    else if (
      hLower.includes("time") || 
      hLower.includes("date") || 
      hLower === "t" || 
      hLower === "ts"
    ) {
      if (timeIdx === -1) timeIdx = idx;
    }
    
    // Consumption mapping (e.g. KWH/hh, kWh, consumption, active_power, energy, kwh, kw, reading_value)
    else if (
      hLower.includes("kwh") || 
      hLower.includes("consumption") || 
      hLower.includes("power") || 
      hLower.includes("reading") || 
      hLower.includes("energy") || 
      hLower === "value" || 
      hLower === "val" || 
      hLower === "kw"
    ) {
      if (consIdx === -1) consIdx = idx;
    }
    
    // Voltage mapping
    else if (hLower.includes("volt") || hLower === "v") {
      voltIdx = idx;
    }
    
    // Temperature mapping
    else if (hLower.includes("temp") || hLower.includes("weather") || hLower === "t_avg") {
      tempIdx = idx;
    }
  });

  // Fallbacks if mapping is not fully matched
  if (consIdx === -1) {
    // If we can't find consumption, let's scan for numeric columns that isn't temperature/voltage
    for (let idx = 0; idx < headers.length; idx++) {
      if (idx !== hhIdx && idx !== timeIdx && idx !== voltIdx && idx !== tempIdx) {
        consIdx = idx;
        break;
      }
    }
  }

  // If still missing core files, use first 3 columns as default fallback assignment
  if (hhIdx === -1) hhIdx = 0;
  if (timeIdx === -1) timeIdx = headers.length > 1 ? 1 : 0;
  if (consIdx === -1) consIdx = headers.length > 2 ? 2 : 0;

  const readings: HouseholdReading[] = [];
  const uniqueHH = new Set<string>();
  let totalCons = 0;
  let minDateMs = Infinity;
  let maxDateMs = -Infinity;

  // Process data lines
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue; // Skip empty lines

    const values = line.split(delimiter).map(v => v.trim().replace(/^["']|["']$/g, ""));
    if (values.length < Math.max(hhIdx, timeIdx, consIdx) + 1) continue;

    const rawHH = values[hhIdx] || `HH-MOCKED-${(i % 10) + 1000}`;
    const rawTime = values[timeIdx] || new Date().toISOString();
    const rawCons = parseFloat(values[consIdx]);

    if (isNaN(rawCons)) continue; // Skip invalid consumption readings

    const consumption = +(rawCons).toFixed(2);
    const voltage = voltIdx !== -1 && !isNaN(parseFloat(values[voltIdx])) 
      ? +(parseFloat(values[voltIdx])).toFixed(1) 
      : +(238.5 + (Math.sin(i) * 2 - 1)).toFixed(1);

    const temperature = tempIdx !== -1 && !isNaN(parseFloat(values[tempIdx]))
      ? +(parseFloat(values[tempIdx])).toFixed(1)
      : +(20 + Math.cos(i / 10) * 5).toFixed(1);

    const carbonIntensity = Math.floor(180 + (consumption * 15) + (Math.sin(i) * 20));

    let tier: "Low" | "Medium" | "High" = "Medium";
    if (consumption < 1.5) tier = "Low";
    else if (consumption > 4.5) tier = "High";

    const timestamp = rawTime;
    const dateMs = Date.parse(timestamp);
    if (!isNaN(dateMs)) {
      if (dateMs < minDateMs) minDateMs = dateMs;
      if (dateMs > maxDateMs) maxDateMs = dateMs;
    }

    uniqueHH.add(rawHH);
    totalCons += consumption;

    readings.push({
      id: rawHH,
      timestamp,
      consumption,
      voltage,
      carbonIntensity,
      temperature,
      tier
    });
  }

  if (readings.length === 0) {
    throw new Error("No valid records could be parsed. Check headers and field types.");
  }

  const avgConsumption = +(totalCons / readings.length).toFixed(2);
  const minDate = minDateMs !== Infinity ? new Date(minDateMs).toLocaleDateString() : "N/A";
  const maxDate = maxDateMs !== -Infinity ? new Date(maxDateMs).toLocaleDateString() : "N/A";

  return {
    readings,
    summary: {
      totalRecords: readings.length,
      householdsCount: uniqueHH.size,
      minDate,
      maxDate,
      avgConsumption
    }
  };
}
