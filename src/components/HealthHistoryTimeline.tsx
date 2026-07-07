import React, { useState } from "react";
import { Clock, Stethoscope, Activity, FileText, AlertCircle, ChevronDown, ChevronUp } from "lucide-react";
import { TimelineRecord } from "../types";

interface Props {
  records: TimelineRecord[];
}

export const HealthHistoryTimeline = ({ records }: Props) => {
  const [expandedYears, setExpandedYears] = useState<Record<string, boolean>>({});

  const toggleYear = (year: string) => {
    setExpandedYears(prev => ({ ...prev, [year]: !prev[year] }));
  };

  const groupedRecords = records.reduce((acc, record) => {
    const year = new Date(record.date).getFullYear().toString();
    if (!acc[year]) acc[year] = [];
    acc[year].push(record);
    return acc;
  }, {} as Record<string, TimelineRecord[]>);

  const years = Object.keys(groupedRecords).sort((a, b) => parseInt(b) - parseInt(a));

  const getIcon = (type: TimelineRecord["type"]) => {
    switch (type) {
      case "Consultation": return <Stethoscope size={14} className="text-emerald-500" />;
      case "Lab Report": return <Activity size={14} className="text-blue-500" />;
      case "Prescription": return <FileText size={14} className="text-amber-500" />;
      case "Surgery": return <AlertCircle size={14} className="text-rose-500" />;
      default: return <FileText size={14} className="text-slate-500" />;
    }
  };

  return (
    <div className="space-y-6">
      {years.map(year => (
        <div key={year} className="space-y-4">
          <button 
            onClick={() => toggleYear(year)}
            className="flex justify-between items-center w-full bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700"
          >
            <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">{year} ({groupedRecords[year].length} Records)</h4>
            {expandedYears[year] ? <ChevronUp size={16} className="text-slate-400" /> : <ChevronDown size={16} className="text-slate-400" />}
          </button>
          
          {expandedYears[year] && (
            <div className="relative border-l border-slate-200 dark:border-slate-700 ml-6 space-y-6">
              {groupedRecords[year].map((record) => (
                <div key={record.id} className="relative pl-6">
                  <div className="absolute -left-[5px] top-0 w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
                  <div className="bg-slate-50 dark:bg-slate-800/40 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 text-xs">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        {getIcon(record.type)}
                        {record.title}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">{record.date}</span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-300 text-[11px] mb-2">{record.details}</p>
                    <div className="flex justify-between text-[10px] text-slate-400">
                      <span>Provider: {record.doctorName} {record.hospital && `at ${record.hospital}`}</span>
                      <span className="bg-slate-200 dark:bg-slate-700 px-2 py-0.5 rounded-full">{record.source}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};
