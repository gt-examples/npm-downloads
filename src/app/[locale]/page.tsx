import { T, Num, Var } from "gt-next";
import { fetchAllWeeklyDownloads, categorizePackage, categoryColors, categoryLabels, PackageCategory, getPackageSlug } from "@/lib/data";
import { TopPackagesBar, CategoryBreakdown } from "@/components/Charts";
import Link from "next/link";

export default async function DashboardPage() {
  const weeklyData = await fetchAllWeeklyDownloads();
  const totalDownloads = weeklyData.reduce((sum, d) => sum + d.downloads, 0);
  const packageCount = weeklyData.length;

  const catStats: Record<PackageCategory, { count: number; downloads: number }> = {
    core: { count: 0, downloads: 0 },
    framework: { count: 0, downloads: 0 },
    tooling: { count: 0, downloads: 0 },
    internal: { count: 0, downloads: 0 },
  };
  weeklyData.forEach((d) => {
    const cat = categorizePackage(d.package);
    catStats[cat].count++;
    catStats[cat].downloads += d.downloads;
  });

  return (
    <div className="space-y-10">
      {/* Hero stats */}
      <T>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-xl p-6 bg-gray-50 border border-gray-200">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Total Weekly Downloads</p>
            <p className="text-3xl font-bold text-gray-900 mt-2">
              <Num>{totalDownloads}</Num>
            </p>
          </div>
          <div className="rounded-xl p-6 bg-gray-50 border border-gray-200">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Packages Tracked</p>
            <p className="text-3xl font-bold text-gray-900 mt-2">
              <Num>{packageCount}</Num>
            </p>
          </div>
          <div className="rounded-xl p-6 bg-gray-50 border border-gray-200">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Top Package</p>
            <p className="text-xl font-bold text-gray-900 mt-2"><Var>{weeklyData[0]?.package ?? "—"}</Var></p>
            <p className="text-sm text-gray-500 mt-0.5">
              <Num>{weeklyData[0]?.downloads ?? 0}</Num> / week
            </p>
          </div>
        </div>
      </T>

      {/* Top packages chart */}
      <section>
        <T>
          <h2 className="text-lg font-semibold text-gray-900 mb-1">Top Packages</h2>
          <p className="text-sm text-gray-500 mb-4">Weekly downloads across the GT ecosystem</p>
        </T>
        <div className="rounded-xl p-6 bg-gray-50 border border-gray-200">
          <TopPackagesBar data={weeklyData} />
        </div>
      </section>

      {/* Category breakdown */}
      <section>
        <T>
          <h2 className="text-lg font-semibold text-gray-900 mb-1">By Category</h2>
          <p className="text-sm text-gray-500 mb-4">Core, framework integrations, developer tools, and internal packages</p>
        </T>
        <div className="rounded-xl p-6 bg-gray-50 border border-gray-200">
          <CategoryBreakdown data={weeklyData} />
        </div>
      </section>

      {/* All packages grouped by category */}
      <section>
        <T>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">All Packages</h2>
        </T>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {(Object.keys(catStats) as PackageCategory[]).map((cat) => (
            <div key={cat}>
              <h3 className="text-xs font-semibold uppercase tracking-wide mb-3" style={{ color: categoryColors[cat] }}>
                {categoryLabels[cat]}
              </h3>
              <div className="space-y-1">
                {weeklyData
                  .filter((d) => categorizePackage(d.package) === cat)
                  .map((d) => (
                    <Link
                      key={d.package}
                      href={`/packages/${getPackageSlug(d.package)}`}
                      className="flex items-center justify-between py-1.5 px-2 rounded-md hover:bg-gray-50 transition-colors group"
                    >
                      <span className="text-sm text-gray-600 group-hover:text-gray-900 truncate mr-2">
                        {d.package}
                      </span>
                      <span className="text-xs font-mono text-gray-400 group-hover:text-gray-600 whitespace-nowrap">
                        <Num>{d.downloads}</Num>
                      </span>
                    </Link>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
