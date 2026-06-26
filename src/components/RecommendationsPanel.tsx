import React, { useState } from "react";
import { RecommendationItem } from "../types";
import { CheckCircle2, AlertTriangle, Lightbulb, PlayCircle, Loader2, Send, ShieldAlert, Zap, BatteryCharging, HeartHandshake } from "lucide-react";

interface RecommendationsPanelProps {
  recommendations: RecommendationItem[];
  onTriggerProtocol?: (id: string, active: boolean) => void;
  activeProtocols?: {
    battery: boolean;
    demandResponse: boolean;
    loadShedding: boolean;
  };
  language?: "EN" | "HI";
  onAddCustomDirective?: (text: string, priority: "High" | "Medium" | "Low", category: string) => void;
}

export const RecommendationsPanel: React.FC<RecommendationsPanelProps> = ({
  recommendations,
  onTriggerProtocol,
  activeProtocols,
  language = "EN",
  onAddCustomDirective,
}) => {
  const [triggeredId, setTriggeredId] = useState<string | null>(null);
  const [completedIds, setCompletedIds] = useState<Set<string>>(new Set());

  // Form states for custom operator directive
  const [directiveText, setDirectiveText] = useState("");
  const [directivePriority, setDirectivePriority] = useState<"High" | "Medium" | "Low">("Medium");
  const [directiveCategory, setDirectiveCategory] = useState("Local Grid Control");

  const handleActionTrigger = (id: string) => {
    setTriggeredId(id);
    setTimeout(() => {
      setCompletedIds((prev) => {
        const next = new Set(prev);
        next.add(id);
        return next;
      });
      setTriggeredId(null);
      
      // Notify parent to activate the protocol to update live charts and KPIs
      if (onTriggerProtocol) {
        onTriggerProtocol(id, true);
      }
    }, 1200);
  };

  const handleResetProtocol = (id: string) => {
    setCompletedIds((prev) => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
    if (onTriggerProtocol) {
      onTriggerProtocol(id, false);
    }
  };

  const handleSubmitDirective = (e: React.FormEvent) => {
    e.preventDefault();
    if (!directiveText.trim()) return;
    if (onAddCustomDirective) {
      onAddCustomDirective(directiveText, directivePriority, directiveCategory);
      setDirectiveText("");
    }
  };

  const getPriorityStyle = (priority: "High" | "Medium" | "Low") => {
    switch (priority) {
      case "High":
        return "bg-rose-50 text-rose-700 border-rose-200";
      case "Medium":
        return "bg-amber-50 text-amber-800 border-amber-200";
      case "Low":
        return "bg-blue-50 text-blue-700 border-blue-200";
      default:
        return "bg-slate-100 text-slate-700 border-slate-200";
    }
  };

  const getImpactBadge = (type: "success" | "info" | "warning") => {
    switch (type) {
      case "success":
        return "bg-emerald-50 text-emerald-800 border-emerald-200";
      case "info":
        return "bg-blue-50 text-blue-800 border-blue-200";
      case "warning":
        return "bg-amber-50 text-amber-850 border-amber-200";
      default:
        return "bg-slate-100 text-slate-700 border-slate-250";
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 md:p-6 flex flex-col h-full shadow-xs gap-6" id="recommendations-box">
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
        <div className="p-2 bg-blue-50 border border-blue-100 rounded-xl">
          <Lightbulb className="h-5 w-5 text-blue-600 animate-pulse" />
        </div>
        <div className="text-left">
          <h3 className="font-display font-black text-base text-slate-800 leading-none">
            {language === "EN" ? "Interactive Dispatch & Control Panel" : "इंटरएक्टिव डिस्पैच और नियंत्रण कक्ष"}
          </h3>
          <p className="text-[11px] text-slate-500 mt-1 font-medium leading-normal">
            {language === "EN" 
              ? "Trigger mitigation protocols or publish custom directives to shave demand curve peaks." 
              : "मांग वक्र चोटियों को कम करने के लिए शमन प्रोटोकॉल चालू करें या कस्टम निर्देश जारी करें।"}
          </p>
        </div>
      </div>

      {/* Grid Stabilization Protocol Toggles */}
      <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3 text-left">
        <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider font-mono flex items-center gap-1.5">
          <ShieldAlert className="h-4 w-4 text-blue-600" />
          {language === "EN" ? "Stabilization Protocols Status" : "स्थिरीकरण प्रोटोकॉल स्थिति"}
        </h4>
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {/* Battery switch */}
          <div className={`p-2.5 rounded-lg border transition-all flex flex-col justify-between ${
            activeProtocols?.battery 
              ? "bg-amber-50/70 border-amber-300 text-amber-900" 
              : "bg-white border-slate-200 text-slate-600"
          }`}>
            <div className="flex items-center gap-1.5 justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider font-mono">Battery Storage</span>
              <BatteryCharging className={`h-4 w-4 ${activeProtocols?.battery ? "text-amber-500" : "text-slate-400"}`} />
            </div>
            <div className="mt-2 flex items-center justify-between">
              <span className="text-[10px] font-mono">{activeProtocols?.battery ? "⚡ Active (-8%)" : "🔌 Inactive"}</span>
              <button
                onClick={() => onTriggerProtocol && onTriggerProtocol("battery-dispatch", !activeProtocols?.battery)}
                className={`text-[10px] px-2 py-1 rounded font-bold cursor-pointer transition-colors ${
                  activeProtocols?.battery ? "bg-amber-200 text-amber-900" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {activeProtocols?.battery ? "Turn Off" : "Deploy"}
              </button>
            </div>
          </div>

          {/* Demand Response switch */}
          <div className={`p-2.5 rounded-lg border transition-all flex flex-col justify-between ${
            activeProtocols?.demandResponse 
              ? "bg-blue-50/70 border-blue-300 text-blue-900" 
              : "bg-white border-slate-200 text-slate-600"
          }`}>
            <div className="flex items-center gap-1.5 justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider font-mono">Demand Shaving</span>
              <Zap className={`h-4 w-4 ${activeProtocols?.demandResponse ? "text-blue-500" : "text-slate-400"}`} />
            </div>
            <div className="mt-2 flex items-center justify-between">
              <span className="text-[10px] font-mono">{activeProtocols?.demandResponse ? "⚡ Active (-6%)" : "🔌 Inactive"}</span>
              <button
                onClick={() => onTriggerProtocol && onTriggerProtocol("demand-shave", !activeProtocols?.demandResponse)}
                className={`text-[10px] px-2 py-1 rounded font-bold cursor-pointer transition-colors ${
                  activeProtocols?.demandResponse ? "bg-blue-200 text-blue-900" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {activeProtocols?.demandResponse ? "Turn Off" : "Deploy"}
              </button>
            </div>
          </div>

          {/* Load Shedding switch */}
          <div className={`p-2.5 rounded-lg border transition-all flex flex-col justify-between ${
            activeProtocols?.loadShedding 
              ? "bg-rose-50/70 border-rose-300 text-rose-900" 
              : "bg-white border-slate-200 text-slate-600"
          }`}>
            <div className="flex items-center gap-1.5 justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider font-mono">Load Shedding</span>
              <HeartHandshake className={`h-4 w-4 ${activeProtocols?.loadShedding ? "text-rose-500" : "text-slate-400"}`} />
            </div>
            <div className="mt-2 flex items-center justify-between">
              <span className="text-[10px] font-mono">{activeProtocols?.loadShedding ? "⚡ Active (-10%)" : "🔌 Inactive"}</span>
              <button
                onClick={() => onTriggerProtocol && onTriggerProtocol("load-shedding", !activeProtocols?.loadShedding)}
                className={`text-[10px] px-2 py-1 rounded font-bold cursor-pointer transition-colors ${
                  activeProtocols?.loadShedding ? "bg-rose-200 text-rose-900" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {activeProtocols?.loadShedding ? "Turn Off" : "Deploy"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Recommendations Cards List */}
      <div className="space-y-4 max-h-[380px] overflow-y-auto pr-1" id="recommendations-list">
        {recommendations.map((rec) => {
          const isTriggering = triggeredId === rec.id;
          const isCompleted = completedIds.has(rec.id);
          const priorityStyle = getPriorityStyle(rec.priority);
          const impactStyle = getImpactBadge(rec.impactType);

          return (
            <div
              key={rec.id}
              id={`recommendation-item-${rec.id}`}
              className="group bg-slate-50/40 hover:bg-slate-50/80 rounded-2xl p-4 border border-slate-200 transition-all duration-250 shadow-xs"
            >
              {/* Top Banner tags */}
              <div className="flex flex-wrap items-center justify-between gap-2.5 mb-2.5">
                <div className="flex items-center gap-2">
                  <span className={`text-[9px] font-mono px-2 py-0.5 rounded border ${priorityStyle} font-bold uppercase`}>
                    {language === "EN" ? `${rec.priority} PRIORITY` : `${rec.priority === "High" ? "उच्च" : rec.priority === "Medium" ? "मध्यम" : "कम"} प्राथमिकता`}
                  </span>
                  <span className="text-[9px] uppercase font-mono text-slate-500 tracking-wider font-bold">
                    {rec.category}
                  </span>
                </div>
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${impactStyle} font-bold`}>
                  {rec.impact}
                </span>
              </div>

              {/* Title & Detail */}
              <h4 className="text-xs sm:text-sm font-bold text-slate-850 font-sans group-hover:text-blue-700 transition-colors duration-150 text-left">
                {rec.title}
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed mt-1.5 mb-4 font-sans text-left">
                {rec.detail}
              </p>

              {/* Actionable Prompt */}
              <div className="bg-white border border-slate-150 rounded-xl p-3 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div className="flex items-start gap-2 max-w-[80%] text-left">
                  <AlertTriangle className="h-3.5 w-3.5 text-amber-500 shrink-0 mt-0.5" />
                  <p className="text-[10px] text-slate-600 font-sans leading-relaxed">
                    <span className="font-bold text-slate-800 font-mono">Action Step:</span>{" "}
                    {rec.actionableStep}
                  </p>
                </div>

                {isCompleted ? (
                  <button
                    onClick={() => handleResetProtocol(rec.id)}
                    className="w-full sm:w-auto shrink-0 flex items-center justify-center gap-1 text-[10px] font-bold font-mono px-2.5 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100 transition-colors cursor-pointer"
                  >
                    <CheckCircle2 className="h-3 w-3" />
                    <span>Reset</span>
                  </button>
                ) : (
                  <button
                    onClick={() => handleActionTrigger(rec.id)}
                    disabled={isTriggering}
                    className={`w-full sm:w-auto shrink-0 flex items-center justify-center gap-1 text-[10px] font-bold font-mono px-2.5 py-1.5 rounded-lg transition-all duration-150 cursor-pointer ${
                      isTriggering
                        ? "bg-blue-50 text-blue-600 border border-blue-200"
                        : "bg-blue-600 hover:bg-blue-700 text-white shadow-xs active:scale-95"
                    }`}
                  >
                    {isTriggering ? (
                      <>
                        <Loader2 className="h-3 w-3 animate-spin" />
                        Deploying...
                      </>
                    ) : (
                      <>
                        <PlayCircle className="h-3 w-3" />
                        Execute
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Operator Directive Submission Form (User Action 3) */}
      <form onSubmit={handleSubmitDirective} className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-left space-y-3">
        <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider font-mono flex items-center gap-1.5 border-b border-slate-200 pb-2">
          <Send className="h-3.5 w-3.5 text-blue-600" />
          {language === "EN" ? "Publish Custom Operator Directive" : "कस्टम ऑपरेटर निर्देश प्रकाशित करें"}
        </h4>

        <div className="space-y-1">
          <label className="block text-[10px] text-slate-500 font-mono font-bold uppercase">{language === "EN" ? "Directive Instruction Text" : "निर्देश पाठ"}</label>
          <input
            type="text"
            required
            value={directiveText}
            onChange={(e) => setDirectiveText(e.target.value)}
            placeholder={language === "EN" ? "e.g., Request Poonamallee dispatchers to throttle backup storage..." : "उदा. पूनमल्ली सबस्टेशन बैकअप शुरू करने के लिए कहें..."}
            className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 outline-none focus:border-blue-500 shadow-xs"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="block text-[10px] text-slate-500 font-mono font-bold uppercase">{language === "EN" ? "Severity Priority" : "प्राथमिकता"}</label>
            <select
              value={directivePriority}
              onChange={(e) => setDirectivePriority(e.target.value as any)}
              className="w-full bg-white border border-slate-200 rounded-xl px-2.5 py-1.5 text-xs text-slate-700 font-semibold cursor-pointer outline-none focus:border-blue-500"
            >
              <option value="High">{language === "EN" ? "🔴 High" : "🔴 उच्च"}</option>
              <option value="Medium">{language === "EN" ? "🟡 Medium" : "🟡 मध्यम"}</option>
              <option value="Low">{language === "EN" ? "🔵 Low" : "🔵 कम"}</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="block text-[10px] text-slate-500 font-mono font-bold uppercase">{language === "EN" ? "Scope Category" : "कार्यक्षेत्र"}</label>
            <select
              value={directiveCategory}
              onChange={(e) => setDirectiveCategory(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-xl px-2.5 py-1.5 text-xs text-slate-700 font-semibold cursor-pointer outline-none focus:border-blue-500"
            >
              <option value="Local Grid Control">{language === "EN" ? "Local Grid Control" : "स्थानीय ग्रिड नियंत्रण"}</option>
              <option value="Emergency Relief">{language === "EN" ? "Emergency Relief" : "आपातकालीन राहत"}</option>
              <option value="Solar Balancing">{language === "EN" ? "Solar Balancing" : "सौर संतुलन"}</option>
              <option value="Substation Relay">{language === "EN" ? "Substation Relay" : "सबस्टेशन रिले"}</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold font-mono py-2.5 px-4 rounded-xl transition-all shadow-xs flex items-center justify-center gap-1.5 cursor-pointer active:scale-98"
        >
          <Send className="h-3.5 w-3.5" />
          <span>{language === "EN" ? "Publish Live Directive" : "लाइव निर्देश प्रकाशित करें"}</span>
        </button>
      </form>
    </div>
  );
};
