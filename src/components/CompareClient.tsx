"use client";

import { useState } from "react";
import { T, Num } from "gt-next";
import { DownloadEntry, getPackageSlug, categorizePackage, categoryColors } from "@/lib/data";
import { ComparisonChart } from "./Charts";

export function CompareClient({ data }: { data: DownloadEntry[] }) {
  const [selected, setSelected] = useState<string[]>(
    data.slice(0, 5).map(d => d.package)
  );

  const toggle = (pkg: string) => {
    setSelected(prev =>
      prev.includes(pkg) ? prev.filter(p => p !== pkg) : [...prev, pkg]
    );
  };

  return (
    <div className="space-y-6">
      <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
        <T>
          <h2 className="text-lg font-semibold text-white mb-1">Side-by-Side Comparison</h2>
          <p className="text-sm text-gray-400 mb-4">Weekly downloads (7-day rolling) for selected packages</p>
        </T>
        {selected.length > 0 ? (
          <ComparisonChart packages={selected} data={data} />
        ) : (
          <T>
            <p className="text-gray-500 text-center py-12">Select packages below to compare</p>
          </T>
        )}
      </div>

      <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
        <T>
          <h2 className="text-lg font-semibold text-white mb-4">Select Packages</h2>
        </T>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
          {data.map(d => {
            const isSelected = selected.includes(d.package);
            const cat = categorizePackage(d.package);
            return (
              <button
                key={d.package}
                onClick={() => toggle(d.package)}
                className={`flex items-center justify-between p-3 rounded-lg text-left transition-all ${
                  isSelected
                    ? "bg-indigo-500/10 border border-indigo-500/50 text-white"
                    : "bg-gray-800/50 border border-transparent text-gray-400 hover:text-white hover:bg-gray-800"
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <div
                    className="w-3 h-3 rounded-full flex-shrink-0"
                    style={{ backgroundColor: isSelected ? categoryColors[cat] : "#4b5563" }}
                  />
                  <span className="text-sm truncate">{d.package}</span>
                </div>
                <span className="text-xs font-mono text-gray-500 ml-2 whitespace-nowrap">
                  <Num>{d.weekly_downloads}</Num>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
