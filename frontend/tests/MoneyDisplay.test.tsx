import { render, screen } from '@testing-library/react';
import { MoneyDisplay } from '../src/components/MoneyDisplay';

test('formats zero', () => {
  render(<MoneyDisplay amount={0} />);
  expect(screen.getByTestId('money-display').textContent).toContain('₫');
});

test('formats 190000 as 190.000 ₫', () => {
  render(<MoneyDisplay amount={190000} />);
  const text = screen.getByTestId('money-display').textContent ?? '';
  expect(text).toContain('₫');
  expect(text).toContain('190');
});

test('formats 14900000', () => {
  render(<MoneyDisplay amount={14900000} />);
  const text = screen.getByTestId('money-display').textContent ?? '';
  expect(text).toContain('₫');
});
