import { T } from "gt-next";
import { getLatestData } from "@/lib/data";
import { CompareClient } from "@/components/CompareClient";

export default async function ComparePage() {
  const latestData = getLatestData();

  return (
    <div className="space-y-8">
      <T>
        <div>
          <h1 className="text-2xl font-bold text-white">Compare Packages</h1>
          <p className="text-gray-400 mt-1">Select packages to compare their weekly download counts side by side.</p>
        </div>
      </T>

      <CompareClient data={latestData} />

      <T>
        <p className="text-center text-xs text-gray-600 py-4">
          This is an example application built with General Translation to demonstrate internationalization. It is not a real service.
        </p>
      </T>
    </div>
  );
}
