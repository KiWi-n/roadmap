import React from "react";
import { roadmapData } from "../data";
import { RoadmapSide } from "../types";
import { cn } from "../lib/utils";

interface LegendProps {
  activeFilter: RoadmapSide | "All";
  onFilterChange: (filter: RoadmapSide | "All") => void;
}

export function Legend({ activeFilter, onFilterChange }: LegendProps) {
  const filters: { value: RoadmapSide | "All"; label: string; bg: string; text: string; border: string }[] = [
    { value: "All", label: "Все", bg: "bg-gray-100", text: "text-gray-700", border: "border-gray-200" },
    { value: "К", label: "компания", bg: "bg-[#f8cecc]", text: "text-[#8a3835]", border: "border-[#b85450]" },
    { value: "В", label: "вуз", bg: "bg-[#dae8fc]", text: "text-[#4b6a96]", border: "border-[#6c8ebf]" },
    { value: "ВК", label: "совместно", bg: "bg-[#F7EFFF]", text: "text-[#673d83]", border: "border-[#8E55B5]" },
  ];

  return (
    <div className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b shadow-sm mb-8 no-print">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2 md:gap-4 text-sm font-medium">
          <span className="text-gray-500 uppercase tracking-wider text-xs font-bold">Легенда и фильтрация:</span>
          <div className="flex flex-wrap gap-2 isolate">
            {filters.map((f) => (
              <button
                key={f.value}
                onClick={() => onFilterChange(f.value)}
                className={cn(
                  "px-4 py-1.5 rounded-full border text-xs font-semibold uppercase tracking-wider transition-all duration-200 cursor-pointer shadow-sm",
                  f.bg, f.text, f.border,
                  activeFilter === f.value ? "ring-2 ring-offset-2 ring-indigo-500 scale-105 opacity-100" : "opacity-80 hover:opacity-100"
                )}
                aria-pressed={activeFilter === f.value}
                aria-label={`Фильтр площадки: ${f.label}`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-4 text-xs font-semibold text-gray-500 bg-gray-50 px-4 py-2 rounded-full border">
          <div className="flex items-center gap-1.5"><span className="text-sm">📥</span> Входные данные</div>
          <div className="w-px h-4 bg-gray-300"></div>
          <div className="flex items-center gap-1.5"><span className="text-sm">📤</span> Выходные данные</div>
        </div>
      </div>
    </div>
  );
}

