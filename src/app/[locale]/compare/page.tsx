import { T } from "gt-next";
import { fetchAllWeeklyDownloads } from "@/lib/data";
import { CompareClient } from "@/components/CompareClient";

export default async function ComparePage() {
  const weeklyData = await fetchAllWeeklyDownloads();

  return (
    <div className="space-y-8">
      <T>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Compare Packages</h1>
          <p className="text-gray-500 mt-1">Select packages to compare their weekly download counts side by side.</p>
        </div>
      </T>

      <CompareClient data={weeklyData} />
    </div>
  );
}
