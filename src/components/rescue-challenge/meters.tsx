export function TrustComfortMeters({ trust, comfort }: { trust: number; comfort: number }) {
  return (
    <div className="grid gap-3" aria-live="polite">
      <Meter label="Trust" value={trust} color="#8e2c3f" />
      <Meter label="Comfort" value={comfort} color="#1f3d2e" />
    </div>
  );
}

function Meter({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div>
      <div className="mb-1 flex items-baseline justify-between text-sm font-semibold text-[#143047]">
        <span>{label}</span>
        <span>{value}</span>
      </div>
      <div
        className="h-3 overflow-hidden rounded-full bg-[#efe2c4]"
        role="meter"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={value}
      >
        <div className="h-full rounded-full transition-[width] duration-300" style={{ width: `${value}%`, background: color }} />
      </div>
    </div>
  );
}
