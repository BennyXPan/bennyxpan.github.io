function RequirementTable({ requirements }: { requirements: any[] }) {
  // 按 RICE 排序
  const sorted = [...requirements].sort((a, b) => (b.rice_score ?? 0) - (a.rice_score ?? 0));
  const kanoColor: Record<string, string> = {
    basic: "bg-rose-100 text-rose-700",
    performance: "bg-blue-100 text-blue-700",
    excitement: "bg-amber-100 text-amber-700",
    indifferent: "bg-zinc-100 text-zinc-600",
  };
  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-xs font-semibold text-ink uppercase tracking-wider">需求清单 · 按 RICE 排序</h3>
        <span className="text-xs text-muted2 mono">{sorted.length} 条</span>
      </div>
      <div className="rounded-lg border border-border overflow-hidden">
        <table className="w-full text-xs">
          <thead className="bg-bg2 text-muted2 uppercase tracking-wider">
            <tr>
              <th className="text-left px-3 py-2 font-semibold w-10">ID</th>
              <th className="text-left px-3 py-2 font-semibold">需求</th>
              <th className="text-right px-3 py-2 font-semibold w-16">RICE</th>
              <th className="text-center px-3 py-2 font-semibold w-20">Kano</th>
              <th className="text-center px-3 py-2 font-semibold w-12">来源</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((r, i) => {
              const score = (r.rice_score ?? 0).toFixed(1);
              const isP0 = (r.rice_score ?? 0) >= 60;
              const isP1 = (r.rice_score ?? 0) >= 30 && (r.rice_score ?? 0) < 60;
              return (
                <tr key={r.id ?? i} className="border-t border-border hover:bg-bg2/40">
                  <td className="px-3 py-2 mono text-muted2">{r.id ?? `R${i+1}`}</td>
                  <td className="px-3 py-2">
                    <div className="text-ink leading-snug">{r.title}</div>
                    {r.jtbd && <div className="text-[10px] text-muted2 mt-0.5 italic">{r.jtbd}</div>}
                  </td>
                  <td className="px-3 py-2 text-right tabular-nums">
                    <span className={`mono font-semibold ${isP0 ? "text-success" : isP1 ? "text-warn" : "text-muted2"}`}>
                      {score}
                    </span>
                  </td>
                  <td className="px-3 py-2 text-center">
                    {r.kano_type && (
                      <span className={`inline-block px-1.5 py-0.5 rounded text-[10px] font-medium ${kanoColor[r.kano_type] ?? "bg-zinc-100"}`}>
                        {r.kano_type}
                      </span>
                    )}
                  </td>
                  <td className="px-3 py-2 text-center text-[10px] text-muted2 mono">
                    {r.source === "user_voice" ? "🎙" : r.source === "market_gap" ? "📊" : "💡"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ReviewCard({ review }: { review: ReviewResult }) {
  const verdictColor: Record<string, string> = {
    accept: "text-success",
    revise: "text-warn",
    reject: "text-danger",
  };
  const verdictBg: Record<string, string> = {
    accept: "bg-success/10",
    revise: "bg-warn/10",
    reject: "bg-danger/10",
  };
  const score = review.overall_score;
  const scoreColor =
    score >= 8 ? "text-success" : score >= 6 ? "text-warn" : "text-danger";

  return (
    <div className="mb-6 p-4 rounded-lg border border-border bg-bg2/50">
      <div className="flex items-baseline gap-3">
        <span className="text-xs text-muted2 uppercase tracking-wider font-semibold">Reviewer</span>
        <span className={`text-2xl font-semibold tabular-nums ${scoreColor}`}>
          {score.toFixed(1)}
        </span>
        <span className="text-xs text-muted2 mono">/ 10</span>
        <span
          className={`ml-auto px-2 py-0.5 text-xs font-semibold uppercase tracking-wider rounded ${verdictBg[review.verdict] ?? "bg-bg2"} ${verdictColor[review.verdict] ?? "text-muted"}`}
        >
          {review.verdict}
        </span>
        {review.iteration > 1 && (
          <span className="ios-chip mono">iter {review.iteration}</span>
        )}
      </div>

      <div className="mt-3 grid grid-cols-3 gap-3 text-xs">
        <ScoreBar label="Fact" value={review.fact_score} />
        <ScoreBar label="Coverage" value={review.coverage_score} />
        <ScoreBar label="Citation" value={review.citation_score} />
      </div>

      {(review.strengths?.length > 0 || review.issues?.length > 0) && (
        <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
          {review.strengths?.length > 0 && (
            <div>
              <div className="text-muted2 mb-1 uppercase tracking-wider text-[10px] font-semibold">Strengths</div>
              <ul className="space-y-0.5 text-ink2">
                {review.strengths.map((s, i) => (
                  <li key={i}>+ {s}</li>
                ))}
              </ul>
            </div>
          )}
          {review.issues?.length > 0 && (
            <div>
              <div className="text-muted2 mb-1 uppercase tracking-wider text-[10px] font-semibold">Issues</div>
              <ul className="space-y-0.5 text-ink2">
                {review.issues.map((s, i) => (
                  <li key={i}>− {s}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function ScoreBar({ label, value }: { label: string; value: number }) {
  const pct = Math.max(0, Math.min(100, (value / 10) * 100));
  const color =
    value >= 8 ? "bg-success" : value >= 6 ? "bg-warn" : "bg-danger";
  return (
    <div>
      <div className="flex items-baseline justify-between mb-1">
        <span className="text-muted2 mono">{label}</span>
        <span className="mono tabular-nums text-ink">{value.toFixed(1)}</span>
      </div>
      <div className="h-1.5 bg-bg2 rounded-full overflow-hidden">
        <div className={`h-full ${color} rounded-full transition-all`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

function downloadMarkdown(r: Report) {
  const blob = new Blob([r.markdown], { type: "text/markdown" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = (r.title || "report").replace(/[/\\?%*:|"<>]/g, "_") + ".md";
  a.click();
  URL.revokeObjectURL(url);
}
