import { T, Num, Var, Branch } from "gt-next";
import {
  fetchAllWeeklyDownloads,
  fetchDailyDownloads,
  slugToPackage,
  getPackageSlug,
  categorizePackage,
  categoryColors,
  getPackageNames,
} from "@/lib/data";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DailyChart } from "@/components/Charts";

export async function generateStaticParams() {
  return getPackageNames().map((p) => ({ slug: getPackageSlug(p) }));
}

export default async function PackageDetailPage({ params }: { params: Promise<{ slug: string; locale: string }> }) {
  const { slug } = await params;
  const packageName = slugToPackage(slug);
  if (!packageName) return notFound();

  const [weeklyData, daily] = await Promise.all([
    fetchAllWeeklyDownloads(),
    fetchDailyDownloads(packageName),
  ]);

  const pkg = weeklyData.find((d) => d.package === packageName);
  if (!pkg) return notFound();

  const cat = categorizePackage(packageName);
  const rank = weeklyData.findIndex((d) => d.package === packageName) + 1;
  const totalDownloads = weeklyData.reduce((sum, d) => sum + d.downloads, 0);
  const share = ((pkg.downloads / totalDownloads) * 100).toFixed(1);

  const related = weeklyData
    .filter((d) => categorizePackage(d.package) === cat && d.package !== packageName)
    .slice(0, 5);

  return (
    <div className="space-y-8">
      <div>
        <Link href="/packages" className="text-indigo-500 hover:text-indigo-600 text-sm mb-4 inline-block">
          <T>← All Packages</T>
        </Link>
        <div className="flex items-center gap-3 mt-2">
          <h1 className="text-2xl font-bold text-gray-900">{packageName}</h1>
          <span
            className="text-xs font-medium px-2 py-0.5 rounded-full"
            style={{ backgroundColor: categoryColors[cat] + "15", color: categoryColors[cat] }}
          >
            <T><Branch branch={cat} core={<>Core</>} framework={<>Framework</>} tooling={<>Tooling</>} internal={<>Internal</>} /></T>
          </span>
        </div>
      </div>

      <T>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="rounded-xl p-5 bg-gray-50 border border-gray-200">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Weekly Downloads</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">
              <Num>{pkg.downloads}</Num>
            </p>
          </div>
          <div className="rounded-xl p-5 bg-gray-50 border border-gray-200">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Ecosystem Rank</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">
              #<Num>{rank}</Num>
            </p>
            <p className="text-xs text-gray-400 mt-0.5">of <Num>{weeklyData.length}</Num> packages</p>
          </div>
          <div className="rounded-xl p-5 bg-gray-50 border border-gray-200">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Download Share</p>
            <p className="text-2xl font-bold text-gray-900 mt-1"><Var>{share}</Var>%</p>
          </div>
          <div className="rounded-xl p-5 bg-gray-50 border border-gray-200">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">npm</p>
            <a
              href={`https://www.npmjs.com/package/${packageName}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-500 hover:text-indigo-600 text-sm mt-2 inline-block"
            >
              View on npm →
            </a>
          </div>
        </div>
      </T>

      {/* Daily download chart */}
      {daily && daily.downloads.length > 0 && (
        <section>
          <T>
            <h2 className="text-lg font-semibold text-gray-900 mb-1">Daily Downloads</h2>
            <p className="text-sm text-gray-500 mb-4">Last 30 days</p>
          </T>
          <div className="rounded-xl p-6 bg-gray-50 border border-gray-200">
            <DailyChart data={daily.downloads} color={categoryColors[cat]} />
          </div>
        </section>
      )}

      {/* Related packages */}
      {related.length > 0 && (
        <section>
          <T>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Related Packages</h2>
          </T>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {related.map((d) => (
              <Link
                key={d.package}
                href={`/packages/${getPackageSlug(d.package)}`}
                className="flex items-center justify-between p-3 rounded-lg bg-gray-50 border border-gray-200 hover:border-gray-300 transition-colors"
              >
                <span className="text-sm text-gray-600 truncate mr-2">{d.package}</span>
                <span className="text-sm font-mono text-gray-400 whitespace-nowrap">
                  <Num>{d.downloads}</Num>
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
