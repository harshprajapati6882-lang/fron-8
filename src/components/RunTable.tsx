import type { RunStep } from "../types/order";

interface RunTableProps {
  runs: RunStep[];
}

export function RunTable({ runs }: RunTableProps) {
  return (
    <div className="mt-3 max-h-72 overflow-auto rounded-xl border border-slate-800">
      <table className="w-full text-left text-xs text-slate-300">
        <thead className="sticky top-0 bg-[#0f1627] text-slate-400">
          <tr>
            <th className="px-3 py-2">Run</th>
            <th className="px-3 py-2">Time</th>
            <th className="px-3 py-2">Views</th>
            <th className="px-3 py-2">Likes</th>
            <th className="px-3 py-2">Shares</th>
            <th className="px-3 py-2">Saves</th>
          </tr>
        </thead>
        <tbody>
          {runs.map((run) => (
            <tr key={run.run} className="border-t border-slate-800/80">
              <td className="px-3 py-2">#{run.run}</td>
              <td className="px-3 py-2">{run.at.toLocaleTimeString()}</td>
              <td className="px-3 py-2">{run.views}</td>
              <td className="px-3 py-2">{run.likes || "-"}</td>
              <td className="px-3 py-2">{run.shares || "-"}</td>
              <td className="px-3 py-2">{run.saves || "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
