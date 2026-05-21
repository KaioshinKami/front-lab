import { render, screen } from '@testing-library/react';
import StatsCard from '../components/StatsCard';

describe('StatsCard', () => {
  it('renders label and value', () => {
    render(<StatsCard label="Всего задач" value={5} icon="📋" color="blue" />);
    expect(screen.getByText('Всего задач')).toBeInTheDocument();
    expect(screen.getByText('5')).toBeInTheDocument();
  });

  it('renders icon', () => {
    render(<StatsCard label="Test" value={0} icon="✅" color="green" />);
    expect(screen.getByText('✅')).toBeInTheDocument();
  });
});
