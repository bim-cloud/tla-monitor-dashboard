interface Props {
  label: string;
  value: number | string;
  total?: number;
  icon: React.ReactNode;
  accent?: string;
}

export default function StatCard({ label, value, total, icon, accent = "text-navy" }: Props) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-xs uppercase tracking-wide text-muted">{label}</div>
          <div className={`mt-1 text-3xl font-bold ${accent}`}>
            {value}
            {total !== undefined && (
              <span className="text-base font-normal text-muted"> / {total}</span>
            )}
          </div>
        </div>
        <div className={`${accent} opacity-80`}>{icon}</div>
      </div>
    </div>
  );
}
