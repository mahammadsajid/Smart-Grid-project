import React, { useState, useEffect, useRef, useMemo } from "react";
import { 
  generateInitialHouseholds, 
  generateHistoricData, 
  FORECAST_MODELS, 
  DEMAND_HEAT_DATA, 
  GRID_KPIS, 
  GRID_RECOMMENDATIONS, 
  DEMO_HOUSEHOLD_IDS 
} from "./mockData";
import { parseSmartMeterCSV } from "./utils/csvParser";
import { HouseholdReading } from "./types";
const gridBackgroundImg = "/src/assets/images/smart_grid_bg_1782149272606.jpg";
import { KPICards } from "./components/KPICards";
import { ModelForecastCard } from "./components/ModelForecastCard";
import { RecommendationsPanel } from "./components/RecommendationsPanel";
import { 
  Activity, 
  Filter, 
  Radio, 
  Database, 
  Cpu, 
  TrendingUp, 
  Sun, 
  Thermometer, 
  ArrowUpRight, 
  Clock, 
  Layers, 
  Shuffle,
  ChevronRight,
  Info,
  Building,
  CheckCircle,
  Zap,
  Globe,
  HelpCircle,
  Sparkles,
  Sliders,
  X
} from "lucide-react";

function StateEmblem() {
  return (
    <svg className="h-10 w-9 text-amber-500 fill-current shrink-0 filter drop-shadow-[0px_0px_3px_rgba(245,158,11,0.25)]" viewBox="0 0 100 125" xmlns="http://www.w3.org/2000/svg">
      {/* 3 lions outline with golden gradients */}
      <path d="M50,11 C45.5,11 41.5,13.5 41.5,17.5 C41.5,19.5 43.5,21.5 44.5,22.5 C42.5,24.5 40.5,27.5 40.5,31.5 C40.5,35.5 43.5,38.5 47.5,39.5 C45.5,41.5 43.5,44.5 43.5,48.5 L43.5,64.5 C40.5,66.5 37.5,68.5 37.5,72.5 C37.5,76.5 42.5,78.5 50.5,78.5 C58.5,78.5 63.5,76.5 63.5,72.5 C63.5,68.5 60.5,66.5 57.5,64.5 L57.5,48.5 C57.5,44.5 55.5,41.5 53.5,39.5 C57.5,38.5 60.5,35.5 60.5,31.5 C60.5,27.5 58.5,24.5 56.5,22.5 C57.5,21.5 59.5,19.5 59.5,17.5 C59.5,13.5 55.5,11 50.5,11 Z" fill="#f59e0b" />
      <path d="M36,21 C32.5,21 30.5,23 30.5,27 C30.5,29 31.5,31 32.5,32 C30.5,34 28.5,37 28.5,41 C28.5,45 31.5,48 35.5,49 C34.5,51 33.5,54 33.5,58 L33.5,64 C31.5,65 30.5,67 30.5,70 C30.5,73 34.5,75 39.5,75 L40.5,69 L42.5,62 L42.5,61 L42.5,46 C40.5,45 39.5,43 38.5,40 C41.5,41 42.5,38 42.5,35 C42.5,31 41.5,28 39.5,26 C40.5,25 41.5,23 41.5,21 C41.5,17 39.5,21 36,21 Z" fill="#d97706" opacity="0.8" />
      <path d="M64,21 C67.5,21 69.5,23 69.5,27 C69.5,29 68.5,31 67.5,32 C69.5,34 71.5,37 71.5,41 C71.5,45 68.5,48 64.5,49 C65.5,51 66.5,54 66.5,58 L66.5,64 C68.5,65 69.5,67 69.5,70 C69.5,73 65.5,75 60.5,75 L59.5,69 L57.5,62 L57.5,61 L57.5,46 C59.5,45 60.5,43 61.5,40 C58.5,41 57.5,38 57.5,35 C57.5,31 58.5,28 60.5,26 C59.5,25 58.5,23 58.5,21 C58.5,17 60.5,21 64,21 Z" fill="#d97706" opacity="0.8" />
      {/* Abacus pedestal separator */}
      <rect x="25" y="78" width="50" height="4" rx="1.5" fill="#f59e0b" />
      {/* Ashoka Chakra with 24 lines in the center */}
      <circle cx="50" cy="80" r="5" fill="#000080" stroke="#fff" strokeWidth="1" />
      <circle cx="50" cy="80" r="1.5" fill="#fff" />
      {/* Accent bands */}
      <rect x="20" y="84" width="60" height="2" fill="#FF9933" />
      <rect x="20" y="86" width="60" height="2" fill="#128807" />
      {/* Devanagari Satyameva Jayate (सत्यमेव जयते) written cleanly */}
      <text x="50" y="99" fill="#f59e0b" className="font-sans text-[9px] tracking-[1px] font-extrabold text-center" textAnchor="middle">सत्यमेव जयते</text>
      <text x="50" y="108" fill="#94a3b8" className="font-mono text-[7px] uppercase tracking-widest text-center" textAnchor="middle">Govt of India</text>
    </svg>
  );
}

function NationalSmartGridLogo() {
  return (
    <div className="relative h-11 w-11 shrink-0 select-none flex items-center justify-center filter drop-shadow-[0_1px_3px_rgba(0,0,0,0.15)]">
      {/* Three color border arcs representing Indian flag */}
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="46" stroke="#FF9933" strokeWidth="4.5" fill="none" strokeDasharray="135 300" strokeDashoffset="2" strokeLinecap="round" />
        <circle cx="50" cy="50" r="46" stroke="#FFFFFF" strokeWidth="4.5" fill="none" strokeDasharray="135 300" strokeDashoffset="137" strokeLinecap="round" />
        <circle cx="50" cy="50" r="46" stroke="#128807" strokeWidth="4.5" fill="none" strokeDasharray="135 300" strokeDashoffset="272" strokeLinecap="round" />
      </svg>
      {/* Central circular layout with rotating Ashoka Chakra background */}
      <div className="absolute inset-[4.5px] rounded-full bg-slate-900 border border-slate-750 flex flex-col items-center justify-center text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20 flex items-center justify-center scale-110">
          <svg className="h-full w-full text-blue-400 stroke-current animate-spin" style={{ animationDuration: '24s' }} viewBox="0 0 100 100" fill="none">
            <circle cx="50" cy="50" r="40" strokeWidth="2" />
            <circle cx="50" cy="50" r="8" strokeWidth="1.5" />
            {Array.from({ length: 24 }).map((_, i) => (
              <line
                key={i}
                x1="50"
                y1="50"
                x2={50 + 40 * Math.cos((i * 15 * Math.PI) / 180)}
                y2={50 + 40 * Math.sin((i * 15 * Math.PI) / 180)}
                strokeWidth="1.5"
              />
            ))}
          </svg>
        </div>
        <span className="font-display font-black text-[11px] tracking-tight text-white relative z-10 leading-none">SG</span>
        <span className="text-[5.5px] font-mono font-bold text-amber-400 relative z-10 uppercase mt-0.5 tracking-wider leading-none">INDIA</span>
      </div>
    </div>
  );
}

const getOfficialNodeLabel = (id: string, language: "EN" | "HI" = "EN") => {
  if (id === "All") return language === "EN" ? "All Chennai Smart Meters" : "सभी चेन्नई स्मार्ट मीटर";
  if (id.startsWith("HH-1042")) return language === "EN" ? "Tandalam Residential (HH-1042)" : "तांडलम आवासीय (HH-1042)";
  if (id.startsWith("HH-1289")) return language === "EN" ? "Poonamallee Grid Node (HH-1289)" : "पूनमल्ली ग्रिड नोड (HH-1289)";
  if (id.startsWith("HH-2130")) return language === "EN" ? "Guindy Industrial Substation (HH-2130)" : "गिंडी औद्योगिक सबस्टेशन (HH-2130)";
  if (id.startsWith("HH-3041")) return language === "EN" ? "Velachery Smart Feeder (HH-3041)" : "वेलाचेरी स्मार्ट फीडर (HH-3041)";
  if (id.startsWith("HH-3759")) return language === "EN" ? "T. Nagar Commercial Zone (HH-3759)" : "टी. नगर वाणिज्यिक क्षेत्र (HH-3759)";
  if (id.startsWith("HH-4201")) return language === "EN" ? "Adyar Residential District (HH-4201)" : "अडयार आवासीय जिला (HH-4201)";
  if (id.startsWith("HH-5112")) return language === "EN" ? "Mylapore Heritage Feeder (HH-5112)" : "मायलापुर हेरिटेज फीडर (HH-5112)";
  if (id.startsWith("HH-6088")) return language === "EN" ? "Tambaram Southern Link (HH-6088)" : "ताम्बरम दक्षिणी लिंक (HH-6088)";
  if (id.startsWith("HH-7140")) return language === "EN" ? "Ambattur IT Hub Feeder (HH-7140)" : "अंबात्तुर आईटी हब फीडर (HH-7140)";
  if (id.startsWith("HH-8025")) return language === "EN" ? "Nungambakkam Central Hub (HH-8025)" : "नुंगमबक्कम सेंट्रल हब (HH-8025)";
  return `Chennai Node (${id})`;
};

const dict = {
  EN: {
    portalTitle: "NATIONAL SMART GRID MISSION",
    portalSubtitle: "National Smart Grid Mission",
    govTitle: "GOVERNMENT OF INDIA • Ministry of Power",
    mainHeading: "Energy Consumption Forecasting in Smart Grids",
    subHeading: "Under the National Smart Grid Mission, Ministry of Power: Real-time load telemetry monitoring, predictive machine learning demand forecasting (LSTM, ARIMA & Prophet), and dispatch resource optimization.",
    monitoredNodes: "Interconnected Grid Hubs",
    liveFlow: "Active National Telemetry Flow",
    dataPoints: "Aggregated Grid Signals",
    forecastAccuracy: "National Model Target Sizing",
    simActive: "National Telemetry Ingress: ACTIVE",
    simStandby: "National Telemetry Ingress: PAUSED",
    allMeters: "All Integrated National Grid Nodes",
    importerTitle: "Import Regional Smart-Meter Logs",
    importerBadge: "Kaggle ziya07 Compliant",
    importerDesc: "Upload or drag & drop compatible smart meter files (LCLid, DateTime, KWH columns) to ingest live consumer profile records straight into the National Grid Repository.",
    activeReadings: "National Grid Active Despatch Registry",
    nodesCount: "Reporting synchronously from regional load dispatch centers",
    timePeriod: "Despatch Interval Period",
    forecastArchText: "Authorized Machine Learning Sizing Architectures",
    forecastDesc: "Technical directives under the National Smart Grid Mission: Live actual demand vs predictive model sizes (LSTM, ARIMA & Prophet).",
    insightsTitle: "National Diurnal Load Profiles & Resource Stabilization Advisory",
    insightsDesc: "Diurnal load comparison curve (Weekdays vs Weekends) with automated operator actions dispatched under technical rules.",
    activeFeed: "Regional sampling stream synchronized",
    frequencyText: "System Operational Frequency (Hz)",
    carbonIntensityText: "National Carbon Footprint Index"
  },
  HI: {
    portalTitle: "राष्ट्रीय स्मार्ट ग्रिड मिशन",
    portalSubtitle: "राष्ट्रीय स्मार्ट ग्रिड मिशन",
    govTitle: "भारत सरकार • विद्युत मंत्रालय",
    mainHeading: "स्मार्ट ग्रिड में ऊर्जा खपत का पूर्वानुमान",
    subHeading: "राष्ट्रीय स्मार्ट ग्रिड मिशन, विद्युत मंत्रालय के अधीन: वास्तविक समय लोड टेलीमेट्री निगरानी, पूर्वानुमानित मशीन लर्निंग मांग पूर्वानुमान (LSTM, ARIMA और Prophet), और प्रेषण संसाधन अनुकूलन।",
    monitoredNodes: "पर्यवेक्षित राष्ट्रीय ग्रिड नोड्स",
    liveFlow: "सक्रिय राष्ट्रीय टेलीमेट्री प्रवाह",
    dataPoints: "एकत्रित ग्रिड सिग्नल्स",
    forecastAccuracy: "पूर्वानुमान मॉडल राष्ट्रीय मानदंड",
    simActive: "राष्ट्रीय टेलीमेट्री अंतर्ग्रहण: सक्रिय",
    simStandby: "राष्ट्रीय टेलीमेट्री अंतर्ग्रहण: विराम",
    allMeters: "सभी एकीकृत राष्ट्रीय ग्रिड नोड्स",
    importerTitle: "क्षेत्रीय स्मार्ट-मीटर लॉग्स आयात करें",
    importerBadge: "कैल ज़िया07 अनुपालन",
    importerDesc: "राष्ट्रीय ग्रिड रिपोजिटरी में उपभोक्ता लोड पैटर्न को सीधे एकीकृत करने के लिए यहाँ संगत स्मार्ट मीटर सीएसवी फ़ाइलें (LCLid, DateTime, KWH) अपलोड करें।",
    activeReadings: "राष्ट्रीय ग्रिड सक्रिय प्रेषण रजिस्ट्री",
    nodesCount: "क्षेत्रीय भार प्रेषण केंद्रों से समकालिक रूप से रिपोर्टिंग",
    timePeriod: "प्रेषण समय अंतराल अवधि",
    forecastArchText: "अधिकृत मशीन लर्निंग पूर्वानुमान मॉडल",
    forecastDesc: "राष्ट्रीय स्मार्ट ग्रिड मिशन के तकनीकी दिशा-निर्देशों के तहत: वास्तविक बिजली मांग बनाम पूर्वानुमानित मॉडल तुलना (LSTM, ARIMA & Prophet)।",
    insightsTitle: "राष्ट्रीय दैनिक लोड प्रोफाइल और संसाधन स्थिरीकरण परामर्श",
    insightsDesc: "दैनिक मांग लोड वक्र तुलना (कार्यदिवस बनाम सप्ताहांत) और राष्ट्रीय ग्रिड मानदंडों के तहत प्रेषित एआई द्वारा अनुशंसित निर्देश।",
    activeFeed: "क्षेत्रीय नमूना धारा समकालिक है",
    frequencyText: "प्रणाली परिचालन आवृत्ति (Hz)",
    carbonIntensityText: "राष्ट्रीय कार्बन फुटप्रिंट सूचकांक"
  }
};

