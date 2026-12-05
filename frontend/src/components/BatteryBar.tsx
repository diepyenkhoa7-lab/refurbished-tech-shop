interface Props { battery: number | null; }

function batteryColor(pct: number): string {
  if (pct >= 80) return 'var(--color-sea-green)';
  if (pct >= 50) return 'var(--color-marigold)';
  return 'var(--color-raspberry)';
}

export function BatteryBar({ battery }: Props) {
  if (battery === null) return null;
  const color = batteryColor(battery);
  return (
    <div data-testid="battery-bar" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
      <div
        style={{
          width: '80px', height: '10px',
          background: '#e0e0e0', borderRadius: '5px', overflow: 'hidden',
        }}
      >
        <div
          style={{ width: `${battery}%`, height: '100%', background: color, borderRadius: '5px' }}
        />
      </div>
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--color-midnight)' }}>
        {battery}%
      </span>
    </div>
  );
}
