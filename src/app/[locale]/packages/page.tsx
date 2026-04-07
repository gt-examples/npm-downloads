import { T, Num, Branch } from "gt-next";
import { getLatestData, categorizePackage, categoryColors, getPackageSlug, PackageCategory } from "@/lib/data";
import Link from "next/link";

export default async function PackagesPage() {
  const latestData = getLatestData();

  return (
    <div className="space-y-8">
      <T>
        <div>
          <h1 className="text-2xl font-bold text-white">All Packages</h1>
          <p className="text-gray-400 mt-1">Browse all General Translation npm packages and their weekly download counts (7-day rolling).</p>
        </div>
      </T>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {latestData.map((d, i) => {
          const cat = categorizePackage(d.package);
          return (
            <Link
              key={d.package}
              href={`/packages/${getPackageSlug(d.package)}`}
              className="bg-gray-900 rounded-xl p-5 border border-gray-800 hover:border-gray-600 transition-all group"
            >
              <div className="flex items-start justify-between">
                <div className="min-w-0 flex-1">
                  <p className="text-white font-medium group-hover:text-indigo-400 transition-colors truncate">
                    {d.package}
                  </p>
                  <span
                    className="inline-block text-xs font-medium px-2 py-0.5 rounded-full mt-2"
                    style={{ backgroundColor: categoryColors[cat] + "20", color: categoryColors[cat] }}
                  >
                    <T><Branch branch={cat} core={<>Core</>} framework={<>Framework</>} tooling={<>Tooling</>} internal={<>Internal</>} /></T>
                  </span>
                </div>
                <div className="text-right ml-4">
                  <p className="text-2xl font-bold text-white">
                    <Num>{d.weekly_downloads}</Num>
                  </p>
                  <T>
                    <p className="text-xs text-gray-500">weekly</p>
                  </T>
                </div>
              </div>
              <div className="mt-4 h-2 bg-gray-800 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    width: `${Math.max(2, (d.weekly_downloads / latestData[0].weekly_downloads) * 100)}%`,
                    backgroundColor: categoryColors[cat],
                  }}
                />
              </div>
            </Link>
          );
        })}
      </div>

      <T>
        <p className="text-center text-xs text-gray-600 py-4">
          This is an example application built with General Translation to demonstrate internationalization. It is not a real service.
        </p>
      </T>
    </div>
  );
}
