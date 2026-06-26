import React from "react";
import { DashboardKPI } from "../types";
import { Zap, TrendingUp, DollarSign, Activity } from "lucide-react";

interface KPICardsProps {
  kpis: DashboardKPI[];
}

export const KPICards: React.FC<KPICardsProps> = ({ kpis }) => {
  // Map index or ID to beautiful blue/emerald themed icons
  const getIcon = (id: string) => {
    switch (id) {
      case "peak-reduction":
        return <Zap className="h-5 w-5 text-blue-600 group-hover:scale-110 transition-transform duration-300" />;
      case "wastage-saved":
        return <TrendingUp className="h-5 w-5 text-emerald-600 group-hover:scale-110 transition-transform duration-300" />;
      case "cost-savings":
        return <DollarSign className="h-5 w-5 text-emerald-600 group-hover:scale-110 transition-transform duration-300" />;
      case "stability-score":
        return <Activity className="h-5 w-5 text-sky-600 group-hover:scale-110 transition-transform duration-300" />;
      default:
        return <Zap className="h-5 w-5 text-blue-600" />;
    }
  };

  const getBorderColor = (id: string) => {
    if (id === "peak-reduction") return "border-slate-200 focus-within:border-blue-500 hover:border-blue-400";
    if (id === "wastage-saved") return "border-slate-200 focus-within:border-emerald-500 hover:border-emerald-400";
    if (id === "cost-savings") return "border-slate-200 focus-within:border-emerald-500 hover:border-emerald-400";
    return "border-slate-200 focus-within:border-sky-500 hover:border-sky-450";
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5" id="grid-kpis-container">
      {kpis.map((kpi) => {
        const icon = getIcon(kpi.id);
        const borderColor = getBorderColor(kpi.id);
        
        return (
          <div
            key={kpi.id}
            id={`kpi-card-${kpi.id}`}
            className={`group bg-white rounded-2xl p-5 border ${borderColor} hover:shadow-md transition-all duration-300 flex flex-col justify-between shadow-xs`}
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-slate-500 font-bold text-[11px] tracking-wider uppercase mb-1">{kpi.title}</p>
                <div className="flex items-baseline mt-2">
                  <span className="font-display font-bold text-3xl text-slate-900 tracking-tight">
                    {kpi.value}
                  </span>
                  {kpi.unit && (
                    <span className="text-blue-600 font-sans font-semibold text-lg ml-1">
                      {kpi.unit}
                    </span>
                  )}
                </div>
              </div>
              <div className="p-2.5 rounded-xl bg-blue-50/50 border border-blue-100">
                {icon}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-mono mt-1 font-semibold">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                {kpi.changeValue}
              </div>
              <p className="text-slate-600 text-xs mt-2 leading-relaxed">
                {kpi.description}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};
