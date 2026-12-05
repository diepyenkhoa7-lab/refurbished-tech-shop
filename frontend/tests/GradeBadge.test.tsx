import { render, screen } from '@testing-library/react';
import { GradeBadge } from '../src/components/GradeBadge';

test.each([
  ['A', 'Like new'],
  ['B', 'Light wear'],
  ['C', 'Visible wear'],
  ['Parts', 'For parts'],
])('grade %s shows label %s', (grade, label) => {
  render(<GradeBadge grade={grade} />);
  const badge = screen.getByTestId('grade-badge');
  expect(badge).toHaveAttribute('data-grade', grade);
  expect(badge.textContent).toContain(label);
});
