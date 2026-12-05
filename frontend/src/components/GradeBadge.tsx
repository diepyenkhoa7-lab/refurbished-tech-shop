interface Props { grade: string; }

const GRADE_LABELS: Record<string, string> = {
  A: 'Like new',
  B: 'Light wear',
  C: 'Visible wear',
  Parts: 'For parts',
};

const GRADE_COLORS: Record<string, string> = {
  A: 'var(--color-sea-green)',
  B: 'var(--color-marigold)',
  C: 'var(--color-coral)',
  Parts: 'var(--color-raspberry)',
};

export function GradeBadge({ grade }: Props) {
  const bg = GRADE_COLORS[grade] ?? '#ccc';
  const label = GRADE_LABELS[grade] ?? grade;
  return (
    <span
      data-testid="grade-badge"
      data-grade={grade}
      style={{
        background: bg,
        color: 'var(--color-midnight)',
        padding: '2px 8px',
        borderRadius: '4px',
        fontSize: '0.78rem',
        fontWeight: 600,
        fontFamily: 'var(--font-mono)',
        letterSpacing: '0.03em',
        whiteSpace: 'nowrap',
      }}
    >
      {grade} · {label}
    </span>
  );
}
