import { profile } from "../data/profile";

export default function TitleBlock({ compact = false }) {
  const rows = [
    ["DRAWN BY", profile.name],
    ["ROLE", profile.role],
    ["CAMPUS", profile.education.campus],
    ["STATUS", profile.education.status],
    ["LOCATION", profile.location],
  ];

  return (
    <div
      className={`text-mono border border-cyan/30 bg-navy-2/60 backdrop-blur-sm ${
        compact ? "text-[10px]" : "text-xs"
      }`}
    >
      <table className="w-full border-collapse">
        <tbody>
          {rows.map(([k, v]) => (
            <tr key={k} className="border-b border-cyan/15 last:border-b-0">
              <td className="py-1.5 px-2.5 text-ink-dim whitespace-nowrap border-r border-cyan/15 align-top">
                {k}
              </td>
              <td className="py-1.5 px-2.5 text-paper">{v}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