export default function App() {
  // --- STATES ---
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [operatorId, setOperatorId] = useState<string>("NSGP-CH-2026");
  const [selectedControlDesk, setSelectedControlDesk] = useState<string>("Southern Region Despatch Centre - Chennai Hub");
  const [securityTier, setSecurityTier] = useState<string>("Level 2 Regional Supervisor");
  const [operatorPasscode, setOperatorPasscode] = useState<string>("1234");
  const [operatorError, setOperatorError] = useState<string>("");
  const [activeScreen, setActiveScreen] = useState<string>("overview"); // "overview" | "meters" | "ai-forecaster" | "dispatch-deck" | "national-mission"

  const [households, setHouseholds] = useState<HouseholdReading[]>([]);
  const [selectedHouseholdId, setSelectedHouseholdId] = useState<string>("All");
  const [activeGridRegion, setActiveGridRegion] = useState<string>("All");
  const [selectedTier, setSelectedTier] = useState<string>("All");
  const [selectedDateRange, setSelectedDateRange] = useState<string>("7days"); // '24h' | '3days' | '7days'
  const [selectedModelId, setSelectedModelId] = useState<string>("lstm");
  const [compareMode, setCompareMode] = useState<"both" | "actual" | "predicted">("both");
  const [isLiveEnabled, setIsLiveEnabled] = useState<boolean>(true);
  const [activeStepLog, setActiveStepLog] = useState<string>("Standby: Telemetry feed active");
  const [currentTab, setCurrentTab] = useState<string>("all"); // Scroll tracker helper
  const [language, setLanguage] = useState<"EN" | "HI">("EN");
  const [fontSizeOffset, setFontSizeOffset] = useState<number>(0); // Accessibility font size modifier
  const [guideTopic, setGuideTopic] = useState<string>("welcome");
  const [showFloaterGuide, setShowFloaterGuide] = useState<boolean>(true);
  const [chennaiTariffUnits, setChennaiTariffUnits] = useState<number>(280);

  // --- MODULE 2 & 3 SIMULATOR STATES ---
  const [simulatedScenario, setSimulatedScenario] = useState<string>("normal"); // "normal" | "heatwave" | "diwali" | "cyclone"
  const [simulatedTempStress, setSimulatedTempStress] = useState<number>(0); // -5 to +10 degrees
  const [simulatedLossReduction, setSimulatedLossReduction] = useState<number>(0); // 0% to 15%
  
  // Module 3 Protocols state (active toggles)
  const [batteryProtocolActive, setBatteryProtocolActive] = useState<boolean>(false);
  const [demandResponseActive, setDemandResponseActive] = useState<boolean>(false);
  const [loadSheddingActive, setLoadSheddingActive] = useState<boolean>(false);
  
  // Custom user recommendations/directives state
  const [recommendations, setRecommendations] = useState<any[]>(GRID_RECOMMENDATIONS);
  const [customDirectiveText, setCustomDirectiveText] = useState<string>("");
  const [customDirectivePriority, setCustomDirectivePriority] = useState<"High" | "Medium" | "Low">("Medium");
  const [customDirectiveCategory, setCustomDirectiveCategory] = useState<string>("Grid Safety");

  // Dynamic KPI calculation based on active simulator states and active stabilization protocols
  const dynamicKpis = useMemo(() => {
    return GRID_KPIS.map(kpi => {
      let value = parseFloat(kpi.value.replace(/,/g, ''));
      let changeValue = kpi.changeValue;
      let isPositive = kpi.isPositive;

      if (kpi.id === "peak-reduction") {
        // Baseline is 14.8
        if (batteryProtocolActive) value += 5.5;
        if (demandResponseActive) value += 4.2;
        if (loadSheddingActive) value += 6.8;
        value += (simulatedLossReduction * 0.7);
        value -= (simulatedTempStress * 0.4);

        value = Math.max(1.5, Math.min(45.0, value));
        const diff = value - 14.8;
        changeValue = diff >= 0
          ? `${language === "EN" ? `+${diff.toFixed(1)}% over baseline (Optimized)` : `बुनियाद से +${diff.toFixed(1)}% अधिक (अनुकूलित)`}`
          : `${language === "EN" ? `${diff.toFixed(1)}% below baseline (Under Stress)` : `बुनियाद से ${diff.toFixed(1)}% नीचे (तनाव में)`}`;
        isPositive = diff >= 0;
        return {
          ...kpi,
          value: value.toFixed(1),
          changeValue,
          isPositive
        };
      }

      if (kpi.id === "wastage-saved") {
        // Baseline is 84290
        if (batteryProtocolActive) value += 14500;
        if (demandResponseActive) value += 22100;
        if (loadSheddingActive) value -= 8000;
        value += (simulatedLossReduction * 3200);
        value -= (simulatedTempStress * 1500);

        value = Math.max(10000, value);
        const diff = value - 84290;
        changeValue = diff >= 0
          ? `${language === "EN" ? `+${Math.round(diff).toLocaleString()} kWh saved` : `+${Math.round(diff).toLocaleString()} kWh बचाया गया`}`
          : `${language === "EN" ? `${Math.round(Math.abs(diff)).toLocaleString()} kWh below target` : `${Math.round(Math.abs(diff)).toLocaleString()} kWh लक्ष्य से नीचे`}`;
        isPositive = diff >= 0;
        return {
          ...kpi,
          value: Math.round(value).toLocaleString(),
          changeValue,
          isPositive
        };
      }

      if (kpi.id === "cost-savings") {
        // Baseline is 42145
        if (batteryProtocolActive) value += 11400;
        if (demandResponseActive) value += 8500;
        if (loadSheddingActive) value -= 4200;
        value += (simulatedLossReduction * 1800);
        value -= (simulatedTempStress * 900);

        value = Math.max(5000, value);
        const diff = ((value - 42145) / 42145) * 100;
        changeValue = diff >= 0
          ? `${language === "EN" ? `${diff.toFixed(1)}% OpEx saved` : `${diff.toFixed(1)}% संचालन व्यय बचाया`}`
          : `${language === "EN" ? `${Math.abs(diff).toFixed(1)}% variance penalty` : `${Math.abs(diff).toFixed(1)}% विचरण दंड`}`;
        isPositive = diff >= 0;
        return {
          ...kpi,
          value: Math.round(value).toLocaleString(),
          changeValue,
          isPositive
        };
      }

      if (kpi.id === "stability-score") {
        // Baseline is 98.4
        if (batteryProtocolActive) value += 0.8;
        if (demandResponseActive) value += 0.5;
        if (loadSheddingActive) value += 1.2;
        value -= (simulatedTempStress * 0.4);

        if (simulatedScenario === "cyclone") value -= 15.0;
        if (simulatedScenario === "heatwave") value -= 6.0;

        value = Math.max(65.0, Math.min(99.9, value));
        changeValue = value >= 95.0
          ? `${language === "EN" ? `Optimal Stability (${value.toFixed(1)}%)` : `इष्टतम स्थिरता (${value.toFixed(1)}%)`}`
          : `${language === "EN" ? `CRITICAL INSTABILITY ALERT!` : `गंभीर अस्थिरता की चेतावनी!`}`;
        isPositive = value >= 95.0;
        return {
          ...kpi,
          value: value.toFixed(1),
          changeValue,
          isPositive
        };
      }

      return kpi;
    });
  }, [
    simulatedScenario,
    simulatedTempStress,
    simulatedLossReduction,
    batteryProtocolActive,
    demandResponseActive,
    loadSheddingActive,
    language
  ]);

  // Sync font size with document root for full Tailwind rem responsive scaling
  useEffect(() => {
    document.documentElement.style.fontSize = `${100 + fontSizeOffset * 4}%`;
  }, [fontSizeOffset]);

  // Live ticking clock for Government Portal and Gateway Screen
  const [liveClockTime, setLiveClockTime] = useState<Date>(new Date());
  useEffect(() => {
    const timer = setInterval(() => {
      setLiveClockTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // CSV Import States
  const [importedCsvSummary, setImportedCsvSummary] = useState<any>(null);
  const [csvError, setCsvError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [customHouseholdIds, setCustomHouseholdIds] = useState<string[]>([]);

  // Raw generated state reference
  const baseHouseholdsRef = useRef<HouseholdReading[]>([]);

  // --- REFS FOR CHARTS ---
  const meterChartCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const forecastChartCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const demandBarCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const meterChartInstanceRef = useRef<any>(null);
  const forecastChartInstanceRef = useRef<any>(null);
  const demandBarInstanceRef = useRef<any>(null);

  // --- INITIALIZE DATA ---
  useEffect(() => {
    const initialData = generateInitialHouseholds();
    baseHouseholdsRef.current = initialData;
    setHouseholds(initialData);
  }, []);

  // --- CSV FILE READ HANDLERS ---
  const processCSVFile = (file: File) => {
    setCsvError(null);
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      if (!text) {
        setCsvError("Could not read file details.");
        return;
      }
      try {
        const parsed = parseSmartMeterCSV(text);
        setHouseholds(parsed.readings);
        baseHouseholdsRef.current = parsed.readings;
        setImportedCsvSummary(parsed.summary);
        
        // Extract unique loaded household IDs
        const ids = Array.from(new Set(parsed.readings.map(r => r.id))).slice(0, 15);
        setCustomHouseholdIds(ids);
        setSelectedHouseholdId("All"); // Reset selection
        setIsLiveEnabled(false); // Stop simulation so they can audit their real data
        setActiveStepLog(`Data Import: Successfully loaded ${parsed.summary.totalRecords} records from ${parsed.summary.householdsCount} households`);
      } catch (err: any) {
        setCsvError(err.message || "Invalid Smart Meter CSV structure.");
      }
    };
    reader.onerror = () => {
      setCsvError("Error loading files.");
    };
    reader.readAsText(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      if (file.name.endsWith(".csv") || file.type === "text/csv") {
        processCSVFile(file);
      } else {
        setCsvError("Unsupported file type. Please upload a .csv file.");
      }
    }
  };

  const handleResetImport = () => {
    const initialData = generateInitialHouseholds();
    baseHouseholdsRef.current = initialData;
    setHouseholds(initialData);
    setImportedCsvSummary(null);
    setCsvError(null);
    setCustomHouseholdIds([]);
    setSelectedHouseholdId("All");
    setIsLiveEnabled(true);
    setActiveStepLog("Restored standby default simulated telemetry feed.");
  };

  // --- SIMULATION TICK (Live Smart Grid Telemetry) ---
  useEffect(() => {
    if (!isLiveEnabled) return;

    const timer = setInterval(() => {
      setHouseholds((prev) => {
        // Randomly perturb 3-4 existing households with load spikes or drops
        return prev.map((item, idx) => {
          if (idx % 7 === 0 || idx % 11 === 0) {
            const perturbation = (Math.random() * 1.5 - 0.7);
            const nextLoad = Math.max(0.15, +(item.consumption + perturbation).toFixed(2));
            const nextVolt = +(238.5 + (Math.random() * 3 - 1.5)).toFixed(1);
            
            let nextTier: "Low" | "Medium" | "High" = "Medium";
            if (nextLoad < 1.5) nextTier = "Low";
            else if (nextLoad > 4.5) nextTier = "High";

            return {
              ...item,
              consumption: nextLoad,
              voltage: nextVolt,
              tier: nextTier,
              timestamp: new Date().toISOString()
            };
          }
          return item;
        });
      });

      // Simple log notification ticker
      const logTicks = [
        "Grid Aggregation Node 4: Active telemetry feed synchronization",
        "HVAC demand response protocol standby status: Normal",
        "Estimated reactive power reserves: 2.14 MVR",
        "Solar production feed: Distributed capacity peaking",
        "Carbon intensity offset factor detected: 194 gCO2/kWh"
      ];
      const randomLog = logTicks[Math.floor(Math.random() * logTicks.length)];
      setActiveStepLog(randomLog);
    }, 4000);

    return () => clearInterval(timer);
  }, [isLiveEnabled]);

  // --- FILTER METER DATA FOR TABLE AND USER SELECTION ---
  const filteredHouseholds = households.filter((h) => {
    const matchId = selectedHouseholdId === "All" || h.id === selectedHouseholdId;
    const matchTier = selectedTier === "All" || h.tier === selectedTier;
    return matchId && matchTier;
  });

  // Unique lists from mock data
  const dateRangeMap: Record<string, number> = {
    "24h": 1,
    "3days": 3,
    "7days": 7
  };

  // Generate dataset for Module 1 history chart
  const activeHistoryObj = generateHistoricData(
    selectedHouseholdId, 
    dateRangeMap[selectedDateRange]
  );

  // Get active selected forecasting model
  const activeModel = FORECAST_MODELS.find((m) => m.id === selectedModelId) || FORECAST_MODELS[0];

  // Memoized Chennai (TANGEDCO) Domestic Tariff Calculator
  const tariffDetails = useMemo(() => {
    const units = chennaiTariffUnits;
    const freeUnits = Math.min(units, 100);
    const remainingUnits = Math.max(0, units - 100);
    let totalCost = 0;
    const breakdown: { slab: string; slabHi: string; units: number; rate: number; cost: number }[] = [];

    breakdown.push({
      slab: "First 100 Units (Subsidy)",
      slabHi: "पहले 100 यूनिट (सब्सिडी)",
      units: freeUnits,
      rate: 0,
      cost: 0
    });

    if (units <= 500) {
      if (remainingUnits > 0) {
        const slab1Units = Math.min(remainingUnits, 100); // 101 to 200
        const slab1Cost = slab1Units * 2.25;
        totalCost += slab1Cost;
        breakdown.push({
          slab: "101 - 200 Units",
          slabHi: "101 - 200 यूनिट",
          units: slab1Units,
          rate: 2.25,
          cost: slab1Cost
        });

        const slab2Units = Math.max(0, remainingUnits - 100); // 201 to 500
        if (slab2Units > 0) {
          const slab2Cost = slab2Units * 4.50;
          totalCost += slab2Cost;
          breakdown.push({
            slab: "201 - 500 Units",
            slabHi: "201 - 500 यूनिट",
            units: slab2Units,
            rate: 4.50,
            cost: slab2Cost
          });
        }
      }
    } else {
      if (remainingUnits > 0) {
        const slab1Units = Math.min(remainingUnits, 300); // 101 to 400
        const slab1Cost = slab1Units * 4.50;
        totalCost += slab1Cost;
        breakdown.push({
          slab: "101 - 400 Units (High Base)",
          slabHi: "101 - 400 यूनिट (उच्च बेस)",
          units: slab1Units,
          rate: 4.50,
          cost: slab1Cost
        });

        const slab2Units = Math.min(Math.max(0, remainingUnits - 300), 100); // 401 to 500
        if (slab2Units > 0) {
          const slab2Cost = slab2Units * 6.00;
          totalCost += slab2Cost;
          breakdown.push({
            slab: "401 - 500 Units",
            slabHi: "401 - 500 यूनिट",
            units: slab2Units,
            rate: 6.00,
            cost: slab2Cost
          });
        }

        const slab3Units = Math.max(0, remainingUnits - 400); // 501+
        if (slab3Units > 0) {
          const slab3Cost = slab3Units * 8.00;
          totalCost += slab3Cost;
          breakdown.push({
            slab: "Above 500 Units (Surcharge)",
            slabHi: "500 यूनिट से ऊपर (अधिभार)",
            units: slab3Units,
            rate: 8.00,
            cost: slab3Cost
          });
        }
      }
    }

    // Cost without the 100 free units subsidy
    let costWithoutSubsidy = 0;
    if (units <= 500) {
      const baseSlab1 = Math.min(units, 200);
      costWithoutSubsidy += baseSlab1 * 2.25;
      const baseSlab2 = Math.max(0, units - 200);
      costWithoutSubsidy += baseSlab2 * 4.50;
    } else {
      const baseSlab1 = Math.min(units, 400);
      costWithoutSubsidy += baseSlab1 * 4.50;
      const baseSlab2 = Math.min(Math.max(0, units - 400), 100);
      costWithoutSubsidy += baseSlab2 * 6.00;
      const baseSlab3 = Math.max(0, units - 500);
      costWithoutSubsidy += baseSlab3 * 8.00;
    }

    const savedAmount = Math.max(0, costWithoutSubsidy - totalCost);

    return {
      totalCost: parseFloat(totalCost.toFixed(2)),
      costWithoutSubsidy: parseFloat(costWithoutSubsidy.toFixed(2)),
      savedAmount: parseFloat(savedAmount.toFixed(2)),
      freeUnits,
      chargeableUnits: remainingUnits,
      breakdown
    };
  }, [chennaiTariffUnits]);

  // Dynamic calculation of total daily energy consumption in standard units (1 Unit = 1 kWh)
  const forecastStats = useMemo(() => {
    const applySimulationEffect = (val: number, hourLabel: string, type: 'actual' | 'predicted') => {
      let multiplier = 1.0;
      const hour = parseInt(hourLabel.split(":")[0]) || 0;

      // Model-specific seasonal adaptation of the atmospheric temperature stress simulator
      if (selectedModelId === "lstm") {
        // LSTM: Non-linear response representing recurrent deep learning cell states
        // 1. Diurnal temperature sensitivity peak (strongest AC usage in afternoon 11:00 - 17:00)
        const diurnalSensitivity = Math.max(0.15, Math.exp(-Math.pow(hour - 14, 2) / 36));
        
        // 2. Thermal accumulation lag (LSTM cell memory): Building concrete holds heat, keeping AC loads high into evening hours
        const thermalMemoryLag = Math.max(0, Math.exp(-Math.pow(hour - 18, 2) / 16)) * 0.45;
        
        const combinedSensitivity = diurnalSensitivity + thermalMemoryLag;

        if (simulatedTempStress > 0) {
          // Non-linear escalation of stress under severe temperatures (AC overload)
          multiplier += (Math.pow(1 + simulatedTempStress * 0.016, 1.25) - 1) * combinedSensitivity;
        } else if (simulatedTempStress < 0) {
          // Negative deviation (cool breeze/stormy rain) reduces cooling demand steeply in afternoon hours
          multiplier += simulatedTempStress * (0.012 * combinedSensitivity * 1.4);
        }
      } else if (selectedModelId === "prophet") {
        // Prophet: Clean additive seasonal curves (additive regression)
        // High sensitivity during daytime (solar radiation cycle) but no thermal lag
        const seasonalSensitivity = Math.max(0.1, Math.sin((hour - 6) * Math.PI / 12));
        if (simulatedTempStress > 0) {
          multiplier += (simulatedTempStress * 0.024) * (1 + 0.5 * seasonalSensitivity);
        } else if (simulatedTempStress < 0) {
          multiplier += (simulatedTempStress * 0.014) * (1 + 0.5 * seasonalSensitivity);
        }
      } else {
        // ARIMA: Delayed linear response (lags real-time temperature stress by 1-2 hours)
        const laggedHour = Math.max(0, hour - 2);
        const arimaFactor = (laggedHour >= 11 && laggedHour <= 17) ? 1.2 : 0.8;
        if (simulatedTempStress > 0) {
          multiplier += (simulatedTempStress * 0.022) * arimaFactor;
        } else if (simulatedTempStress < 0) {
          multiplier += (simulatedTempStress * 0.013) * arimaFactor;
        }
      }

      multiplier -= (simulatedLossReduction / 100);
      
      if (simulatedScenario === "heatwave") {
        if (hour >= 11 && hour <= 17) {
          multiplier += 0.22;
        } else {
          multiplier += 0.08;
        }
      } else if (simulatedScenario === "diwali") {
        if (hour >= 18 && hour <= 22) {
          multiplier += 0.35;
        } else {
          multiplier += 0.05;
        }
      } else if (simulatedScenario === "cyclone") {
        multiplier -= 0.30;
      }
      
      if (demandResponseActive && hour >= 18 && hour <= 22) {
        multiplier -= 0.06;
      }
      if (loadSheddingActive && ((hour >= 7 && hour <= 9) || (hour >= 18 && hour <= 22))) {
        multiplier -= 0.10;
      }
      if (batteryProtocolActive && hour >= 18 && hour <= 21) {
        multiplier -= 0.08;
      }
      
      const perturb = type === 'predicted' ? 0.995 : 1.005;
      return parseFloat(Math.max(10000, val * multiplier * perturb).toFixed(1));
    };

    let totalActualUnits = 0;
    let totalPredictedUnits = 0;

    activeModel.predictions.forEach((p) => {
      totalActualUnits += applySimulationEffect(p.actual, p.timeLabel, 'actual');
      totalPredictedUnits += applySimulationEffect(p.predicted, p.timeLabel, 'predicted');
    });

    const peakLoadUnitsPerHour = Math.max(...activeModel.predictions.map(p => applySimulationEffect(p.predicted, p.timeLabel, 'predicted')));
    const variancePct = ((totalPredictedUnits - totalActualUnits) / totalActualUnits) * 100;

    return {
      actualUnits: Math.round(totalActualUnits).toLocaleString("en-IN"),
      predictedUnits: Math.round(totalPredictedUnits).toLocaleString("en-IN"),
      rawActualUnits: totalActualUnits,
      rawPredictedUnits: totalPredictedUnits,
      peakLoadkW: peakLoadUnitsPerHour.toFixed(0),
      peakLoadMW: (peakLoadUnitsPerHour / 1000).toFixed(1),
      variancePct: (variancePct >= 0 ? "+" : "") + variancePct.toFixed(2),
    };
  }, [
    activeModel,
    simulatedScenario,
    simulatedTempStress,
    simulatedLossReduction,
    batteryProtocolActive,
    demandResponseActive,
    loadSheddingActive
  ]);

  // --- CHART RENDERING ENGINES ---

  // Chart 1: Module 1 Line Chart (Meter Telemetry Over Time)
  useEffect(() => {
    const ChartLib = (window as any).Chart;
    if (!ChartLib || !meterChartCanvasRef.current) return;

    if (meterChartInstanceRef.current) {
      meterChartInstanceRef.current.destroy();
    }

    const ctx = meterChartCanvasRef.current.getContext("2d");
    if (!ctx) return;

    // Gradient build for lines
    const blueGradient = ctx.createLinearGradient(0, 0, 0, 300);
    blueGradient.addColorStop(0, "rgba(56, 189, 248, 0.4)");
    blueGradient.addColorStop(1, "rgba(56, 189, 248, 0.0)");

    const isFiltered = selectedHouseholdId !== "All";

    const titleText = isFiltered 
      ? `Load Profile for Household ${selectedHouseholdId} (kWh)`
      : "Aggregated Grid Generation Curve (kW - Normalized x420)";

    meterChartInstanceRef.current = new ChartLib(ctx, {
      type: "line",
      data: {
        labels: activeHistoryObj.labels,
        datasets: [{
          label: isFiltered ? "Smart Meter Read (kWh)" : "Aggregated Load (kW)",
          data: activeHistoryObj.values,
          borderColor: isFiltered ? "#38bdf8" : "#0284c7",
          backgroundColor: blueGradient,
          borderWidth: 2,
          fill: true,
          tension: 0.35,
          pointRadius: activeHistoryObj.values.length > 50 ? 0 : 2,
          pointBackgroundColor: "#38bdf8",
          pointHoverRadius: 5
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: true,
            labels: {
              color: "#475569",
              font: { family: "JetBrains Mono", size: 10 }
            }
          },
          tooltip: {
            backgroundColor: "#1e293b",
            titleColor: "#f8fafc",
            bodyColor: "#38bdf8",
            borderColor: "#cbd5e1",
            borderWidth: 1,
            titleFont: { family: "Space Grotesk" },
            bodyFont: { family: "JetBrains Mono" },
            padding: 10
          }
        },
        scales: {
          x: {
            ticks: {
              color: "#64748b",
              font: { size: 9, family: "JetBrains Mono" },
              maxTicksLimit: 8
            },
            grid: { color: "#e2e8f0", drawOnChartArea: true }
          },
          y: {
            ticks: {
              color: "#64748b",
              font: { size: 9, family: "JetBrains Mono" }
            },
            grid: { color: "#e2e8f0", drawOnChartArea: true }
          }
        }
      }
    });

    return () => {
      if (meterChartInstanceRef.current) {
        meterChartInstanceRef.current.destroy();
      }
    };
  }, [selectedHouseholdId, selectedDateRange, activeHistoryObj.labels, activeHistoryObj.values]);

  // Chart 2: Module 2 Forecasting Comparison Line Chart (Predicted vs Actual)
  useEffect(() => {
    const ChartLib = (window as any).Chart;
    if (!ChartLib || !forecastChartCanvasRef.current) return;

    if (forecastChartInstanceRef.current) {
      forecastChartInstanceRef.current.destroy();
    }

    const ctx = forecastChartCanvasRef.current.getContext("2d");
    if (!ctx) return;

    const labels = activeModel.predictions.map((p) => p.timeLabel);
    
    const applySimulationEffect = (val: number, hourLabel: string, type: 'actual' | 'predicted') => {
      let multiplier = 1.0;
      const hour = parseInt(hourLabel.split(":")[0]) || 0;

      // Model-specific seasonal adaptation of the atmospheric temperature stress simulator
      if (selectedModelId === "lstm") {
        // LSTM: Non-linear response representing recurrent deep learning cell states
        // 1. Diurnal temperature sensitivity peak (strongest AC usage in afternoon 11:00 - 17:00)
        const diurnalSensitivity = Math.max(0.15, Math.exp(-Math.pow(hour - 14, 2) / 36));
        
        // 2. Thermal accumulation lag (LSTM cell memory): Building concrete holds heat, keeping AC loads high into evening hours
        const thermalMemoryLag = Math.max(0, Math.exp(-Math.pow(hour - 18, 2) / 16)) * 0.45;
        
        const combinedSensitivity = diurnalSensitivity + thermalMemoryLag;

        if (simulatedTempStress > 0) {
          // Non-linear escalation of stress under severe temperatures (AC overload)
          multiplier += (Math.pow(1 + simulatedTempStress * 0.016, 1.25) - 1) * combinedSensitivity;
        } else if (simulatedTempStress < 0) {
          // Negative deviation (cool breeze/stormy rain) reduces cooling demand steeply in afternoon hours
          multiplier += simulatedTempStress * (0.012 * combinedSensitivity * 1.4);
        }
      } else if (selectedModelId === "prophet") {
        // Prophet: Clean additive seasonal curves (additive regression)
        // High sensitivity during daytime (solar radiation cycle) but no thermal lag
        const seasonalSensitivity = Math.max(0.1, Math.sin((hour - 6) * Math.PI / 12));
        if (simulatedTempStress > 0) {
          multiplier += (simulatedTempStress * 0.024) * (1 + 0.5 * seasonalSensitivity);
        } else if (simulatedTempStress < 0) {
          multiplier += (simulatedTempStress * 0.014) * (1 + 0.5 * seasonalSensitivity);
        }
      } else {
        // ARIMA: Delayed linear response (lags real-time temperature stress by 1-2 hours)
        const laggedHour = Math.max(0, hour - 2);
        const arimaFactor = (laggedHour >= 11 && laggedHour <= 17) ? 1.2 : 0.8;
        if (simulatedTempStress > 0) {
          multiplier += (simulatedTempStress * 0.022) * arimaFactor;
        } else if (simulatedTempStress < 0) {
          multiplier += (simulatedTempStress * 0.013) * arimaFactor;
        }
      }

      // 2. Loss reduction factor (reduces peak grid load)
      multiplier -= (simulatedLossReduction / 100);
      
      // 3. Scenario specific factors at specific hours
      if (simulatedScenario === "heatwave") {
        if (hour >= 11 && hour <= 17) {
          multiplier += 0.22; // massive cooling peak
        } else {
          multiplier += 0.08;
        }
      } else if (simulatedScenario === "diwali") {
        if (hour >= 18 && hour <= 22) {
          multiplier += 0.35; // Diwali evening lighting load
        } else {
          multiplier += 0.05;
        }
      } else if (simulatedScenario === "cyclone") {
        multiplier -= 0.30; // heavy drops across the board
      }
      
      // If peak-shaving (demandResponseActive) is active
      if (demandResponseActive && hour >= 18 && hour <= 22) {
        multiplier -= 0.06;
      }
      // If loadSheddingActive is active
      if (loadSheddingActive && ((hour >= 7 && hour <= 9) || (hour >= 18 && hour <= 22))) {
        multiplier -= 0.10;
      }
      // If batteryProtocolActive is active
      if (batteryProtocolActive && hour >= 18 && hour <= 21) {
        multiplier -= 0.08;
      }
      
      const perturb = type === 'predicted' ? 0.995 : 1.005;
      return parseFloat(Math.max(10000, val * multiplier * perturb).toFixed(1));
    };

    const actualData = activeModel.predictions.map((p) => applySimulationEffect(p.actual, p.timeLabel, 'actual'));
    const predictedData = activeModel.predictions.map((p) => applySimulationEffect(p.predicted, p.timeLabel, 'predicted'));

    const datasets: any[] = [];

    if (compareMode === "both" || compareMode === "actual") {
      datasets.push({
        label: language === "EN" ? "Actual Grid Load (Units)" : "वास्तविक ग्रिड लोड (यूनिट्स)",
        data: actualData,
        borderColor: "#10b981", // Emerald
        backgroundColor: "rgba(16, 185, 129, 0.05)",
        borderWidth: 2,
        fill: true,
        tension: 0.4,
        pointRadius: 2,
      });
    }

    if (compareMode === "both" || compareMode === "predicted") {
      datasets.push({
        label: language === "EN" ? `${activeModel.name} Prediction (Units)` : `${activeModel.name} पूर्वानुमान (यूनिट्स)`,
        data: predictedData,
        borderColor: "#38bdf8", // Sky
        backgroundColor: "rgba(56, 189, 248, 0.05)",
        borderWidth: 2,
        borderDash: [5, 5],
        fill: false,
        tension: 0.4,
        pointRadius: 2,
      });
    }

    forecastChartInstanceRef.current = new ChartLib(ctx, {
      type: "line",
      data: {
        labels: labels,
        datasets: datasets,
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            labels: {
              color: "#475569",
              font: { family: "JetBrains Mono", size: 10 }
            }
          },
          tooltip: {
            backgroundColor: "#1e293b",
            titleColor: "#f8fafc",
            borderColor: "#cbd5e1",
            borderWidth: 1,
            titleFont: { family: "Space Grotesk" },
            bodyFont: { family: "JetBrains Mono" },
            padding: 10,
            callbacks: {
              label: function(context: any) {
                let label = context.dataset.label || '';
                if (label) {
                  label += ': ';
                }
                if (context.parsed.y !== null) {
                  label += Math.round(context.parsed.y).toLocaleString("en-IN") + ' Units (kWh)';
                }
                return label;
              }
            }
          }
        },
        scales: {
          x: {
            ticks: {
              color: "#64748b",
              font: { family: "JetBrains Mono", size: 9 }
            },
            grid: { color: "#e2e8f0" }
          },
          y: {
            ticks: {
              color: "#64748b",
              font: { family: "JetBrains Mono", size: 9 },
              callback: function(value: any) {
                return (value / 1000).toLocaleString("en-IN") + "k Units";
              }
            },
            grid: { color: "#e2e8f0" }
          }
        }
      }
    });

    return () => {
      if (forecastChartInstanceRef.current) {
        forecastChartInstanceRef.current.destroy();
      }
    };
  }, [selectedModelId, compareMode, activeModel, simulatedScenario, simulatedTempStress, simulatedLossReduction, batteryProtocolActive, demandResponseActive, loadSheddingActive, language]);

  // Chart 3: Module 3 Grouped Bar Chart (Demand Profile by Weekday vs Weekend)
  useEffect(() => {
    const ChartLib = (window as any).Chart;
    if (!ChartLib || !demandBarCanvasRef.current) return;

    if (demandBarInstanceRef.current) {
      demandBarInstanceRef.current.destroy();
    }

    const ctx = demandBarCanvasRef.current.getContext("2d");
    if (!ctx) return;

    demandBarInstanceRef.current = new ChartLib(ctx, {
      type: "bar",
      data: {
        labels: DEMAND_HEAT_DATA.map(d => `${String(d.hour).padStart(2, "0")}:00`),
        datasets: [
          {
            label: language === "EN" ? "Weekdays (Mon-Fri) Average" : "कार्यदिवस (सोम-शुक्र) औसत",
            data: DEMAND_HEAT_DATA.map(d => {
              let val = d.weekdayVal;
              let multiplier = 1.0;
              if (simulatedTempStress > 0) {
                multiplier += (simulatedTempStress * 0.025);
              } else if (simulatedTempStress < 0) {
                multiplier += (simulatedTempStress * 0.015);
              }
              multiplier -= (simulatedLossReduction / 100);
              
              if (simulatedScenario === "heatwave") {
                if (d.hour >= 11 && d.hour <= 17) multiplier += 0.22;
                else multiplier += 0.08;
              } else if (simulatedScenario === "diwali") {
                if (d.hour >= 18 && d.hour <= 22) multiplier += 0.35;
                else multiplier += 0.05;
              } else if (simulatedScenario === "cyclone") {
                multiplier -= 0.30;
              }
              
              if (demandResponseActive && d.hour >= 18 && d.hour <= 22) {
                multiplier -= 0.06;
              }
              if (loadSheddingActive && ((d.hour >= 7 && d.hour <= 9) || (d.hour >= 18 && d.hour <= 22))) {
                multiplier -= 0.10;
              }
              if (batteryProtocolActive && d.hour >= 18 && d.hour <= 21) {
                multiplier -= 0.08;
              }
              return parseFloat(Math.max(10, val * multiplier).toFixed(1));
            }),
            backgroundColor: "rgba(37, 99, 235, 0.75)",
            borderColor: "#2563eb",
            borderWidth: 1,
            borderRadius: 4
          },
          {
            label: language === "EN" ? "Weekends (Sat-Sun) Average" : "सप्ताहांत (शनि-रवि) औसत",
            data: DEMAND_HEAT_DATA.map(d => {
              let val = d.weekendVal;
              let multiplier = 1.0;
              if (simulatedTempStress > 0) {
                multiplier += (simulatedTempStress * 0.025);
              } else if (simulatedTempStress < 0) {
                multiplier += (simulatedTempStress * 0.015);
              }
              multiplier -= (simulatedLossReduction / 100);
              
              if (simulatedScenario === "heatwave") {
                if (d.hour >= 11 && d.hour <= 17) multiplier += 0.22;
                else multiplier += 0.08;
              } else if (simulatedScenario === "diwali") {
                if (d.hour >= 18 && d.hour <= 22) multiplier += 0.35;
                else multiplier += 0.05;
              } else if (simulatedScenario === "cyclone") {
                multiplier -= 0.30;
              }
              
              if (demandResponseActive && d.hour >= 18 && d.hour <= 22) {
                multiplier -= 0.06;
              }
              if (loadSheddingActive && ((d.hour >= 7 && d.hour <= 9) || (d.hour >= 18 && d.hour <= 22))) {
                multiplier -= 0.10;
              }
              if (batteryProtocolActive && d.hour >= 18 && d.hour <= 21) {
                multiplier -= 0.08;
              }
              return parseFloat(Math.max(10, val * multiplier).toFixed(1));
            }),
            backgroundColor: "rgba(16, 185, 129, 0.75)",
            borderColor: "#10b981",
            borderWidth: 1,
            borderRadius: 4
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            labels: {
              color: "#475569",
              font: { family: "JetBrains Mono", size: 10 }
            }
          },
          tooltip: {
            backgroundColor: "#1e293b",
            titleColor: "#f8fafc",
            borderColor: "#cbd5e1",
            borderWidth: 1,
            titleFont: { family: "Space Grotesk" },
            bodyFont: { family: "JetBrains Mono" },
            padding: 10
          }
        },
        scales: {
          x: {
            ticks: {
              color: "#64748b",
              font: { family: "JetBrains Mono", size: 9 },
              maxTicksLimit: 12
            },
            grid: { color: "#e2e8f0" }
          },
          y: {
            ticks: {
              color: "#64748b",
              font: { family: "JetBrains Mono", size: 9 }
            },
            grid: { color: "#e2e8f0" }
          }
        }
      }
    });

    return () => {
      if (demandBarInstanceRef.current) {
        demandBarInstanceRef.current.destroy();
      }
    };
  }, [simulatedScenario, simulatedTempStress, simulatedLossReduction, batteryProtocolActive, demandResponseActive, loadSheddingActive, language]);

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen text-slate-800 flex flex-col font-sans transition-all duration-150 relative bg-slate-900 overflow-x-hidden select-none">
        {/* Glowing background grid decor */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-35"></div>
        
        {/* Subtle decorative glowing background blurs */}
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-600/15 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-emerald-600/10 rounded-full blur-[120px] pointer-events-none"></div>

        {/* Top saffron, white, green ribbon */}
        <div className="h-2 w-full flex">
          <div className="bg-[#FF9933] flex-grow"></div>
          <div className="bg-white w-20 sm:w-40"></div>
          <div className="bg-[#128807] flex-grow"></div>
        </div>

        {/* Portal Entry Wrapper */}
        <div className="flex-grow flex items-center justify-center p-4 md:p-8 relative z-10">
          <div className="w-full max-w-xl bg-slate-850/85 backdrop-blur-xl border border-slate-700 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 text-center text-white relative animate-fade-in-up">
            
            {/* National Smart Grid Logo */}
            <div className="flex justify-center mb-2">
              <NationalSmartGridLogo />
            </div>

            {/* Indian Flag Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-800 border border-slate-700 rounded-full mb-1">
              <div className="flex h-3 w-5 border border-slate-600 rounded overflow-hidden shrink-0">
                <div className="bg-[#FF9933] h-1/3 w-full"></div>
                <div className="bg-white h-1/3 w-full flex items-center justify-center">
                  <div className="h-1 w-1 rounded-full bg-blue-950"></div>
                </div>
                <div className="bg-[#128807] h-1/3 w-full"></div>
              </div>
              <span className="text-[10px] font-mono tracking-widest text-slate-300 font-extrabold uppercase">
                {language === "EN" ? "MINISTRY OF POWER • GOVT OF INDIA" : "विद्युत मंत्रालय • भारत सरकार"}
              </span>
            </div>

            {/* Portal Title */}
            <div>
              <h2 className="font-display font-black text-xl sm:text-2xl text-white tracking-tight uppercase">
                {language === "EN" ? "National Smart Grid Portal" : "राष्ट्रीय स्मार्ट ग्रिड पोर्टल"}
              </h2>
              <p className="text-slate-400 text-xs sm:text-sm mt-1 max-w-md mx-auto leading-relaxed">
                {language === "EN" 
                  ? "Authorized Load Forecasting & Dynamic Resource Grid Management Interface."
                  : "अधिकृत लोड पूर्वानुमान और गतिशील संसाधन ग्रिड प्रबंधन इंटरफ़ेस।"}
              </p>
            </div>

            {/* Clock Ticker panel */}
            <div className="bg-slate-900/60 rounded-2xl p-3 border border-slate-800 flex justify-between items-center text-left">
              <div>
                <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider block">Indian Standard Time (IST)</span>
                <span className="font-mono text-xs sm:text-sm font-black text-amber-400">
                  {liveClockTime.toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", second: "2-digit" })} IST
                </span>
              </div>
              <div className="h-8 w-[1px] bg-slate-800"></div>
              <div>
                <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider block">Simulation Date</span>
                <span className="font-mono text-xs sm:text-sm font-black text-blue-400">
                  2026-06-26 UTC
                </span>
              </div>
            </div>

            {/* Operator Configuration Console */}
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                if (operatorPasscode !== "1234") {
                  setOperatorError(language === "EN" ? "Invalid security passcode. Hint: Use 1234 for demo" : "अमान्य पासकोड। संकेत: डेमो के लिए 1234 का उपयोग करें");
                  return;
                }
                setOperatorError("");
                setIsLoggedIn(true);
                setActiveStepLog(`Operator [${operatorId}] logged in successfully. Despatch desk configured.`);
              }} 
              className="space-y-4 text-left"
            >
              <h4 className="text-[10px] font-black text-blue-400 uppercase tracking-widest font-mono border-b border-slate-750 pb-2">
                {language === "EN" ? "Operator Command Sign-In" : "ऑपरेटर कमांड संकेत-इन"}
              </h4>

              {operatorError && (
                <div className="bg-rose-950/50 border border-rose-800 text-rose-300 text-xs p-3 rounded-xl font-medium">
                  ⚠️ {operatorError}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Operator ID Badge */}
                <div className="space-y-1">
                  <label className="block text-[10px] text-slate-400 font-mono font-bold uppercase">
                    {language === "EN" ? "Operator ID / Badge #" : "ऑपरेटर आईडी / बैज संख्या"}
                  </label>
                  <input
                    type="text"
                    required
                    value={operatorId}
                    onChange={(e) => setOperatorId(e.target.value)}
                    placeholder="e.g., NSGP-CH-2026"
                    className="w-full bg-slate-900 border border-slate-750 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-blue-500 font-semibold"
                  />
                </div>

                {/* Security Clearance level */}
                <div className="space-y-1">
                  <label className="block text-[10px] text-slate-400 font-mono font-bold uppercase">
                    {language === "EN" ? "Clearance Tier" : "सुरक्षा स्तर"}
                  </label>
                  <select
                    value={securityTier}
                    onChange={(e) => setSecurityTier(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-750 rounded-xl px-2.5 py-2 text-xs text-slate-300 font-semibold cursor-pointer outline-none focus:border-blue-500"
                  >
                    <option value="Level 1 Operator">{language === "EN" ? "Level 1 Despatch Clerk" : "स्तर 1 प्रेषण लिपिक"}</option>
                    <option value="Level 2 Regional Supervisor">{language === "EN" ? "Level 2 Regional Supervisor" : "स्तर 2 क्षेत्रीय पर्यवेक्षक"}</option>
                    <option value="Level 3 Senior Director">{language === "EN" ? "Level 3 National Director" : "स्तर 3 राष्ट्रीय निदेशक"}</option>
                  </select>
                </div>
              </div>

              {/* Regional Control Desk Selector */}
              <div className="space-y-1">
                <label className="block text-[10px] text-slate-400 font-mono font-bold uppercase">
                  {language === "EN" ? "Control Desk Location" : "नियंत्रण डेस्क स्थान"}
                </label>
                <select
                  value={selectedControlDesk}
                  onChange={(e) => setSelectedControlDesk(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-750 rounded-xl px-2.5 py-2 text-xs text-slate-300 font-semibold cursor-pointer outline-none focus:border-blue-500"
                >
                  <option value="Southern Region Despatch Centre - Chennai Hub">Southern Region Despatch Centre - Chennai Hub</option>
                  <option value="Northern Region Control Centre - Delhi Headquarters">Northern Region Control Centre - Delhi Headquarters</option>
                  <option value="Western Grid Control Hub - Mumbai Desk">Western Grid Control Hub - Mumbai Desk</option>
                  <option value="National Load Despatch Centre (NLDC) - New Delhi">National Load Despatch Centre (NLDC) - New Delhi</option>
                </select>
              </div>

              {/* Passcode verification */}
              <div className="space-y-1">
                <div className="flex justify-between">
                  <label className="block text-[10px] text-slate-400 font-mono font-bold uppercase">
                    {language === "EN" ? "Security Passcode" : "सुरक्षा पासकोड"}
                  </label>
                  <span className="text-[9px] text-amber-500 font-bold font-mono">*{language === "EN" ? "Demo: 1234" : "डेमो: 1234"}</span>
                </div>
                <input
                  type="password"
                  required
                  value={operatorPasscode}
                  onChange={(e) => setOperatorPasscode(e.target.value)}
                  placeholder="••••"
                  className="w-full bg-slate-900 border border-slate-750 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-blue-500 font-mono tracking-widest font-bold"
                />
              </div>

              {/* Action Button */}
              <button
                type="submit"
                className="w-full mt-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold font-mono py-3 rounded-xl transition-all shadow-lg hover:shadow-indigo-500/20 active:scale-98 flex items-center justify-center gap-2 cursor-pointer text-xs"
              >
                <Zap className="h-4 w-4 text-amber-400 animate-pulse" />
                <span>{language === "EN" ? "LAUNCH GOVERNMENT COMMAND CENTER" : "सरकारी कमांड सेंटर लॉन्च करें"}</span>
              </button>
            </form>

            {/* Language Selection in Gateway footer */}
            <div className="flex justify-between items-center pt-3 border-t border-slate-750/50 text-[10px] text-slate-500 font-mono">
              <div className="flex items-center gap-1.5 bg-slate-900/40 p-1 rounded-lg border border-slate-800">
                <button 
                  type="button"
                  onClick={() => setLanguage("EN")}
                  className={`px-2 py-0.5 rounded text-[9px] font-bold cursor-pointer transition-all ${
                    language === "EN" ? "bg-slate-800 text-blue-400" : "text-slate-500 hover:text-slate-350"
                  }`}
                >
                  EN
                </button>
                <button 
                  type="button"
                  onClick={() => setLanguage("HI")}
                  className={`px-2 py-0.5 rounded text-[9px] font-bold cursor-pointer transition-all ${
                    language === "HI" ? "bg-slate-800 text-blue-400" : "text-slate-550 hover:text-slate-350"
                  }`}
                >
                  हिंदी
                </button>
              </div>
              <span>Status: Secure Sandbox Node</span>
            </div>

          </div>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="min-h-screen text-slate-850 flex flex-col font-sans transition-all duration-150 relative bg-slate-50/50"
    >
      {/* Clean Energy Website Fixed Background Image - Wind Turbines & Solar Array */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none">
        <img 
          src={gridBackgroundImg} 
          alt="Clean Energy Grid Background" 
          className="w-full h-full object-cover object-center opacity-10"
          referrerPolicy="no-referrer"
        />
        {/* Soft, beautiful modern frosted glass layout filter to maintain perfect content legibility */}
        <div className="absolute inset-0 bg-slate-50/90 backdrop-blur-[1px]"></div>
      </div>

      {/* Modern Government Portal Style Header */}
      <header className="w-full bg-white/95 text-slate-800 py-3 px-4 lg:px-8 border-b border-slate-200 select-none flex flex-col xl:flex-row justify-between items-center z-50 shadow-xs relative gap-4">
        <div className="flex items-center gap-3 w-full xl:w-auto justify-between xl:justify-start">
          <div className="flex items-center gap-2.5">
            <NationalSmartGridLogo />
            <div className="text-left">
              <span className="font-display font-black tracking-tight text-slate-850 text-xs sm:text-sm block leading-none">
                {language === "EN" ? "NATIONAL SMART GRID PORTAL" : "राष्ट्रीय स्मार्ट ग्रिड पोर्टल"}
              </span>
              <span className="text-[10px] text-slate-500 font-mono tracking-wider font-bold block mt-1 uppercase">
                {language === "EN" ? "Ministry of Power • Govt of India" : "विद्युत मंत्रालय • भारत सरकार"}
              </span>
            </div>
          </div>

          {/* Mini Indian Flag Accent for national identification */}
          <div className="flex flex-col h-7 w-10 border border-slate-200 rounded overflow-hidden shrink-0 shadow-xs">
            <div className="bg-[#FF9933] h-1/3 w-full"></div>
            <div className="bg-white h-1/3 w-full flex items-center justify-center">
              <div className="h-2 w-2 rounded-full border border-blue-900 flex items-center justify-center">
                <div className="h-1 w-1 bg-blue-900 rounded-full"></div>
              </div>
            </div>
            <div className="bg-[#128807] h-1/3 w-full"></div>
          </div>
        </div>

        {/* Navigation & Settings */}
        <div className="flex flex-col xl:flex-row items-center gap-4 w-full xl:w-auto justify-end">
          {/* Active Screens Tab Nav */}
          <nav className="flex flex-wrap items-center justify-center gap-1.5 text-xs font-semibold">
            {[
              { id: "overview", labelEN: "Overview", labelHI: "अवलोकन" },
              { id: "meters", labelEN: "Meters", labelHI: "स्मार्ट मीटर" },
              { id: "ai-forecaster", labelEN: "AI Forecasts", labelHI: "एआई भविष्यवाणी" },
              { id: "dispatch-deck", labelEN: "Control Deck", labelHI: "प्रेषण डेक" },
              { id: "national-mission", labelEN: "National Mission", labelHI: "राष्ट्रीय मिशन" }
            ].map(tab => {
              const isActive = activeScreen === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveScreen(tab.id)}
                  className={`px-3 py-2 rounded-xl transition-all cursor-pointer font-bold ${
                    isActive 
                      ? "bg-blue-600 text-white shadow-md border-b-2 border-blue-700" 
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 border-b-2 border-transparent"
                  }`}
                >
                  {language === "EN" ? tab.labelEN : tab.labelHI}
                </button>
              );
            })}
          </nav>

          {/* Operator Status Indicator & Sign Out */}
          <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl text-[11px] font-mono shadow-xs shrink-0 text-slate-700">
            <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
            <span className="font-bold">{operatorId} ({securityTier.split(" ")[0]} {securityTier.split(" ")[1]})</span>
            <div className="h-3 w-[1px] bg-slate-300 mx-1"></div>
            <button 
              onClick={() => {
                setIsLoggedIn(false);
                setActiveStepLog("Operator signed out. Systems standby.");
              }}
              className="text-rose-600 hover:text-rose-800 font-bold underline cursor-pointer hover:no-underline"
            >
              {language === "EN" ? "Sign Out" : "बाहर निकलें"}
            </button>
          </div>

          {/* Quick Header Settings Bar - Directly answering "how to use settings of the app" */}
          <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs shrink-0 shadow-xs">
            {/* Language Selection */}
            <div className="flex items-center gap-1 border-r border-slate-300 pr-2">
              <span className="text-[10px] font-mono text-slate-500 font-bold uppercase pl-1">LANG:</span>
              <button 
                onClick={() => setLanguage("EN")}
                className={`px-1.5 py-0.5 rounded text-[10px] font-bold cursor-pointer transition-all ${
                  language === "EN" 
                    ? "bg-white text-blue-600 shadow-xs border border-slate-200" 
                    : "text-slate-550 hover:text-slate-800"
                }`}
              >
                EN
              </button>
              <button 
                onClick={() => setLanguage("HI")}
                className={`px-1.5 py-0.5 rounded text-[10px] font-bold cursor-pointer transition-all ${
                  language === "HI" 
                    ? "bg-white text-blue-600 shadow-xs border border-slate-200" 
                    : "text-slate-550 hover:text-slate-800"
                }`}
              >
                हिंदी
              </button>
            </div>

            {/* Accessibility Font Size Changer */}
            <div className="flex items-center gap-1 border-r border-slate-300 pr-2">
              <span className="text-[10px] font-mono text-slate-500 font-bold uppercase">TEXT:</span>
              {[-1, 0, 1].map((val) => {
                const label = val === -1 ? "A-" : val === 0 ? "A" : "A+";
                return (
                  <button 
                    key={val}
                    onClick={() => setFontSizeOffset(val)}
                    className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold cursor-pointer transition-all ${
                      fontSizeOffset === val 
                        ? "bg-white text-blue-600 shadow-xs border border-slate-200" 
                        : "text-slate-550 hover:text-slate-800"
                    }`}
                    title={val === -1 ? "Smaller Text" : val === 0 ? "Normal Text" : "Larger Text"}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            {/* Quick Walkthrough Button */}
            <button 
              onClick={() => {
                setActiveScreen("overview");
                setShowFloaterGuide(true);
                setTimeout(() => {
                  const guideSec = document.getElementById("urja-mitra-guide-center");
                  if (guideSec) {
                    guideSec.scrollIntoView({ behavior: "smooth" });
                  }
                }, 100);
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-[10px] font-mono px-2.5 py-1 rounded-lg transition-all flex items-center gap-1 shadow-xs animate-pulse"
            >
              <Sparkles className="h-3 w-3" />
              {language === "EN" ? "URJA MITRA" : "उर्जा मित्र"}
            </button>
          </div>
        </div>
      </header>

      {/* --- HERO DESCRIPTION SECTION WITH REWENABLE SOLAR & WIND TURBINE BACKGROUND IMAGE --- */}
      {activeScreen === "overview" && (
      <section className="relative overflow-hidden py-12 lg:py-20 px-4 lg:px-8 border-b border-slate-200 bg-white" id="dashboard-overview">
        {/* Absolute Background image using generated asset */}
        <div className="absolute inset-0 z-0">
          <img 
            src={gridBackgroundImg} 
            alt="National Smart Grid Center" 
            className="w-full h-full object-cover object-center opacity-[0.16] select-none pointer-events-none"
            referrerPolicy="no-referrer"
          />
          {/* Beautiful modern clean energy gradient filter */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/90 via-white/80 to-white/95"></div>
        </div>

        {/* Subtle decorative glowing background blur element */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[500px] h-[350px] bg-gradient-to-tr from-blue-500/10 to-emerald-500/10 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto relative z-10 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-50 border border-blue-150 rounded-full mb-5 shadow-xs">
            <Radio className="h-3.5 w-3.5 text-blue-600 animate-pulse" />
            <span className="text-[10px] sm:text-[11px] font-mono text-blue-700 tracking-wider font-extrabold uppercase">
              Predictive Smart Grid Telemetry • Active Research Pipeline
            </span>
          </div>

          <h1 className="font-display font-black text-3xl sm:text-4xl lg:text-4xl text-slate-900 tracking-tight leading-tight max-w-5xl">
            {dict.EN.mainHeading}
          </h1>
          
          <p className="text-slate-600 text-sm sm:text-base max-w-3xl mt-4 leading-relaxed font-sans font-medium">
            Predictive machine learning algorithms (LSTM Neural Networks, robust ARIMA modeling, and Meta Prophet) optimized to map, analyze, and forecast aggregate municipal power loads across smart residential-distribution clusters.
          </p>

          {/* Three simplified premium summary stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 w-full max-w-4xl mt-10" id="hero-stats-grid">
            <div className="bg-white/90 backdrop-blur-md border border-slate-205 rounded-2xl p-5 hover:border-blue-400 transition-all duration-300 shadow-xs hover:shadow-md">
              <span className="text-slate-500 text-[10px] font-mono tracking-wider uppercase block mb-1">
                Monitored Load Hubs
              </span>
              <span className="font-display font-extrabold text-3xl text-slate-800 tracking-tight">
                1,000 Nodes
              </span>
              <span className="text-[10px] text-slate-500 font-mono block mt-2">
                Active telemetry coverage
              </span>
            </div>

            <div className="bg-white/90 backdrop-blur-md border border-slate-205 rounded-2xl p-5 hover:border-blue-400 transition-all duration-300 shadow-xs hover:shadow-md">
              <span className="text-slate-500 text-[10px] font-mono tracking-wider uppercase block mb-1">
                Aggregated Signals
              </span>
              <span className="font-display font-extrabold text-3xl text-blue-600 tracking-tight">
                8.76M Signals
              </span>
              <span className="text-[10px] text-slate-500 font-mono block mt-2">
                Ingested over 5 min interval
              </span>
            </div>

            <div className="bg-white/90 backdrop-blur-md border border-slate-205 rounded-2xl p-5 hover:border-blue-400 transition-all duration-300 shadow-xs hover:shadow-md">
              <span className="text-slate-500 text-[10px] font-mono tracking-wider uppercase block mb-1">
                Mean Model Sizing Accuracy
              </span>
              <span className="font-display font-extrabold text-3xl text-emerald-600 tracking-tight">
                98.6% Accuracy
              </span>
              <span className="text-[10px] text-slate-500 font-mono block mt-2">
                Validated under academic norms
              </span>
            </div>
          </div>
        </div>

        {/* 5. RUNNING TELEMETRY TAPE (Marquee) */}
        <div className="absolute bottom-0 left-0 right-0 bg-white border-y border-slate-150 py-2 overflow-hidden whitespace-nowrap select-none text-[10px] sm:text-[11px] font-mono text-slate-655 z-10 shadow-xs" id="running-ticker-tape">
          <div className="inline-block animate-marquee tracking-wider">
            <span className="text-blue-600 font-bold mx-4">● COMPONENT OPERATING FREQUENCY: 50.00 Hz (STABLE)</span>
            <span className="text-emerald-600 font-bold mx-4">● TELEMETRY INGRESS FLOW: 100% NOMINAL RESPONSE</span>
            <span className="text-sky-600 font-bold mx-4">● MEAN FORECAST ERROR RATIO (MAE): &lt; 140 Units</span>
            <span className="text-blue-600 font-bold mx-4">● DISTRIBUTED SOLAR FEEDS: INTEGRATED CAP 142.1 GW</span>
            <span className="text-emerald-600 font-bold mx-4">● MODEL CONVERGENCE INDEX: STABLE UNDER RANDOM BIAS SPARKING</span>
            <span className="text-sky-600 font-bold mx-4">● LSTM TRAINING BATCHES: FULLY SYNCED TO SHUNT PROTOCOLS</span>
          </div>
        </div>
      </section>
      )}

      {/* --- DASHBOARD WRAPPER --- */}
      <main className="flex-grow max-w-7xl mx-auto px-4 lg:px-8 py-8 w-full space-y-12 relative z-10">

        {/* --- URJA MITRA BILINGUAL COMPANION & QUICK GUIDE --- */}
        {activeScreen === "overview" && (
          <section 
            id="urja-mitra-guide-center" 
            className="bg-gradient-to-br from-blue-50 to-indigo-50/40 p-6 md:p-8 rounded-3xl border border-blue-150 shadow-xs relative overflow-hidden space-y-6 animate-fade-in-up"
          >
          {/* Saffron and Green corner ribbons for subtle Indian patriotic identity */}
          <div className="absolute top-0 left-0 w-24 h-1.5 bg-[#FF9933]"></div>
          <div className="absolute top-0 left-24 w-24 h-1.5 bg-white"></div>
          <div className="absolute top-0 left-48 w-24 h-1.5 bg-[#128807]"></div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Left: Urja Mitra Avatar, Conversation and Topic selection */}
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center gap-4">
                {/* Glowing Urja Mitra Animated Avatar */}
                <div className="relative shrink-0">
                  <div className="absolute inset-0 bg-amber-500/20 rounded-full blur-md animate-ping"></div>
                  <div className="h-16 w-16 rounded-full bg-gradient-to-tr from-amber-400 to-amber-500 border border-amber-300 flex items-center justify-center text-white font-display font-black shadow-md relative">
                    <Zap className="h-8 w-8 text-white animate-bounce" />
                    {/* Glowing light indicator */}
                    <span className="absolute bottom-0 right-0 h-4.5 w-4.5 bg-emerald-500 border-2 border-white rounded-full flex items-center justify-center">
                      <span className="h-2 w-2 bg-white rounded-full animate-pulse"></span>
                    </span>
                  </div>
                </div>

                <div className="text-left">
                  <span className="px-3 py-1 rounded-full bg-amber-100 border border-amber-250 text-amber-800 text-[10px] font-mono font-black uppercase tracking-wider inline-block">
                    {language === "EN" ? "YOUR GRID ASSISTANT" : "आपका ग्रिड सहायक"}
                  </span>
                  <h3 className="font-display font-extrabold text-lg sm:text-xl text-slate-900 mt-1">
                    {language === "EN" ? "Urja Mitra • India's Personal Smart Grid Guide" : "ऊर्जा मित्र • भारत का व्यक्तिगत स्मार्ट ग्रिड गाइड"}
                  </h3>
                  <p className="text-xs text-slate-500 font-medium">
                    {language === "EN" 
                      ? "Namaste! I'm your digital guide. Let me help you understand this portal and how to control it."
                      : "नमस्ते! मैं आपका डिजिटल गाइड हूँ। मैं आपको इस पोर्टल को समझने और इसे नियंत्रित करने में मदद करूँगा।"}
                  </p>
                </div>
              </div>

              {/* Chat Bubble Interface */}
              <div className="bg-white rounded-2xl border border-slate-200 p-4 relative shadow-xs text-left">
                {/* Speech arrow */}
                <div className="absolute -top-2.5 left-8 h-5 w-5 bg-white border-t border-l border-slate-200 rotate-45"></div>
                
                <div className="relative z-10 space-y-3">
                  {guideTopic === "welcome" && (
                    <>
                      <h4 className="font-bold text-sm text-blue-600 flex items-center gap-1">
                        <Sparkles className="h-4 w-4 text-amber-500" />
                        {language === "EN" ? "1. What is this Portal?" : "1. यह पोर्टल क्या है?"}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans font-medium">
                        {language === "EN" ? (
                          <>
                            This portal is an interactive dashboard created under the <strong>National Smart Grid Mission (NSGM), Ministry of Power, Government of India</strong>. 
                            It helps electrical engineers and government operators monitor how much electricity households in India are consuming in real-time. 
                            By using <strong>Machine Learning Artificial Intelligence (AI)</strong>, the system predicts tomorrow's electricity demand so that power dispatch companies can prepare, prevent power blackouts, and incorporate more solar/wind energy!
                          </>
                        ) : (
                          <>
                            यह पोर्टल <strong>राष्ट्रीय स्मार्ट ग्रिड मिशन (NSGM), विद्युत मंत्रालय, भारत सरकार</strong> के तहत बनाया गया एक इंटरेटिव डैशबोर्ड है। 
                            यह इंजीनियरों और सरकारी ऑपरेटरों को यह निगरानी करने में मदद करता है कि भारतीय घरों में वास्तविक समय (real-time) में कितनी बिजली की खपत हो रही है। 
                            <strong>मशीन लर्निंग आर्टिफिशियल इंटेलिजेंस (AI)</strong> का उपयोग करके, यह सिस्टम कल की बिजली की मांग का अनुमान लगाता है ताकि बिजली वितरण कंपनियां तैयारी कर सकें, बिजली कटौती (ब्लैकआउट) को रोक सकें, और अधिक सौर/पवन ऊर्जा को जोड़ सकें!
                          </>
                        )}
                      </p>
                    </>
                  )}

                  {guideTopic === "settings" && (
                    <>
                      <h4 className="font-bold text-sm text-blue-600 flex items-center gap-1">
                        <Sliders className="h-4 w-4 text-blue-600" />
                        {language === "EN" ? "2. Understanding the Controls & Settings" : "2. नियंत्रण और सेटिंग्स को समझें"}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans font-medium">
                        {language === "EN" ? (
                          <>
                            We designed this portal to be accessible for everyone. Here are the simple settings you can play with:
                          </>
                        ) : (
                          <>
                            हमने इस पोर्टल को सभी के लिए सुलभ बनाने के लिए डिज़ाइन किया है। यहाँ वे सरल सेटिंग्स हैं जिनका आप उपयोग कर सकते हैं:
                          </>
                        )}
                      </p>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 text-xs text-slate-500 font-sans font-medium">
                        <li className="bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                          <strong className="text-slate-800 block mb-0.5">🌐 {language === "EN" ? "Portal Language" : "पोर्टल भाषा"}</strong>
                          {language === "EN" 
                            ? "Switch between English and Hindi using the buttons in the header bar at the top."
                            : "शीर्ष पर हेडर बार में दिए गए बटनों का उपयोग करके अंग्रेजी और हिंदी के बीच स्विच करें।"}
                        </li>
                        <li className="bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                          <strong className="text-slate-800 block mb-0.5">🔍 {language === "EN" ? "Accessibility Font Zoom" : "टेक्स्ट का आकार बदलें"}</strong>
                          {language === "EN" 
                            ? "Click A-, A, or A+ in the header to change text sizing so you can read everything comfortably."
                            : "आराम से सब कुछ पढ़ने के लिए हेडर में A-, A, या A+ पर क्लिक करके टेक्स्ट का आकार बदलें।"}
                        </li>
                        <li className="bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                          <strong className="text-slate-800 block mb-0.5">⚡ {language === "EN" ? "Live Telemetry Feed" : "लाइव ग्रिड फीड"}</strong>
                          {language === "EN" 
                            ? "Toggle the 'Live Grid Feed' switch in Module 1 to pause or run the simulation ticker. Pausing helps you audit data."
                            : "सिमुलेशन को रोकने या चलाने के लिए मॉड्यूल 1 में 'लाइव ग्रिड फीड' स्विच का उपयोग करें। रोकने से डेटा का विश्लेषण आसान होता है।"}
                        </li>
                        <li className="bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                          <strong className="text-slate-800 block mb-0.5">🏢 {language === "EN" ? "Regional Filtering" : "क्षेत्रीय फ़िल्टर"}</strong>
                          {language === "EN" 
                            ? "Click on any of the five regional grid cards (Northern, Western, Southern, etc.) to immediately focus only on that region's nodes!"
                            : "किसी भी पांच क्षेत्रीय ग्रिड कार्ड (उत्तरी, पश्चिमी, दक्षिणी, आदि) पर क्लिक करके तुरंत केवल उस क्षेत्र के नोड्स पर ध्यान केंद्रित करें!"}
                        </li>
                      </ul>
                    </>
                  )}

                  {guideTopic === "module1" && (
                    <>
                      <h4 className="font-bold text-sm text-blue-600 flex items-center gap-1">
                        <Database className="h-4 w-4 text-blue-600" />
                        {language === "EN" ? "3. Module 1: Smart Meter Data Collection Guide" : "3. मॉड्यूल 1: स्मार्ट मीटर डेटा संग्रह गाइड"}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans font-medium">
                        {language === "EN" ? (
                          <>
                            In this module, you view the live electrical measurements (telemetry) coming from digital smart meters installed in consumer homes. 
                            You can filter by a single household or tier, and even drag and drop a real CSV data sheet downloaded from Kaggle to replace our simulations with your own files!
                          </>
                        ) : (
                          <>
                            इस मॉड्यूल में, आप उपभोक्ताओं के घरों में लगे डिजिटल स्मार्ट मीटरों से आने वाले लाइव विद्युत मापों (telemetry) को देखते हैं। 
                            आप एक घरेलू आईडी या लोड स्तर द्वारा फ़िल्टर कर सकते हैं, और हमारे सिमुलेशन को अपनी फ़ाइलों से बदलने के लिए कैगल से डाउनलोड की गई वास्तविक सीएसवी डेटा शीट भी खींचकर डाल सकते हैं!
                          </>
                        )}
                      </p>
                      <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs font-mono font-bold text-slate-700 flex flex-wrap gap-4 mt-2">
                        <div>💡 {language === "EN" ? "How to use this:" : "इसे कैसे उपयोग करें:"}</div>
                        <div className="font-sans font-medium text-slate-600 flex flex-col gap-1.5 w-full">
                          <span>1️⃣ {language === "EN" ? "Click 'Northern Grid Hub' card above to load state filters." : "क्षेत्रीय फ़िल्टर सक्रिय करने के लिए ऊपर 'उत्तरी ग्रिड हब' कार्ड पर क्लिक करें।"}</span>
                          <span>2️⃣ {language === "EN" ? "Select a single Household ID from the dropdown to see its historic consumption line." : "ड्रॉपडाउन से एक घरेलू आईडी चुनें और उसका ऐतिहासिक खपत वक्र देखें।"}</span>
                          <span>3️⃣ {language === "EN" ? "Check out the status label: High (over 4.5 kW loads), Medium, or Low consumption." : "खपत स्तर देखें: उच्च (4.5 kW से अधिक लोड), मध्यम, या कम खपत वाले घर।"}</span>
                        </div>
                      </div>
                    </>
                  )}

                  {guideTopic === "module2" && (
                    <>
                      <h4 className="font-bold text-sm text-blue-600 flex items-center gap-1">
                        <Cpu className="h-4 w-4 text-blue-600" />
                        {language === "EN" ? "4. Module 2: AI Forecasting Models Explained" : "4. मॉड्यूल 2: एआई भविष्यवाणी मॉडल की जानकारी"}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans font-medium">
                        {language === "EN" ? (
                          <>
                            Predicting future electricity consumption is hard. To do this, our portal loads 3 distinct AI mathematical models:
                          </>
                        ) : (
                          <>
                            भविष्य की बिजली खपत की भविष्यवाणी करना कठिन है। ऐसा करने के लिए, हमारा पोर्टल 3 अलग-अलग एआई गणितीय मॉडल लोड करता है:
                          </>
                        )}
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs font-sans font-medium">
                        <div className="bg-blue-50/50 p-2.5 rounded-xl border border-blue-100">
                          <strong className="text-blue-700 block mb-0.5">🧠 LSTM Neural Network</strong>
                          {language === "EN" 
                            ? "An advanced Deep Learning system that works like a human brain's memory, remembering long patterns of past power usage."
                            : "एक उन्नत डीप लर्निंग सिस्टम जो मानव मस्तिष्क की याददाश्त की तरह काम करता है, बिजली के पुराने उपयोग पैटर्न को याद रखता है।"}
                        </div>
                        <div className="bg-emerald-50/50 p-2.5 rounded-xl border border-emerald-100">
                          <strong className="text-emerald-700 block mb-0.5">📈 ARIMA statistical</strong>
                          {language === "EN" 
                            ? "A classic mathematical model that analyzes chronological sequences to project future linear movements."
                            : "एक क्लासिक गणितीय मॉडल जो भविष्य के मांग प्रवाह को प्रोजेक्ट करने के लिए समय श्रृंखला अनुक्रमों का विश्लेषण करता है।"}
                        </div>
                        <div className="bg-amber-50/50 p-2.5 rounded-xl border border-amber-100">
                          <strong className="text-amber-700 block mb-0.5">📈 Meta Prophet Model</strong>
                          {language === "EN" 
                            ? "An additive regression model built for multi-period seasonal curves (daily, weekly) and holiday effects."
                            : "एक योगात्मक प्रतिगमन मॉडल जो बहु-अवधि मौसमी वक्रों (दैनिक, साप्ताहिक) और अवकाश प्रभावों के लिए बनाया गया है।"}
                        </div>
                      </div>
                      <p className="text-xs text-slate-500 font-sans font-medium mt-1">
                        💡 {language === "EN" 
                          ? "Compare Mode buttons let you hide or overlay curves so you can see which model makes the most accurate predictions (closest to the solid green line)!" 
                          : "तुलना मोड बटन आपको वक्रों को छिपाने या ऊपर रखने की अनुमति देते हैं ताकि आप देख सकें कि कौन सा मॉडल सबसे सटीक भविष्यवाणी करता है!"}
                      </p>
                    </>
                  )}

                  {guideTopic === "module3" && (
                    <>
                      <h4 className="font-bold text-sm text-blue-600 flex items-center gap-1">
                        <TrendingUp className="h-4 w-4 text-blue-600" />
                        {language === "EN" ? "5. Module 3: Grid Stabilization & Operators Actions" : "5. मॉड्यूल 3: ग्रिड स्थिरीकरण और ऑपरेटर के निर्देश"}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans font-medium">
                        {language === "EN" ? (
                          <>
                            Electrical load patterns change radically depending on the day of the week. 
                            On busy school/office weekdays, demand spikes sharply in the morning (07:00 - 09:00) and evening (18:00 - 22:00) as families return home. 
                            Our system monitors these deviations and automatically recommends smart stabilization rules (like storing solar power in large batteries, or turning off heavy machinery during peaks) so that the National Grid never collapses!
                          </>
                        ) : (
                          <>
                            सप्ताह के दिन के आधार पर बिजली की मांग के पैटर्न में भारी बदलाव आता है। 
                            स्कूल/कार्यालय के दिनों (कार्यदिवसों) में, सुबह (07:00 - 09:00) और शाम (18:00 - 22:00) को मांग तेजी से बढ़ती है जब लोग घर लौटते हैं। 
                            हमारा सिस्टम इन विचलनों की निगरानी करता है और स्वचालित रूप से ग्रिड को सुरक्षित रखने के निर्देश (जैसे बड़ी बैटरियों में सौर ऊर्जा का भंडारण, या पीक आवर्स के दौरान भारी मशीनरी को बंद करना) की सिफारिश करता है!
                          </>
                        )}
                      </p>
                      <p className="text-xs text-slate-500 font-mono font-bold mt-1">
                        👉 {language === "EN" 
                          ? "Check out the Recommendations Panel on the right of Module 3 to read operator action rules!"
                          : "ऑपरेटर निर्देशों को पढ़ने के लिए मॉड्यूल 3 के दाईं ओर स्थित 'सिफारिश पैनल' को देखें!"}
                      </p>
                    </>
                  )}
                </div>
              </div>

              {/* Guide Topic Navigation Tabs */}
              <div className="flex flex-wrap items-center gap-1.5 pt-2" id="guide-tabs-container">
                {[
                  { id: "welcome", labelEN: "1. What is this?", labelHI: "1. यह क्या है?" },
                  { id: "settings", labelEN: "2. Settings Guide", labelHI: "2. सेटिंग्स गाइड" },
                  { id: "module1", labelEN: "3. Smart Meters", labelHI: "3. स्मार्ट मीटर" },
                  { id: "module2", labelEN: "4. AI Forecasting", labelHI: "4. एआई भविष्यवाणी" },
                  { id: "module3", labelEN: "5. Grid Control", labelHI: "5. ग्रिड नियंत्रण" }
                ].map(item => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setGuideTopic(item.id);
                      setActiveStepLog(`Guide synchronized to section: [${item.labelEN}]`);
                      
                      // Dynamically scroll to the appropriate element to visually help them
                      if (item.id === "module1") {
                        document.getElementById("module-smart-meter")?.scrollIntoView({ behavior: "smooth" });
                      } else if (item.id === "module2") {
                        document.getElementById("module-forecasting-model")?.scrollIntoView({ behavior: "smooth" });
                      } else if (item.id === "module3") {
                        document.getElementById("module-grid-insights")?.scrollIntoView({ behavior: "smooth" });
                      }
                    }}
                    className={`text-xs px-3 py-2 rounded-xl border transition-all cursor-pointer font-bold ${
                      guideTopic === item.id
                        ? "bg-blue-600 border-blue-600 text-white shadow-xs scale-102"
                        : "bg-white border-slate-200 text-slate-600 hover:text-blue-600 hover:border-blue-400"
                    }`}
                  >
                    {language === "EN" ? item.labelEN : item.labelHI}
                  </button>
                ))}
              </div>
            </div>

            {/* Right: National Emblem, Quick Setup list and Quick Reset controls */}
            <div className="lg:col-span-4 bg-white/80 backdrop-blur-md rounded-2xl border border-slate-200 p-5 space-y-4 text-left shadow-xs">
              <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
                <StateEmblem />
                <div>
                  <span className="text-[10px] text-slate-400 font-mono uppercase block font-bold leading-none">Government Portal</span>
                  <span className="text-xs font-display font-extrabold text-slate-800 tracking-tight block mt-0.5">Ministry of Power</span>
                  <span className="text-[9px] text-emerald-600 font-mono tracking-wider font-extrabold block">NSGM DIRECTIVE COMPLIANT</span>
                </div>
              </div>

              {/* Simple Step-by-Step interactive checklist */}
              <div className="space-y-3">
                <span className="text-[10px] font-mono text-slate-550 uppercase block tracking-wider font-bold">
                  {language === "EN" ? "CITIZEN'S QUICK WALKTHROUGH" : "नागरिकों के लिए त्वरित मार्गदर्शिका"}
                </span>

                <div className="space-y-2 text-xs font-sans font-medium text-slate-600">
                  <div className="flex items-start gap-2.5 p-2 bg-slate-50/50 rounded-xl border border-slate-100">
                    <span className="h-5 w-5 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center font-bold text-[10px] shrink-0 font-mono">1</span>
                    <p className="leading-tight">
                      {language === "EN" 
                        ? "Click the Hindi / English (LANG) toggles above to read in your preferred language."
                        : "अपनी पसंदीदा भाषा में पढ़ने के लिए ऊपर दिए गए हिंदी / अंग्रेजी बटनों पर क्लिक करें।"}
                    </p>
                  </div>

                  <div className="flex items-start gap-2.5 p-2 bg-slate-50/50 rounded-xl border border-slate-100">
                    <span className="h-5 w-5 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center font-bold text-[10px] shrink-0 font-mono">2</span>
                    <p className="leading-tight">
                      {language === "EN" 
                        ? "Scroll down to Module 1, use Household selection dropdown to look at one house's consumption."
                        : "नीचे मॉड्यूल 1 पर जाएँ, और किसी एक घर की खपत देखने के लिए 'घरेलू आईडी' ड्रॉपडाउन का उपयोग करें।"}
                    </p>
                  </div>

                  <div className="flex items-start gap-2.5 p-2 bg-slate-50/50 rounded-xl border border-slate-100">
                    <span className="h-5 w-5 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center font-bold text-[10px] shrink-0 font-mono">3</span>
                    <p className="leading-tight">
                      {language === "EN" 
                        ? "In Module 2, click 'ARIMA' or 'Prophet' to load and compare different AI models' forecasts!"
                        : "विभिन्न एआई मॉडलों के पूर्वानुमानों की तुलना करने के लिए मॉड्यूल 2 में 'ARIMA' या 'Prophet' पर क्लिक करें!"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Reset selection panel */}
              <div className="pt-3 border-t border-slate-100 flex justify-between items-center">
                <span className="text-[10px] text-slate-400 font-mono font-medium">Need to restore settings?</span>
                <button
                  onClick={() => {
                    setSelectedHouseholdId("All");
                    setSelectedTier("All");
                    setSelectedDateRange("7days");
                    setSelectedModelId("lstm");
                    setCompareMode("both");
                    setLanguage("EN");
                    setFontSizeOffset(0);
                    setActiveGridRegion("All");
                    handleResetImport();
                    setActiveStepLog("Restored all portal parameters and filters back to National Grid default.");
                  }}
                  className="bg-slate-100 hover:bg-slate-200 border border-slate-250 text-slate-700 font-bold text-[10px] font-mono px-3 py-1.5 rounded-lg transition-all cursor-pointer flex items-center gap-1"
                >
                  <Shuffle className="h-3 w-3" />
                  {language === "EN" ? "Reset Portal" : "पोर्टल रीसेट करें"}
                </button>
              </div>
            </div>

          </div>
        </section>
        )}

        {/* --- INTRODUCTION: HEALTH OF INDIAN NATIONAL GRID & REGIONAL DESPATCH AUTONOMY --- */}
        {activeScreen === "overview" && (
          <>
            <section className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-xs relative overflow-hidden space-y-6 animate-fade-in-up">
          {/* Top Banner Accent - Soft blue to sky blue government theme */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-sky-400 to-emerald-500" />

          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div className="space-y-1.5 text-left">
              <span className="text-[9px] font-mono tracking-widest text-blue-600 uppercase font-bold bg-blue-50 border border-blue-150 px-2.5 py-1 rounded-full inline-block">
                Grid System Overview
              </span>
              <h3 className="font-display font-black text-2xl text-slate-850 tracking-tight">
                Synchronized Smart Grid Monitoring & Real-Time Ingress
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 max-w-4xl font-medium leading-relaxed">
                Smart electricity infrastructures rely on real-time loads monitoring to establish dispatch orders. Click on any regional grid hub card below to filter smart meters sequentially, query operational stats, and trigger autonomous AI balance advisories.
              </p>
            </div>
            
            <div className="bg-slate-50/85 p-4 rounded-2xl border border-slate-200 shrink-0 space-y-1.5 w-full md:w-auto text-left shadow-xs">
              <span className="text-[9px] font-mono text-slate-500 uppercase block tracking-wider font-bold">
                GRID STATISTICS HIGHLIGHTS
              </span>
              <div className="flex items-center gap-2">
                <span className="text-emerald-600 font-mono font-bold text-xs">✓ 441.5 GW</span>
                <span className="text-[10px] text-slate-600 font-semibold">Total Monitored Capacity</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-blue-600 font-mono font-bold text-xs">✓ 15-Min Sync</span>
                <span className="text-[10px] text-slate-600 font-semibold">Latency Refresh Cycle</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sky-600 font-mono font-bold text-xs">✓ 50.0 Hz</span>
                <span className="text-[10px] text-slate-600 font-semibold">System Stable Frequency</span>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Regional Grid Cards */}
        <div className="space-y-4 text-left">
          <div className="flex justify-between items-center whitespace-nowrap">
            <span className="text-xs font-mono text-blue-600 tracking-wider uppercase font-bold flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Synchronized Grid Stations
            </span>
            <span className="text-[10px] text-slate-550 hidden sm:inline font-mono font-bold">
              *CLICK CARD TO FILTER THE RELATED METER TELEMETRY BELOW
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              {
                id: "nr",
                abbreviation: "NR",
                titleEN: "Northern Grid Hub",
                capacity: "125.4 GW",
                cleanShare: "38.5%",
                center: "NRLDC Control",
                states: "UP, Delhi, Punjab, Haryana, RJ",
                color: "from-blue-500/10 to-blue-600/5",
                glow: "group-hover:border-blue-500/50",
                status: "Synchronized",
                nodeId: "HH-3041"
              },
              {
                id: "wr",
                abbreviation: "WR",
                titleEN: "Western Grid Hub",
                capacity: "118.2 GW",
                cleanShare: "26.8%",
                center: "WRLDC Control",
                states: "Maharashtra, Gujarat, MP, CG",
                color: "from-sky-500/10 to-sky-600/5",
                glow: "group-hover:border-sky-500/50",
                status: "Synchronized",
                nodeId: "HH-1042"
              },
              {
                id: "sr",
                abbreviation: "SR",
                titleEN: "Southern Grid Hub",
                capacity: "94.8 GW",
                cleanShare: "44.2%",
                center: "SRLDC Control",
                states: "Tamil Nadu, Karnataka, AP, Kerala",
                color: "from-emerald-500/10 to-emerald-600/5",
                glow: "group-hover:border-emerald-500/50",
                status: "Synchronized",
                nodeId: "HH-2130"
              },
              {
                id: "er",
                abbreviation: "ER",
                titleEN: "Eastern Grid Hub",
                capacity: "37.9 GW",
                cleanShare: "15.4%",
                center: "ERLDC Control",
                states: "West Bengal, Bihar, Odisha, JH",
                color: "from-indigo-500/10 to-indigo-600/5",
                glow: "group-hover:border-indigo-500/50",
                status: "Synchronized",
                nodeId: "HH-1289"
              },
              {
                id: "ner",
                abbreviation: "NER",
                titleEN: "North-Eastern Grid",
                capacity: "5.8 GW",
                cleanShare: "62.0% Hydro",
                center: "NERLDC Control",
                states: "Assam, Meghalaya, Arunachal, MP",
                color: "from-violet-500/10 to-violet-600/5",
                glow: "group-hover:border-violet-500/50",
                status: "Synchronized",
                nodeId: "HH-3759"
              }
            ].map((region) => {
              const isActive = activeGridRegion === region.id;
              return (
                <button
                  key={region.id}
                  onClick={() => {
                    if (activeGridRegion === region.id) {
                      setActiveGridRegion("All");
                      setSelectedHouseholdId("All");
                      setActiveStepLog(`Reset grid query to All Interconnected National Nodes`);
                    } else {
                      setActiveGridRegion(region.id);
                      setSelectedHouseholdId(region.nodeId);
                      setActiveStepLog(`Query focused synchronously on regional grid hub [${region.abbreviation}]`);
                    }
                  }}
                  className={`group text-left border rounded-2xl p-4 transition-all duration-300 relative overflow-hidden h-full flex flex-col justify-between cursor-pointer focus:outline-none ${
                    isActive 
                      ? "bg-slate-900 border-blue-500 ring-2 ring-blue-500/20 scale-[1.01]" 
                      : "bg-white border-slate-200 hover:border-blue-400 hover:bg-slate-50/50 hover:shadow-xs"
                  }`}
                >
                  {/* Corner gradient backdrop glow */}
                  <div className={`absolute top-0 right-0 h-16 w-16 bg-gradient-to-br ${region.color} blur-2xl opacity-75 group-hover:scale-125 transition-transform`} />
                  
                  <div className="space-y-3 relative z-10">
                    <div className="flex justify-between items-start">
                      <span className={`text-[9px] font-black font-mono px-2 py-0.5 rounded ${isActive ? 'bg-blue-500 text-white' : 'bg-blue-50 text-blue-700 border border-blue-100'}`}>
                        {region.abbreviation}
                      </span>
                      <span className={`text-[8px] font-mono font-bold px-1.5 py-0.2 rounded uppercase border ${isActive ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/20' : 'bg-emerald-50 text-emerald-800 border-emerald-200'}`}>
                        {region.status}
                      </span>
                    </div>

                    <div>
                      <h4 className={`font-display font-bold text-xs sm:text-sm ${isActive ? 'text-white' : 'text-slate-800'} group-hover:text-blue-600 transition-colors leading-tight`}>
                        {region.titleEN}
                      </h4>
                      <p className={`text-[10px] ${isActive ? 'text-slate-350' : 'text-slate-500'} leading-none mt-1 font-mono font-semibold`}>
                        {region.center}
                      </p>
                    </div>

                    <div className={`grid grid-cols-2 gap-2 pt-2 border-t ${isActive ? 'border-slate-800' : 'border-slate-100'}`}>
                      <div>
                        <span className={`text-[8px] ${isActive ? 'text-slate-400' : 'text-slate-400'} uppercase font-mono block font-bold`}>Peak Load</span>
                        <span className={`text-xs font-mono font-black ${isActive ? 'text-slate-100' : 'text-slate-800'}`}>{region.capacity}</span>
                      </div>
                      <div>
                        <span className={`text-[8px] ${isActive ? 'text-slate-400' : 'text-slate-450'} uppercase font-mono block font-bold`}>Clean Share</span>
                        <span className="text-xs font-mono font-black text-blue-500">{region.cleanShare}</span>
                      </div>
                    </div>
                  </div>

                  <div className={`pt-3 mt-3 border-t ${isActive ? 'border-slate-800' : 'border-slate-100'} relative z-10 flex flex-col justify-end`}>
                    <p className={`text-[9px] ${isActive ? 'text-slate-300' : 'text-slate-500'} line-clamp-1`}>
                      <span className="font-bold">Covered:</span> {region.states}
                    </p>
                    <div className="flex justify-between items-center text-[9px] font-mono mt-2 font-bold">
                      <span className={isActive ? 'text-blue-400' : 'text-blue-600'}>
                        {isActive ? "✓ SELECTED" : "FOCUS STATION"}
                      </span>
                      <ChevronRight className={`h-3 w-3 transition-transform ${isActive ? "rotate-90 text-blue-400" : "group-hover:translate-x-1 text-slate-400"}`} />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
        </>
        )}

        {/* --- MODULE 1: SMART METER DATA COLLECTION --- */}
        {activeScreen === "meters" && (
          <section id="module-smart-meter" className="space-y-6 scroll-mt-20">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-200 pb-5">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-mono border border-blue-150 font-bold uppercase">MODULE 01</span>
                <h3 className="font-display font-extrabold text-xl text-slate-900">
                  {dict[language].activeReadings}
                </h3>
              </div>
              <p className="text-xs text-slate-500 mt-1 font-medium">
                {language === "EN" 
                  ? "Real-time dispatch curve tracking and live household smart electricity meter database nodes."
                  : "वास्तविक समय प्रेषण वक्र ट्रैकिंग और लाइव घरेलू स्मार्ट बिजली मीटर डेटाबेस नोड्स।"}
              </p>
            </div>

            {/* Simulation toggle */}
            <div className="flex items-center gap-3 bg-white border border-slate-200 p-2 rounded-xl shadow-xs">
              <span className="text-xs text-slate-500 font-mono font-semibold pl-1">Live Grid Feed:</span>
              <button 
                onClick={() => setIsLiveEnabled(!isLiveEnabled)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none cursor-pointer ${
                  isLiveEnabled ? "bg-emerald-500" : "bg-slate-200"
                }`}
              >
                <span className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-xs transition-transform ${
                  isLiveEnabled ? "translate-x-6" : "translate-x-1"
                }`} />
              </button>
              <span className={`text-[11px] font-mono font-bold uppercase w-8 ${isLiveEnabled ? "text-emerald-605 text-emerald-600 animate-pulse" : "text-slate-400"}`}>
                {isLiveEnabled ? "Live" : "Hold"}
              </span>
            </div>
          </div>

          {/* Kaggle Smart Meter Dataset Drag & Drop Importer */}
          <div 
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`transition-all duration-300 rounded-2xl border p-5 flex flex-col md:flex-row gap-5 items-center justify-between bg-white ${
              isDragging 
                ? "bg-blue-50/55 border-blue-400 border-dashed scale-[1.01]" 
                : "border-slate-200 hover:border-blue-400 shadow-xs"
            }`}
            id="dataset-drop-zone"
          >
            <div className="flex items-center gap-4 w-full md:w-auto">
              <div className="p-3 bg-blue-50 border border-blue-150 rounded-xl shrink-0 hidden sm:block">
                <Layers className={`h-6 w-6 text-blue-600 ${isDragging ? "animate-bounce" : ""}`} />
              </div>
              <div className="text-left">
                <h4 className="font-display font-bold text-slate-800 flex flex-wrap items-center gap-2">
                  <span>Import Kaggle Smart Meter Dataset</span>
                  <span className="text-[10px] bg-blue-105 bg-blue-100 border border-blue-200 text-blue-700 px-2.5 py-0.5 rounded-full uppercase font-mono font-bold tracking-wider">
                    Kaggle ziya07 Compatible
                  </span>
                </h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed max-w-xl font-medium">
                  Drag and drop any compatible smart meter CSV (with columns like <code>LCLid / DateTime / KWH</code>) here to instantly update tables, charts, forecasts, and KPIs!
                </p>
                {csvError && (
                  <p className="text-xs text-rose-600 font-mono mt-2 font-semibold flex items-center gap-1">
                    ⚠️ Error: {csvError}
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-end">
              {importedCsvSummary ? (
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 flex items-center gap-4 text-xs font-mono text-slate-700 shadow-xs">
                  <div className="text-left">
                    <span className="text-slate-400 block text-[9px] uppercase font-bold">Import Status</span>
                    <span className="text-emerald-600 font-bold">✓ SUCCESSFUL</span>
                  </div>
                  <div className="h-6 w-[1px] bg-slate-200"></div>
                  <div className="text-left">
                    <span className="text-slate-400 block text-[9px] uppercase">Records</span>
                    <span className="text-slate-700 font-semibold">{importedCsvSummary.totalRecords} Rows</span>
                  </div>
                  <div className="h-6 w-[1px] bg-slate-200"></div>
                  <div className="text-left">
                    <span className="text-slate-400 block text-[9px] uppercase">Households</span>
                    <span className="text-slate-700 font-semibold">{importedCsvSummary.householdsCount} nodes</span>
                  </div>
                  <button
                    onClick={handleResetImport}
                    className="ml-2 bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-600 px-2.5 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer font-bold"
                  >
                    Reset Feed
                  </button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <label className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs font-mono px-4 py-2.5 rounded-xl transition-all shadow-xs active:scale-95 cursor-pointer flex items-center gap-1.5 hover:opacity-90">
                    <Shuffle className="h-3.5 w-3.5" />
                    Browse CSV File
                    <input 
                      type="file" 
                      accept=".csv" 
                      className="hidden" 
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) processCSVFile(file);
                      }} 
                    />
                  </label>
                  <a 
                    href="https://www.kaggle.com/datasets/ziya07/smart-meter-electricity-consumption-dataset" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-white hover:bg-slate-50 border border-slate-200 text-slate-600 hover:text-slate-800 text-xs font-mono px-4 py-2.5 rounded-xl transition-all flex items-center gap-1 shadow-xs font-medium"
                  >
                    Kaggle Dataset Page <ArrowUpRight className="h-3.5 w-3.5 text-slate-450" />
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Filters shelf */}
          <div className="bg-slate-50/80 backdrop-blur-md p-4 rounded-xl border border-slate-200 flex flex-wrap gap-4 items-center justify-between shadow-xs" id="filter-shelf">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2 text-slate-500 text-xs font-mono font-semibold">
                <Filter className="h-3.5 w-3.5 text-blue-600" />
                <span>Filters:</span>
              </div>

              {/* Household selection */}
              <div className="flex items-center gap-1.5">
                <label className="text-[11px] text-slate-550 font-mono font-bold uppercase font-sans">Household ID</label>
                <select
                  value={selectedHouseholdId}
                  onChange={(e) => setSelectedHouseholdId(e.target.value)}
                  className="bg-white border border-slate-200 rounded-lg px-2.5 py-1 text-xs text-slate-700 outline-none focus:border-blue-500 cursor-pointer shadow-xs font-semibold"
                >
                  <option value="All">{language === "EN" ? "All Chennai Smart Meters" : "सभी चेन्नई स्मार्ट मीटर"}</option>
                  {(customHouseholdIds.length > 0 ? customHouseholdIds : DEMO_HOUSEHOLD_IDS).map(id => (
                    <option key={id} value={id}>{getOfficialNodeLabel(id, language)}</option>
                  ))}
                </select>
              </div>

              {/* Consumption tier */}
              <div className="flex items-center gap-1.5">
                <label className="text-[11px] text-slate-500 font-mono font-bold uppercase font-sans">Power Tier</label>
                <select
                  value={selectedTier}
                  onChange={(e) => setSelectedTier(e.target.value)}
                  className="bg-white border border-slate-200 rounded-lg px-2.5 py-1 text-xs text-slate-700 outline-none focus:border-blue-500 cursor-pointer shadow-xs font-semibold"
                >
                  <option value="All">All Tiers</option>
                  <option value="High">High (&gt; 4.5 kWh)</option>
                  <option value="Medium">Medium (1.5 - 4.5 kWh)</option>
                  <option value="Low">Low (&lt; 1.5 kWh)</option>
                </select>
              </div>
            </div>

            {/* Date range filter */}
            <div className="flex items-center gap-2">
              <span className="text-[11px] text-slate-555 text-slate-500 font-mono font-bold uppercase">Time Interval</span>
              <div className="inline-flex bg-slate-100 p-0.5 rounded-lg border border-slate-200">
                {[
                  { value: "24h", label: "24 Hours" },
                  { value: "3days", label: "3 Days" },
                  { value: "7days", label: "7 Days" }
                ].map((range) => (
                  <button
                    key={range.value}
                    onClick={() => setSelectedDateRange(range.value)}
                    className={`text-[11px] font-mono px-2.5 py-1 rounded-md transition-all cursor-pointer font-semibold ${
                      selectedDateRange === range.value 
                        ? "bg-white border border-slate-250 text-blue-600 font-bold shadow-xs" 
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    {range.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Module 1 Twin Grid layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left: Dynamic telemetry table */}
            <div className="lg:col-span-12 xl:col-span-5 bg-white rounded-2xl border border-slate-200 flex flex-col justify-between overflow-hidden max-h-[440px] shadow-xs" id="meter-table-holder">
              <div className="p-4 border-b border-slate-200 bg-slate-50/50 flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <Database className="h-4 w-4 text-blue-600" />
                  <span className="text-xs font-display font-bold text-slate-800 tracking-wider uppercase">Active Meter Readings</span>
                </div>
                <span className="text-[10px] text-slate-505 text-slate-500 font-mono font-bold">
                  Showing {filteredHouseholds.length} of {households.length} nodes
                </span>
              </div>

              {/* Table Container */}
              <div className="overflow-y-auto flex-grow bg-white">
                {filteredHouseholds.length === 0 ? (
                  <div className="flex flex-col items-center justify-center p-12 text-center h-full">
                    <Info className="h-8 w-8 text-slate-400 mb-2" />
                    <p className="text-xs text-slate-505 text-slate-500 font-mono font-medium">No telemetry nodes matching selected filter.</p>
                    <button 
                      onClick={() => { setSelectedHouseholdId("All"); setSelectedTier("All"); }}
                      className="text-[11px] text-blue-600 hover:underline mt-2 font-mono font-bold"
                    >
                      Clear Active Filters
                    </button>
                  </div>
                ) : (
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-550 font-mono text-[10px] tracking-wider uppercase bg-slate-50 font-bold">
                        <th className="py-3 px-4 text-slate-500">Node ID</th>
                        <th className="py-3 px-4 text-slate-500">Loads (kWh)</th>
                        <th className="py-3 px-4 text-slate-500">Voltage (V)</th>
                        <th className="py-3 px-4 text-center text-slate-500">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-sans">
                      {filteredHouseholds.map((h, i) => (
                        <tr 
                          key={`${h.id}-${i}`}
                          className="hover:bg-slate-50 transition-colors group cursor-pointer"
                          onClick={() => setSelectedHouseholdId(h.id)}
                        >
                          <td className="py-2.5 px-4 font-sans font-bold text-slate-700 tracking-tight group-hover:text-blue-600">
                            <div className="flex flex-col">
                              <span className="text-xs">{getOfficialNodeLabel(h.id, language)}</span>
                              <span className="text-[10px] text-slate-400 font-mono font-normal">ID: {h.id}</span>
                            </div>
                          </td>
                          <td className="py-2.5 px-4 font-mono font-bold text-slate-800">
                            <span className="inline-block transition-transform duration-150 transform group-hover:translate-x-1">
                              {h.consumption} kW
                            </span>
                          </td>
                          <td className="py-2.5 px-4 font-mono text-slate-500 font-semibold">
                            {h.voltage}V
                          </td>
                          <td className="py-2.5 px-4 text-center">
                            <span className={`inline-block text-[10px] px-2.5 py-0.5 font-bold rounded-full border ${
                              h.tier === "High" 
                                ? "bg-rose-50 text-rose-700 border-rose-200" 
                                : h.tier === "Medium" 
                                ? "bg-amber-50 text-amber-700 border-amber-200" 
                                : "bg-emerald-50 text-emerald-700 border-emerald-200"
                            }`}>
                              {h.tier}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>

              {/* Table footer */}
              <div className="p-3 border-t border-slate-200 bg-slate-50 flex items-center justify-between text-[10px] text-slate-500 font-mono">
                <span className="flex items-center gap-1 font-bold">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  Dynamic sampling feed
                </span>
                <span className="font-semibold">Interval: ~4000ms refreshed</span>
              </div>
            </div>

            {/* Right: Dynamic Chart.js line tracking load profile */}
            <div className="lg:col-span-12 xl:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 flex flex-col justify-between min-h-[350px] shadow-xs">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="font-display font-bold text-sm text-slate-800 tracking-tight">
                      {selectedHouseholdId === "All" ? (language === "EN" ? "All Chennai Smart Meters Aggregated" : "सभी चेन्नई स्मार्ट मीटर कुल खपत") : `Interactive Load Profile — ${getOfficialNodeLabel(selectedHouseholdId, language)}`}
                    </h4>
                    <p className="text-[11px] text-slate-500 font-sans mt-0.5 font-medium">
                      Displaying kilowatt demand sequences over interval blocks ({selectedDateRange === "24h" ? "24 Hours" : selectedDateRange === "3days" ? "72 Hours" : "7 Days"}).
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] text-slate-500 font-mono bg-slate-50 px-2 py-0.5 border border-slate-200 rounded font-semibold">
                    <Clock className="h-3 w-3 text-blue-600" />
                    <span>UTC -07:00</span>
                  </div>
                </div>

                {/* Canvas Box */}
                <div className="h-[280px] w-full relative">
                  <canvas ref={meterChartCanvasRef} id="meter-telemetry-chart"></canvas>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-150 text-[10px] text-slate-455 text-slate-500 font-mono flex items-center justify-between font-semibold">
                <span>Interactive node plot: Hover to query exact values.</span>
                <span>Provider: Western Grid Node Network</span>
              </div>
            </div>

          </div>
        </section>
        )}

        {/* --- MODULE 2: FORECASTING MODELS --- */}
        {activeScreen === "ai-forecaster" && (
          <section id="module-forecasting-model" className="space-y-6 scroll-mt-20">
          <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-4 border-b border-slate-200 pb-5">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-full bg-emerald-55 bg-emerald-50 text-emerald-700 text-xs font-mono border border-emerald-150 font-bold uppercase">MODULE 02</span>
                <h3 className="font-display font-extrabold text-xl text-slate-900">
                  {language === "EN" ? "AI Demand Forecasting & Stress Simulator" : "एआई मांग पूर्वानुमान और ग्रिड तनाव सिम्युलेटर"}
                </h3>
              </div>
              <p className="text-xs text-slate-500 mt-1 font-medium">
                {language === "EN" 
                  ? "Compare forecasting models and play with environmental stress variables to simulate live grid responses."
                  : "पूर्वानुमान मॉडलों की तुलना करें और लाइव ग्रिड प्रतिक्रियाओं को अनुकरण करने के लिए पर्यावरणीय तनाव चरों के साथ खेलें।"}
              </p>
            </div>

            {/* Read-Only Status Badge explaining "no access to change/only view" */}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 text-blue-800 text-xs font-semibold">
              <span className="h-2 w-2 rounded-full bg-blue-500 animate-ping"></span>
              <span>
                {language === "EN" 
                  ? "🎮 INTERACTIVE SIMULATOR ACTIVE" 
                  : "🎮 इंटरएक्टिव सिम्युलेटर सक्रिय"}
              </span>
            </div>
          </div>

          {/* User-Friendly Notice explaining exactly what this module does in plain English & Hindi */}
          <div className="bg-gradient-to-r from-emerald-50 to-teal-50/50 p-4 rounded-2xl border border-emerald-150 text-left space-y-2">
            <h4 className="font-bold text-xs sm:text-sm text-emerald-800 flex items-center gap-1.5">
              <Sparkles className="h-4 w-4 text-emerald-600" />
              {language === "EN" ? "How to use this AI Forecaster & Simulator:" : "इस एआई पूर्वानुमानकर्ता और सिम्युलेटर का उपयोग कैसे करें:"}
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed font-sans font-medium">
              {language === "EN" ? (
                <>
                  Use the <strong>Stress Control knobs below</strong> to test the resilience of our three Machine Learning algorithms under heatwaves, festivals, or storms. 
                  Watch how the <strong>dotted predicted curve</strong> dynamically adapts to each stressor compared to the actual load. Toggle different AI models to find the most accurate forecaster.
                </>
              ) : (
                <>
                  हीटवेव, त्योहारों या तूफानों के तहत हमारे तीन मशीन लर्निंग एल्गोरिदम के लचीलेपन का परीक्षण करने के लिए <strong>नीचे दिए गए तनाव नियंत्रण नॉब्स</strong> का उपयोग करें। 
                  देखें कि वास्तविक लोड की तुलना में <strong>बिंदुवार (dotted) पूर्वानुमानित वक्र</strong> प्रत्येक तनाव के साथ कैसे अनुकूलित होता है। सबसे सटीक पूर्वानुमान खोजने के लिए विभिन्न एआई मॉडल पर स्विच करें।
                </>
              )}
            </p>
          </div>

          {/* Stress Simulator Control Panel */}
          <div className="bg-gradient-to-b from-slate-50 to-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4 text-left">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <Sliders className="h-5 w-5 text-blue-600" />
              <div>
                <h4 className="font-display font-black text-sm text-slate-800">
                  {language === "EN" ? "Atmospheric & Grid Stress Simulator" : "वायुमंडलीय और ग्रिड तनाव सिम्युलेटर"}
                </h4>
                <p className="text-[11px] text-slate-500 font-medium">
                  {language === "EN" 
                    ? "Tweak atmospheric variables and event-driven grid stressors to watch the AI forecast curves respond instantly." 
                    : "एआई पूर्वानुमान वक्रों की तात्कालिक प्रतिक्रिया देखने के लिए वायुमंडलीय चर और घटना-संचालित ग्रिड तनावों को ट्यून करें।"}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Scenario selector */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">
                  {language === "EN" ? "1. Select Regional Scenario" : "1. क्षेत्रीय परिदृश्य चुनें"}
                </label>
                <select
                  value={simulatedScenario}
                  onChange={(e) => {
                    setSimulatedScenario(e.target.value);
                    setActiveStepLog(`Simulation: Loaded ${e.target.value.toUpperCase()} grid scenario overlay`);
                  }}
                  className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-800 font-semibold focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none shadow-xs cursor-pointer"
                >
                  <option value="normal">{language === "EN" ? "Standard Operation Cycle" : "सामान्य संचालन चक्र"}</option>
                  <option value="heatwave">{language === "EN" ? "Severe Summer Heat Wave (+22% Peak)" : "भीषण ग्रीष्म लहर (+22% पीक)"}</option>
                  <option value="diwali">{language === "EN" ? "Diwali Festival Evening (+35% Lighting Peak)" : "दिवाली त्योहार शाम (+35% लाइटिंग पीक)"}</option>
                  <option value="cyclone">{language === "EN" ? "Monsoon Cyclone Emergency (-30% Load Drop)" : "मानसून चक्रवात आपातकाल (-30% लोड गिरावट)"}</option>
                </select>
                <p className="text-[10px] text-slate-500 leading-normal font-sans">
                  {simulatedScenario === "normal" && (language === "EN" ? "Grid operates on standard weekly consumer habits." : "ग्रिड मानक साप्ताहिक उपभोक्ता आदतों पर काम करता है।")}
                  {simulatedScenario === "heatwave" && (language === "EN" ? "Afternoon cooling and AC surge loads strains distribution nodes." : "दोपहर में कूलिंग और एसी सर्ज लोड वितरण नोड्स पर दबाव डालते हैं।")}
                  {simulatedScenario === "diwali" && (language === "EN" ? "Heavy residential illumination and festive activities create massive night peaks." : "भारी आवासीय प्रकाश व्यवस्था और त्योहारी गतिविधियाँ रात में भारी पीक बनाती हैं।")}
                  {simulatedScenario === "cyclone" && (language === "EN" ? "High winds cause emergency shutoffs; overall load drops heavily due to cool rains." : "तेज हवाओं के कारण आपातकालीन शटऑफ होते हैं; ठंडी बारिश के कारण कुल भार गिर जाता है।")}
                </p>
              </div>

              {/* Temperature Stress Slider */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">
                    {language === "EN" ? "2. Temperature Deviation" : "2. तापमान विचलन"}
                  </label>
                  <span className={`text-xs font-bold font-mono px-2 py-0.5 rounded ${simulatedTempStress > 0 ? "bg-rose-50 text-rose-600" : simulatedTempStress < 0 ? "bg-blue-50 text-blue-600" : "bg-slate-100 text-slate-600"}`}>
                    {simulatedTempStress > 0 ? `+${simulatedTempStress}` : simulatedTempStress}°C
                  </span>
                </div>
                <input
                  type="range"
                  min="-5"
                  max="10"
                  step="1"
                  value={simulatedTempStress}
                  onChange={(e) => {
                    const val = parseInt(e.target.value);
                    setSimulatedTempStress(val);
                    setActiveStepLog(`Simulation: Temperature adjusted by ${val}°C`);
                  }}
                  className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
                <div className="flex justify-between text-[10px] text-slate-400 font-mono font-bold">
                  <span>-5°C (Cooler)</span>
                  <span>0°C (Base)</span>
                  <span>+10°C (Extreme Heat)</span>
                </div>
                <p className="text-[10px] text-slate-505 text-slate-500 leading-normal font-sans">
                  {language === "EN" 
                    ? "Higher temperatures increase cooling load; negative deviation represents storm/rainy seasonal drops." 
                    : "उच्च तापमान कूलिंग भार बढ़ाता है; नकारात्मक विचलन तूफान/बारिश के मौसम में गिरावट को दर्शाता है।"}
                </p>
              </div>

              {/* Loss Shaving Slider */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">
                    {language === "EN" ? "3. Grid Loss Reduction" : "3. ग्रिड लाइन हानि कटौती"}
                  </label>
                  <span className="text-xs font-bold font-mono px-2 py-0.5 rounded bg-emerald-50 text-emerald-600">
                    {simulatedLossReduction}%
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="15"
                  step="1"
                  value={simulatedLossReduction}
                  onChange={(e) => {
                    const val = parseInt(e.target.value);
                    setSimulatedLossReduction(val);
                    setActiveStepLog(`Simulation: Line loss reduction set to ${val}%`);
                  }}
                  className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                />
                <div className="flex justify-between text-[10px] text-slate-400 font-mono font-bold">
                  <span>0% (Standard)</span>
                  <span>15% (Advanced Shaving)</span>
                </div>
                <p className="text-[10px] text-slate-505 text-slate-500 leading-normal font-sans">
                  {language === "EN" 
                    ? "Shaving transmission/distribution leakages using advanced high-voltage super-conductors." 
                    : "उन्नत हाई-वोल्टेज सुपर-कंडक्टर्स का उपयोग करके ट्रांसमिशन/वितरण रिसाव को कम करना।"}
                </p>
              </div>
            </div>
          </div>

          {/* Model select card grids */}
          <ModelForecastCard 
            models={FORECAST_MODELS}
            selectedModelId={selectedModelId}
            onSelectModel={(id) => {
              setSelectedModelId(id);
              setActiveStepLog(`Model Switch: Loaded ${id.toUpperCase()} forecasting parameters`);
            }}
          />

          {/* Comparison chart card */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 md:p-6 space-y-6 shadow-xs">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div>
                <h4 className="font-display font-bold text-base text-slate-850 leading-tight text-left">
                  {language === "EN" 
                    ? "Predicted vs Actual Chennai Electricity Consumption Curve (24-Hour Cycle)" 
                    : "पूर्वानुमानित बनाम वास्तविक चेन्नई बिजली खपत वक्र (24 घंटे का चक्र)"}
                </h4>
                <p className="text-xs text-slate-500 mt-1 font-sans font-medium text-left">
                  {language === "EN" ? (
                    <>
                      Target: Chennai Consolidated Grid Load. Loaded AI Model: <span className="font-mono text-emerald-600 font-bold">{activeModel.displayName}</span> (Tested Accuracy: {activeModel.accuracy}%).
                    </>
                  ) : (
                    <>
                      लक्ष्य: चेन्नई समेकित ग्रिड लोड। लोड किया गया एआई मॉडल: <span className="font-mono text-emerald-600 font-bold">{activeModel.displayName}</span> (परीक्षित सटीकता: {activeModel.accuracy}%).
                    </>
                  )}
                </p>
              </div>

              {/* Status indicator */}
              <div className="flex items-center gap-4 text-xs font-mono font-bold shrink-0">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
                  <span className="text-slate-600">{language === "EN" ? "Actual Load" : "वास्तविक लोड"}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-0.5 w-3 border-t-2 border-dashed border-blue-500 inline-block"></span>
                  <span className="text-slate-600">{activeModel.name} {language === "EN" ? "Prediction" : "भविष्यवाणी"}</span>
                </div>
              </div>
            </div>

            {/* Canvas Box for forecast comparison */}
            <div className="h-[320px] md:h-[380px] w-full relative">
              <canvas ref={forecastChartCanvasRef} id="forecasting-comparison-chart"></canvas>
            </div>

            {/* Forecasting evaluation detail box */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2" id="stat-indicators-comparison">
              {/* Card 1: Why it is used */}
              <div className="bg-slate-50/70 border border-slate-200 rounded-2xl p-5 hover:bg-slate-50 transition-all duration-200 text-left flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="p-2 rounded-xl bg-blue-50 border border-blue-150 text-blue-600">
                      <HelpCircle className="h-4 w-4" />
                    </div>
                    <h5 className="font-display font-black text-xs text-slate-800 uppercase tracking-wider">
                      {language === "EN" ? "Why It Is Used" : "क्यों उपयोग किया जाता है"}
                    </h5>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed font-sans font-medium">
                    {activeModel.whyUsed}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-200/50 text-[10px] text-slate-400 font-mono font-bold">
                  {language === "EN" ? `DECISION REASONING • ${activeModel.name}` : `निर्णय तर्क • ${activeModel.name}`}
                </div>
              </div>

              {/* Card 2: What it showed */}
              <div className="bg-slate-50/70 border border-slate-200 rounded-2xl p-5 hover:bg-slate-50 transition-all duration-200 text-left flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="p-2 rounded-xl bg-emerald-50 border border-emerald-150 text-emerald-600">
                      <Sparkles className="h-4 w-4" />
                    </div>
                    <h5 className="font-display font-black text-xs text-slate-800 uppercase tracking-wider">
                      {language === "EN" ? "What It Showed" : "इसने क्या दिखाया"}
                    </h5>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed font-sans font-medium">
                    {activeModel.whatItShowed}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-200/50 text-[10px] text-slate-400 font-mono font-bold">
                  {language === "EN" ? `EMPIRICAL INSIGHT • ${activeModel.name}` : `अनुभवजन्य अंतर्दृष्टि • ${activeModel.name}`}
                </div>
              </div>

              {/* Card 3: Consumption in Units */}
              <div className="bg-gradient-to-b from-blue-50/50 to-indigo-50/50 border border-blue-200/80 rounded-2xl p-5 text-left flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="p-2 rounded-xl bg-indigo-50 border border-indigo-150 text-indigo-600">
                      <Zap className="h-4 w-4" />
                    </div>
                    <h5 className="font-display font-black text-xs text-indigo-950 uppercase tracking-wider">
                      {language === "EN" ? "Consumption & Calculation" : "खपत और गणना विवरण"}
                    </h5>
                  </div>

                  <div className="space-y-3 font-sans">
                    {/* Formula explaining Units conversion */}
                    <div className="p-2 bg-white/70 border border-blue-100 rounded-xl text-[10px] text-slate-500 font-medium">
                      <span className="font-bold text-slate-700 block mb-0.5">
                        {language === "EN" ? "National Unit Standards:" : "राष्ट्रीय यूनिट मानक:"}
                      </span>
                      {language === "EN" 
                        ? "1 Electricity Unit = 1 kWh. All consumption is metered, simulated, and predicted in Units (kWh) to align with standard power tariffs." 
                        : "1 बिजली यूनिट = 1 kWh। मानक बिजली टैरिफ के साथ संरेखित करने के लिए सभी खपत को यूनिट्स (kWh) में मापा, सिम्युलेट और पूर्वानुमानित किया गया है।"}
                    </div>

                    {/* Step-by-Step Prediction Formula */}
                    <div className="p-2.5 bg-indigo-50/60 border border-indigo-100 rounded-xl space-y-2">
                      <span className="text-[9px] font-mono font-black text-indigo-800 uppercase tracking-wider block">
                        {language === "EN" ? "How Predicted Units are Calculated:" : "पूर्वानुमानित यूनिट्स की गणना विधि:"}
                      </span>
                      <div className="bg-white px-2 py-1.5 rounded-lg border border-indigo-100 font-mono text-[9px] text-slate-600 font-bold overflow-x-auto whitespace-nowrap">
                        Predicted Units = Σ [ Base * (1 + TempStress*Season - Loss% + Scenario%) * Directive% ]
                      </div>
                      <div className="space-y-1 text-[9px] text-slate-505 text-slate-500 leading-normal font-medium">
                        <p className="flex justify-between">
                          <span className="text-slate-700 font-semibold">• Base:</span>
                          <span>{language === "EN" ? `AI Model (${activeModel.name.toUpperCase()}) Baseline` : `एआई मॉडल (${activeModel.name.toUpperCase()}) बेसलाइन`}</span>
                        </p>
                        <p className="flex justify-between border-t border-indigo-50/50 pt-1">
                          <span className="text-slate-700 font-semibold">• TempStress & Season:</span>
                          <span>{language === "EN" ? `${simulatedTempStress}°C deviation with diurnal & thermal memory lag` : `${simulatedTempStress}°C विचलन और दैनिक तापीय स्मृति अंतराल`}</span>
                        </p>
                        <p className="flex justify-between border-t border-indigo-50/50 pt-1">
                          <span className="text-slate-700 font-semibold">• Loss reduction:</span>
                          <span>-{simulatedLossReduction}%</span>
                        </p>
                        <p className="flex justify-between border-t border-indigo-50/50 pt-1">
                          <span className="text-slate-700 font-semibold">• Scenario offset:</span>
                          <span>{simulatedScenario === "normal" ? "0%" : simulatedScenario === "heatwave" ? "+22% peak" : simulatedScenario === "diwali" ? "+35% peak" : "-30% drop"}</span>
                        </p>
                        <p className="flex justify-between border-t border-indigo-50/50 pt-1">
                          <span className="text-slate-700 font-semibold">• Active Directives:</span>
                          <span>
                            {[batteryProtocolActive && "Battery", demandResponseActive && "DemandResp", loadSheddingActive && "Shedding"].filter(Boolean).join(", ") || (language === "EN" ? "None" : "कोई नहीं")}
                          </span>
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <div>
                        <span className="text-[10px] text-slate-500 font-mono font-bold uppercase tracking-wider block leading-none mb-1">
                          {language === "EN" ? "Predicted" : "पूर्वानुमानित"}
                        </span>
                        <span className="text-sm font-display font-black text-indigo-900 block">
                          {forecastStats.predictedUnits} <span className="text-[10px] font-mono text-indigo-500 font-semibold">Units</span>
                        </span>
                        <span className="text-[9px] text-slate-400 font-mono">({parseFloat(forecastStats.peakLoadkW).toLocaleString("en-IN")} kW Peak)</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-500 font-mono font-bold uppercase tracking-wider block leading-none mb-1">
                          {language === "EN" ? "Actual" : "वास्तविक"}
                        </span>
                        <span className="text-sm font-display font-black text-slate-900 block">
                          {forecastStats.actualUnits} <span className="text-[10px] font-mono text-slate-500 font-semibold">Units</span>
                        </span>
                        <span className="text-[9px] text-slate-400 font-mono">({Math.round(parseFloat(forecastStats.peakLoadkW) * 0.995).toLocaleString("en-IN")} kW Peak)</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-blue-150 flex items-center justify-between text-[10px] text-slate-500 font-mono font-bold">
                  <span>{language === "EN" ? "Model Variance:" : "मॉडल विचरण:"}</span>
                  <span className={`px-1.5 py-0.5 rounded text-[9px] font-black ${parseFloat(forecastStats.variancePct) >= 0 ? "bg-rose-50 text-rose-600 border border-rose-100" : "bg-emerald-50 text-emerald-600 border border-emerald-100"}`}>
                    {forecastStats.variancePct}%
                  </span>
                </div>
              </div>
            </div>

            {/* Chennai TANGEDCO Domestic Tariff Calculator with 100 Free Units */}
            <div className="bg-gradient-to-r from-amber-500/10 via-orange-500/5 to-slate-500/5 border border-amber-500/20 rounded-2xl p-6 text-left space-y-5 shadow-xs" id="chennai-tariff-calculator">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-amber-500/10 pb-4">
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-amber-500/15 text-amber-700 shrink-0 border border-amber-500/20">
                    <Zap className="h-5 w-5 animate-pulse" />
                  </div>
                  <div>
                    <h4 className="font-display font-black text-base text-slate-800 tracking-tight flex items-center gap-2">
                      {language === "EN" ? "Chennai (TANGEDCO) Domestic Tariff Calculator" : "चेन्नई (TANGEDCO) घरेलू बिजली शुल्क कैलकुलेटर"}
                      <span className="text-[10px] bg-emerald-500 text-white px-2 py-0.5 rounded-full uppercase font-mono tracking-widest font-bold">100 UNITS FREE</span>
                    </h4>
                    <p className="text-xs text-slate-500 mt-0.5 font-medium">
                      {language === "EN" 
                        ? "Interactive simulation of the Tamil Nadu government policy. The first 100 units of domestic usage are 100% free of charge." 
                        : "तमिलनाडु सरकार की नीति का इंटरएक्टिव सिमुलेशन। घरेलू उपयोग की पहली 100 इकाइयाँ 100% निःशुल्क हैं।"}
                    </p>
                  </div>
                </div>

                {/* State Emblem badge representing official nature */}
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white border border-amber-500/20 text-slate-500 text-[10px] font-mono font-bold uppercase shadow-2xs">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-500"></span>
                  <span>Chennai Subsidy Protocol</span>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Left side: Controls */}
                <div className="lg:col-span-5 space-y-4">
                  <div>
                    <div className="flex justify-between items-center mb-1.5">
                      <label className="text-xs font-mono font-black text-slate-700 uppercase tracking-wider">
                        {language === "EN" ? "Monthly Household Consumption:" : "मासिक घरेलू बिजली खपत:"}
                      </label>
                      <span className="text-sm font-display font-black text-amber-600 bg-amber-55 bg-amber-50 border border-amber-100 px-2.5 py-0.5 rounded-lg">
                        {chennaiTariffUnits} <span className="text-xs font-mono text-slate-500 font-bold">Units (kWh)</span>
                      </span>
                    </div>

                    <input
                      type="range"
                      min="0"
                      max="1000"
                      step="5"
                      value={chennaiTariffUnits}
                      onChange={(e) => setChennaiTariffUnits(parseInt(e.target.value))}
                      className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-500 focus:outline-none"
                    />
                    <div className="flex justify-between text-[10px] text-slate-400 font-mono mt-1 font-bold">
                      <span>0 Units (Free)</span>
                      <span>500 Units</span>
                      <span>1,000 Units (Heavy Load)</span>
                    </div>
                  </div>

                  {/* Quick Preset buttons */}
                  <div className="space-y-2">
                    <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block">
                      {language === "EN" ? "Quick Household Presets:" : "त्वरित घरेलू प्रीसेट विकल्प:"}
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { label: language === "EN" ? "Subsidy Saver" : "सब्सिडी बचतकर्ता", value: 95, desc: "Under 100 (₹ 0.00)" },
                        { label: language === "EN" ? "Standard House" : "सामान्य घर", value: 180, desc: "~180 Units / Mo" },
                        { label: language === "EN" ? "AC Summer Peak" : "एसी समर लोड", value: 450, desc: "~450 Units / Mo" },
                        { label: language === "EN" ? "High Domestic" : "उच्च घरेलू उपयोग", value: 720, desc: ">700 Units / Mo" }
                      ].map((preset) => (
                        <button
                          key={preset.value}
                          type="button"
                          onClick={() => setChennaiTariffUnits(preset.value)}
                          className={`p-2 rounded-xl text-left border transition-all cursor-pointer ${
                            chennaiTariffUnits === preset.value
                              ? "bg-amber-500/10 border-amber-500 text-amber-900 shadow-3xs"
                              : "bg-white hover:bg-slate-50 border-slate-200 text-slate-700"
                          }`}
                        >
                          <span className="text-[11px] font-bold block">{preset.label}</span>
                          <span className="text-[9px] font-mono text-slate-400 font-medium block">{preset.desc}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Slabs breakdown details info box */}
                  <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5 text-slate-600 text-[10px]">
                    <span className="font-bold text-slate-800 block">
                      {language === "EN" ? "TANGEDCO Billing Slab Policy (Chennai):" : "TANGEDCO बिलिंग स्लैब नीति (चेन्नई):"}
                    </span>
                    <ul className="list-disc list-inside space-y-0.5 font-medium">
                      <li>{language === "EN" ? "First 100 Units: Rs. 0 (Completely FREE)" : "पहले 100 यूनिट: रु 0 (पूर्णतः निःशुल्क)"}</li>
                      <li>{language === "EN" ? "If total <= 500 units: 101-200 @ Rs. 2.25, 201-500 @ Rs. 4.50" : "यदि कुल <= 500 यूनिट: 101-200 @ रु 2.25, 201-500 @ रु 4.50"}</li>
                      <li>{language === "EN" ? "If total > 500 units: 101-400 @ Rs. 4.50, 401-500 @ Rs. 6.00, 501+ @ Rs. 8.00" : "यदि कुल > 500 यूनिट: 101-400 @ रु 4.50, 401-500 @ रु 6.00, 501+ @ रु 8.00"}</li>
                    </ul>
                  </div>
                </div>

                {/* Right side: Invoice bill generation */}
                <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-4 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center text-xs font-mono font-bold text-slate-500 border-b border-slate-100 pb-2">
                      <span>{language === "EN" ? "BILL BREAKDOWN ITEMS" : "बिल विवरण सूची"}</span>
                      <span>{language === "EN" ? "RATE & CALCULATION" : "दर और गणना"}</span>
                    </div>

                    <div className="space-y-2">
                      {/* Total Consumed row */}
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-slate-600 font-semibold">{language === "EN" ? "Total Monitored Units" : "कुल मॉनिटर की गई यूनिट्स"}</span>
                        <span className="font-mono font-bold text-slate-800">{chennaiTariffUnits} Units</span>
                      </div>

                      {/* 100 units free discount pill */}
                      <div className="flex justify-between items-center text-xs bg-emerald-50 p-2 rounded-xl border border-emerald-100">
                        <span className="text-emerald-800 font-bold flex items-center gap-1">
                          <CheckCircle className="h-3.5 w-3.5 text-emerald-600" />
                          {language === "EN" ? "Chennai Free Subsidy Allowance" : "चेन्नई मुफ्त बिजली सब्सिडी छूट"}
                        </span>
                        <span className="font-mono font-black text-emerald-700">- {tariffDetails.freeUnits} Units (₹ 0.00)</span>
                      </div>

                      {/* Itemized slabs list */}
                      {tariffDetails.breakdown.filter(b => b.units > 0 && b.rate > 0).map((b, idx) => (
                        <div key={idx} className="flex justify-between items-center text-xs pl-2 border-l border-slate-200">
                          <span className="text-slate-500 font-medium">
                            {language === "EN" ? b.slab : b.slabHi} ({b.units} Units)
                          </span>
                          <span className="font-mono text-slate-700 font-semibold">
                            {b.units} × ₹ {b.rate.toFixed(2)} = <span className="font-bold text-slate-900">₹ {b.cost.toFixed(2)}</span>
                          </span>
                        </div>
                      ))}

                      {/* Chargeable units summary */}
                      <div className="flex justify-between items-center text-[11px] font-mono text-slate-500 pt-1.5 border-t border-dashed border-slate-100">
                        <span>{language === "EN" ? "Net Chargeable Units" : "नेट बिल योग्य यूनिट्स"}</span>
                        <span className="font-bold">{tariffDetails.chargeableUnits} Units / 1,000</span>
                      </div>
                    </div>
                  </div>

                  {/* Summary Footer */}
                  <div className="pt-4 border-t border-slate-150 mt-4 space-y-3">
                    <div className="flex justify-between items-end">
                      <div>
                        <span className="text-[10px] text-slate-400 font-mono font-bold uppercase block tracking-wider leading-none mb-1">
                          {language === "EN" ? "Estimated Chennai Power Bill" : "अनुमानित चेन्नई बिजली बिल"}
                        </span>
                        <span className="text-2xl font-display font-black text-slate-900">
                          ₹ {tariffDetails.totalCost.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                        </span>
                      </div>

                      {/* Saving Badge */}
                      <div className="bg-amber-500/10 border border-amber-500/20 px-3 py-1.5 rounded-xl text-right">
                        <span className="text-[9px] text-amber-700 font-mono font-bold uppercase block leading-none mb-0.5">
                          {language === "EN" ? "SAVINGS WITH POLICY" : "सब्सिडी नीति से कुल बचत"}
                        </span>
                        <span className="text-xs font-display font-black text-amber-600">
                          ₹ {tariffDetails.savedAmount.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                        </span>
                      </div>
                    </div>

                    {/* Explanatory sentence on saving */}
                    <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-150 text-[10px] text-slate-500 font-medium flex items-center gap-2">
                      <Sparkles className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                      <span>
                        {language === "EN" 
                          ? `Chennai Residents pay ₹ ${tariffDetails.totalCost} instead of ₹ ${tariffDetails.costWithoutSubsidy} due to the 100 free units scheme!` 
                          : `100 मुफ्त यूनिट योजना के कारण चेन्नई के निवासी ₹ ${tariffDetails.costWithoutSubsidy} के बजाय केवल ₹ ${tariffDetails.totalCost} का भुगतान करते हैं!`}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        )}

        {/* --- MODULE 3: GRID OPTIMIZATION --- */}
        {activeScreen === "dispatch-deck" && (
          <section id="module-grid-insights" className="space-y-6 scroll-mt-20">
          <div className="border-b border-slate-200 pb-5">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-mono border border-blue-150 font-bold uppercase">MODULE 03</span>
              <h3 className="font-display font-extrabold text-xl text-slate-900">Grid Optimization & Control Insights</h3>
            </div>
            <p className="text-xs text-slate-500 mt-1 font-medium">
              Analyze statistical grid KPIs, weekday vs. weekend demand profile divergences, and trigger immediate mitigation protocols.
            </p>
          </div>

          {/* Core static grid KPIs */}
          <KPICards kpis={dynamicKpis} />

          {/* Split layout: Hours demand group bar & Recommendations panels */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="module-3-twin-deck">
            
            {/* Left: Weekday vs Weekend load curves details */}
            <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 flex flex-col justify-between shadow-xs">
              <div>
                <div className="flex justify-between items-start mb-4 border-b border-slate-100 pb-3">
                  <div>
                    <h4 className="font-display font-bold text-sm text-slate-800">
                      Demand Distribution Profile: Weekdays vs Weekends
                    </h4>
                    <p className="text-xs text-slate-500 mt-1 font-medium font-sans">
                      Hourly aggregated loads (kWh/node) representing consumers' habit variables. Note the high-demand commute spikes relative to solar-generation midday valleys.
                    </p>
                  </div>
                  <span className="text-[10px] bg-blue-50 border border-blue-200 text-blue-700 font-mono px-2.5 py-0.5 rounded-full font-bold">
                    AGGREGATED LOAD
                  </span>
                </div>

                {/* Canvas for demand grouped bar chart */}
                <div className="h-[280px] w-full relative">
                  <canvas ref={demandBarCanvasRef} id="demand-weekday-weekend-chart"></canvas>
                </div>
              </div>

              {/* Technical analysis footnote */}
              <div className="mt-4 pt-3 border-t border-slate-150 grid grid-cols-2 gap-4 text-[10px] text-slate-500 font-mono font-semibold">
                <div>
                  <span className="font-bold text-blue-600 block mb-0.5 uppercase tracking-wide">Weekdays Profile (Mon-Fri)</span>
                  <span className="font-sans text-slate-505 font-medium block leading-relaxed">Double-hump peak sequences corresponding with extreme rapid load ramps (07:00-09:00, 18:00-22:00 UTC). Highest risk dispatch interval.</span>
                </div>
                <div>
                  <span className="font-bold text-emerald-600 block mb-0.5 uppercase tracking-wide">Weekends Profile (Sat-Sun)</span>
                  <span className="font-sans text-slate-505 font-medium block leading-relaxed">Midday swell curves representing solar generation surplus and aggregate supply drift. Lower voltage line fluctuations.</span>
                </div>
              </div>
            </div>

            {/* Right: Actions and recommendations panel */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <RecommendationsPanel 
                recommendations={recommendations} 
                language={language}
                activeProtocols={{
                  battery: batteryProtocolActive,
                  demandResponse: demandResponseActive,
                  loadShedding: loadSheddingActive
                }}
                onTriggerProtocol={(id, active) => {
                  if (id === "battery-dispatch" || id === "battery-shave") {
                    setBatteryProtocolActive(active);
                    setActiveStepLog(`Protocol: Battery Storage deploy is now ${active ? "ACTIVE (-8% peak shaving)" : "INACTIVE"}`);
                  } else if (id === "demand-shave") {
                    setDemandResponseActive(active);
                    setActiveStepLog(`Protocol: Demand Shaving load control is now ${active ? "ACTIVE (-6% peak load shaving)" : "INACTIVE"}`);
                  } else if (id === "load-shedding") {
                    setLoadSheddingActive(active);
                    setActiveStepLog(`Protocol: Emergency regional load shedding is now ${active ? "ACTIVE (-10% demand reduction)" : "INACTIVE"}`);
                  }
                }}
                onAddCustomDirective={(text, priority, category) => {
                  const newRec = {
                    id: `custom-directive-${Date.now()}`,
                    title: language === "EN" ? `Operator Command: ${text}` : `ऑपरेटर निर्देश: ${text}`,
                    detail: language === "EN" ? `Manual grid override directed to the power systems. Trigger to dispatch.` : `पावर ग्रिड को जारी मैनुअल कमांड। निष्पादित करने के लिए ट्रिगर करें।`,
                    priority: priority,
                    category: category,
                    impact: language === "EN" ? "Manual Shaving" : "मैनुअल शेविंग",
                    impactType: priority === "High" ? "warning" : priority === "Medium" ? "info" : "success",
                    actionableStep: language === "EN" ? `Broadcasting to all nodes matching ${category}.` : `${category} से जुड़े सभी नोड्स को प्रसारित किया जा रहा है।`
                  };
                  setRecommendations((prev) => [newRec, ...prev]);
                  setActiveStepLog(`Operator command published: "${text}" with ${priority} Priority.`);
                }}
              />
            </div>

          </div>
        </section>
        )}

        {/* --- SCREEN 5: NATIONAL SMART GRID MISSION & POLICY COMMANDS --- */}
        {activeScreen === "national-mission" && (
          <div className="space-y-8 animate-fade-in-up text-left">
            {/* Top Banner Cover */}
            <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden border border-slate-800 shadow-xl">
              {/* Saffron/white/green flag overlay */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-radial from-emerald-500/10 to-transparent rounded-full blur-xl pointer-events-none"></div>
              
              <div className="relative z-10 max-w-3xl space-y-3">
                <span className="px-3 py-1 bg-slate-800 border border-slate-700 rounded-full text-[10px] font-mono font-bold tracking-widest text-amber-400 uppercase inline-block">
                  NATIONAL SMART GRID MISSION (NSGM)
                </span>
                <h3 className="font-display font-black text-2xl sm:text-3xl text-white tracking-tight uppercase leading-tight">
                  Ministry of Power Official Directives & Grid Code
                </h3>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-sans font-medium">
                  The National Smart Grid Mission is established to plan, monitor, and implement smart grid technologies across Indian power distribution networks. Active operators must maintain synchronized loads in alignment with the IEGC (Indian Electricity Grid Code) regulations.
                </p>
              </div>

              {/* Saffron, White, Green striping in bottom corner */}
              <div className="absolute bottom-0 right-0 h-1.5 w-60 flex">
                <div className="bg-[#FF9933] w-1/3"></div>
                <div className="bg-white w-1/3"></div>
                <div className="bg-[#128807] w-1/3"></div>
              </div>
            </div>

            {/* Grid layout of guidelines */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Left Column: Mission Objectives & Targets (Bento style) */}
              <div className="lg:col-span-7 space-y-6">
                
                {/* 1. Core National Targets Card */}
                <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4 shadow-xs">
                  <h4 className="font-display font-bold text-base text-slate-900 border-b border-slate-100 pb-2 flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-emerald-600" />
                    <span>Key Targets & Goals (2025 - 2030)</span>
                  </h4>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 bg-slate-50 border border-slate-150 rounded-xl space-y-1">
                      <span className="text-[10px] font-mono font-bold text-slate-500 uppercase block">100% Smart Metering</span>
                      <span className="text-xl font-black text-slate-800 font-display">250 Million Nodes</span>
                      <p className="text-[10px] text-slate-500 leading-normal font-sans">
                        Mandated deployment of advanced smart metering infrastructures (AMI) across all residential clusters.
                      </p>
                    </div>

                    <div className="p-4 bg-slate-50 border border-slate-150 rounded-xl space-y-1">
                      <span className="text-[10px] font-mono font-bold text-slate-500 uppercase block">Clean Integration Cap</span>
                      <span className="text-xl font-black text-blue-600 font-display">500 GW Renewables</span>
                      <p className="text-[10px] text-slate-500 leading-normal font-sans">
                        Ensuring active grid flexibility to integrate dynamic solar arrays and offshore wind feeds smoothly.
                      </p>
                    </div>

                    <div className="p-4 bg-slate-50 border border-slate-150 rounded-xl space-y-1">
                      <span className="text-[10px] font-mono font-bold text-slate-500 uppercase block">Line Loss Target</span>
                      <span className="text-xl font-black text-emerald-600 font-display">&lt; 12% AT&C Loss</span>
                      <p className="text-[10px] text-slate-500 leading-normal font-sans">
                        Reducing aggregate technical and commercial losses through live telemetry monitoring and instant shunt control.
                      </p>
                    </div>

                    <div className="p-4 bg-slate-50 border border-slate-150 rounded-xl space-y-1">
                      <span className="text-[10px] font-mono font-bold text-slate-500 uppercase block">Peak Demand Balancing</span>
                      <span className="text-xl font-black text-indigo-600 font-display">15% Shaving Target</span>
                      <p className="text-[10px] text-slate-500 leading-normal font-sans">
                        Utilizing consumer demand-response schemes to shave high-stress evening peak hours safely.
                      </p>
                    </div>
                  </div>
                </div>

                {/* 2. Standard Indian Grid Code 2026 Codebook */}
                <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4 shadow-xs">
                  <h4 className="font-display font-bold text-base text-slate-900 border-b border-slate-100 pb-2 flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-blue-600" />
                    <span>Indian Electricity Grid Code (IEGC) Regulations</span>
                  </h4>

                  <div className="space-y-3.5">
                    <div className="flex items-start gap-3 p-3 bg-blue-50/50 border border-blue-100 rounded-xl">
                      <div className="h-6 w-6 rounded bg-blue-100 text-blue-700 flex items-center justify-center shrink-0 font-mono text-xs font-bold mt-0.5">01</div>
                      <div className="space-y-0.5">
                        <span className="text-xs font-bold text-slate-800 block">Operating Frequency Tolerance Bounds</span>
                        <p className="text-[11px] text-slate-600 leading-normal">
                          Operators must preserve grid frequency strictly within the <strong>49.90 Hz – 50.05 Hz</strong> band. Any drop below 49.50 Hz requires immediate automatic regional load-shedding to prevent national grid collapse.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 p-3 bg-blue-50/50 border border-blue-100 rounded-xl">
                      <div className="h-6 w-6 rounded bg-blue-100 text-blue-700 flex items-center justify-center shrink-0 font-mono text-xs font-bold mt-0.5">02</div>
                      <div className="space-y-0.5">
                        <span className="text-xs font-bold text-slate-800 block">Dynamic Resource Shunt Scheduling</span>
                        <p className="text-[11px] text-slate-600 leading-normal">
                          Regional load dispatch centres (RLDCs) are empowered to enforce local consumer batteries, hydro-power storage pumping, and distributed thermal caps dynamically based on AI prediction error signals.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 p-3 bg-blue-50/50 border border-blue-100 rounded-xl">
                      <div className="h-6 w-6 rounded bg-blue-100 text-blue-700 flex items-center justify-center shrink-0 font-mono text-xs font-bold mt-0.5">03</div>
                      <div className="space-y-0.5">
                        <span className="text-xs font-bold text-slate-800 block">Smart Meter Data Confidentiality</span>
                        <p className="text-[11px] text-slate-600 leading-normal">
                          Household load profiles and power consumption values must be processed using secure sandbox structures. Individual user keys must not be shared or leaked, only aggregate district trends are stored.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

              </div>

              {/* Right Column: Operator Policy Declaration Checklist */}
              <div className="lg:col-span-5 space-y-6">
                
                {/* Operator Safety Verification Drills */}
                <div className="bg-gradient-to-b from-slate-50 to-white rounded-2xl border border-slate-200 p-6 space-y-4 shadow-xs">
                  <div className="text-center space-y-2">
                    <div className="h-12 w-12 rounded-full bg-blue-50 border border-blue-200 text-blue-600 flex items-center justify-center mx-auto shadow-xs">
                      <BookOpen className="h-6 w-6" />
                    </div>
                    <h4 className="font-display font-black text-sm text-slate-800 uppercase tracking-wider">
                      Operator Policy Verification
                    </h4>
                    <p className="text-[11px] text-slate-500 max-w-xs mx-auto">
                      All government-contracted control-room operators must complete the safety and compliance checks below during their shifts.
                    </p>
                  </div>

                  {/* Interactive Checklist checkboxes */}
                  <div className="space-y-3 pt-2">
                    {[
                      { id: "policy-chk-1", text: "Verified active connection to National Load Despatch Centre (NLDC)" },
                      { id: "policy-chk-2", text: "Audited current temperature stresses using the AI Forecasting model" },
                      { id: "policy-chk-3", text: "Checked active battery and demand-response load shaving protocols" },
                      { id: "policy-chk-4", text: "Logged and signed current dispatch desk session with authorized operator ID" },
                    ].map((item) => (
                      <label 
                        key={item.id} 
                        className="flex items-start gap-3 p-3 bg-white border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50/50 select-none transition-colors"
                      >
                        <input 
                          type="checkbox" 
                          id={item.id}
                          className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                        />
                        <span className="text-xs text-slate-600 font-sans font-medium leading-tight">
                          {item.text}
                        </span>
                      </label>
                    ))}
                  </div>

                  {/* Official Government Disclaimer Logo */}
                  <div className="p-4 bg-amber-50/40 border border-amber-200 rounded-xl space-y-1.5">
                    <span className="text-[9px] font-mono font-bold text-amber-800 uppercase tracking-widest block">OFFICIAL DISPATCH WARNING</span>
                    <p className="text-[10px] text-amber-700 leading-normal font-sans font-medium">
                      Operating in simulated sandbox mode. All dispatch directives issued here are broadcasted to state-grid routers for analytical verification only. No physical loads will shed without manual secondary authorization at substations.
                    </p>
                  </div>
                </div>

                {/* Grid stats overview card */}
                <div className="bg-slate-900 text-slate-300 rounded-2xl p-5 border border-slate-800 space-y-4">
                  <span className="text-[9px] font-mono font-bold text-blue-400 uppercase tracking-widest block">PORTAL COMPLIANCE METADATA</span>
                  
                  <div className="space-y-2.5 font-mono text-[11px]">
                    <div className="flex justify-between border-b border-slate-800 pb-1.5">
                      <span>Clearance Level:</span>
                      <span className="text-white font-bold">{securityTier}</span>
                    </div>
                    <div className="flex justify-between border-b border-slate-800 pb-1.5">
                      <span>Node Location:</span>
                      <span className="text-white font-bold">New Delhi, IN</span>
                    </div>
                    <div className="flex justify-between border-b border-slate-800 pb-1.5">
                      <span>Encryption Type:</span>
                      <span className="text-emerald-400 font-bold">SHA-256 AES SECURE</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Grid Integrity:</span>
                      <span className="text-emerald-400 font-bold">100% NOMINAL RESPONSE</span>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          </div>
        )}

      </main>

      {/* --- FOOTER STATUS BAR --- */}
      <footer className="bg-white border-t border-slate-200 px-4 lg:px-8 py-6 mt-16 text-xs text-slate-500 font-mono font-semibold relative z-10 font-mono">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-slate-600 uppercase font-bold tracking-wide text-xs">GRID-NODE FORECAST CONTROL: INTEGRATED</span>
          </div>

          <p className="text-center md:text-right text-slate-500 font-medium">
            Smart Grid Architecture Portal © 2026. Certified Government Portal Standard.
          </p>
        </div>
      </footer>

      {/* Floating Urja Mitra Quick Assistant Trigger */}
      {showFloaterGuide && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-white/95 backdrop-blur-md p-3.5 rounded-2xl border border-blue-250 shadow-xl max-w-[320px] sm:max-w-xs animate-fade-in-up text-left relative">
          {/* Avatar with click handler to scroll up */}
          <button 
            onClick={() => {
              document.getElementById("urja-mitra-guide-center")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="relative shrink-0 cursor-pointer focus:outline-none"
            title="Open Interactive Guide"
          >
            <div className="absolute inset-0 bg-blue-500/10 rounded-full blur-sm animate-ping"></div>
            <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold relative shadow-md">
              <Zap className="h-5 w-5 text-amber-300" />
            </div>
          </button>

          <div className="flex-grow pr-4">
            <h5 className="font-bold text-xs text-slate-800 flex items-center gap-1.5 leading-none">
              <span>{language === "EN" ? "Urja Mitra Guide" : "ऊर्जा मित्र गाइड"}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            </h5>
            <p className="text-[10px] text-slate-505 text-slate-500 font-medium mt-1 leading-normal font-sans">
              {language === "EN" 
                ? "Confused about settings? Let me guide you!" 
                : "सेटिंग्स को लेकर उलझन में हैं? मैं सहायता करता हूँ!"}
            </p>
            <button 
              onClick={() => {
                document.getElementById("urja-mitra-guide-center")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="text-[10px] font-bold text-blue-600 hover:underline mt-1 block cursor-pointer"
            >
              {language === "EN" ? "Open Interactive Tour →" : "इंटरएक्टिव टूर खोलें →"}
            </button>
          </div>

          {/* Close button */}
          <button 
            onClick={() => setShowFloaterGuide(false)}
            className="text-slate-400 hover:text-slate-600 absolute top-2 right-2 p-1 rounded-full hover:bg-slate-100 transition-colors cursor-pointer"
            title="Dismiss Guide"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
