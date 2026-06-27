import React from "react";
import { ModelMetrics } from "../types";
import { BrainCircuit, Cpu, TrendingUp, CheckCircle, Flame } from "lucide-react";

interface ModelForecastCardProps {
  models: ModelMetrics[];
  selectedModelId: string;
  onSelectModel: (id: string) => void;
}

export const ModelForecastCard: React.FC<ModelForecastCardProps> = ({
  models,
  selectedModelId,
  onSelectModel,
}) => {
  const getModelIcon = (id: string) => {
    switch (id) {
      case "lstm":
        return <BrainCircuit className="h-6 w-6 text-blue-600 group-hover:rotate-6 transition-transform duration-300" />;
      case "arima":
        return <Cpu className="h-6 w-6 text-emerald-600 group-hover:rotate-6 transition-transform duration-300" />;
      case "prophet":
        return <TrendingUp className="h-6 w-6 text-indigo-600 group-hover:rotate-6 transition-transform duration-300" />;
      default:
        return <TrendingUp className="h-6 w-6 text-blue-650" />;
    }
  };

  const getAccuracyColor = (accuracy: number) => {
    if (accuracy >= 98) return "text-emerald-700 border-emerald-200 bg-emerald-50";
    if (accuracy >= 95) return "text-blue-700 border-blue-200 bg-blue-50";
    return "text-slate-600 border-slate-200 bg-slate-50";
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" id="models-selector-grid">
      {models.map((model) => {
        const isSelected = model.id === selectedModelId;
        const modelIcon = getModelIcon(model.id);
        const accuracyColor = getAccuracyColor(model.accuracy);

        return (
          <button
            key={model.id}
            id={`model-card-${model.id}`}
            onClick={() => onSelectModel(model.id)}
            className={`group text-left rounded-2xl p-5 border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
              isSelected
                ? "bg-blue-50/50 border-blue-500 shadow-md ring-1 ring-blue-500/25"
                : "bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/50 shadow-xs"
            }`}
          >
            <div className="w-full text-left">
              {/* Header */}
              <div className="flex justify-between items-start mb-3 text-left">
                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-xl border bg-slate-50 ${isSelected ? "border-blue-300" : "border-slate-200"}`}>
                    {modelIcon}
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-slate-800 group-hover:text-blue-700 transition-colors duration-150">
                      {model.name}
                    </h4>
                    <p className="text-[9px] text-slate-400 font-mono tracking-wider font-bold">MODEL ARCHITECTURE</p>
                  </div>
                </div>
                {isSelected && (
                  <span className="flex items-center gap-1.5 text-xs text-blue-700 bg-blue-50 border border-blue-200 px-2.5 py-0.5 rounded-md font-mono font-bold">
                    <CheckCircle className="h-3.5 w-3.5 animate-pulse text-blue-600" /> Active
                  </span>
                )}
              </div>

              {/* Description */}
              <p className="text-slate-600 text-xs leading-relaxed mb-5 min-h-[72px]">
                {model.description}
              </p>
            </div>

            {/* Metrics */}
            <div className="w-full pt-4 border-t border-slate-100 grid grid-cols-2 gap-4">
              <div>
                <p className="text-slate-400 text-[10px] font-mono uppercase tracking-wider font-bold">Forecast Accuracy</p>
                <div className="flex items-baseline gap-1.5 mt-1.5">
                  <span className="text-2xl font-bold font-display text-slate-900 tracking-tight">
                    {model.accuracy}%
                  </span>
                  <span className={`text-[9px] px-1.5 py-0.1 rounded border font-mono font-bold ${accuracyColor}`}>
                    HIGH
                  </span>
                </div>
              </div>

              <div>
                <p className="text-slate-400 text-[10px] font-mono uppercase tracking-wider font-bold font-semibold">Mean Abs Error (MAE)</p>
                <div className="flex items-baseline gap-1 mt-1.5">
                  <span className="text-2xl font-bold font-display text-slate-900 tracking-tight">
                    {model.mae}
                  </span>
                  <span className="text-[10px] text-slate-500 font-mono font-semibold">
                    kWh
                  </span>
                </div>
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
};
