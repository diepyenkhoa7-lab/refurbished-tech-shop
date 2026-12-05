import { render, screen } from '@testing-library/react';
import { BatteryBar } from '../src/components/BatteryBar';

test('renders battery percentage', () => {
  render(<BatteryBar battery={85} />);
  expect(screen.getByTestId('battery-bar').textContent).toContain('85%');
});

test('renders nothing for null battery', () => {
  const { container } = render(<BatteryBar battery={null} />);
  expect(container.firstChild).toBeNull();
});
