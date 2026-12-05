interface Props { amount: number; }

export function MoneyDisplay({ amount }: Props) {
  const formatted = amount.toLocaleString('vi-VN').replace(/\./g, '.') + ' ₫';
  return <span data-testid="money-display">{formatted}</span>;
}
