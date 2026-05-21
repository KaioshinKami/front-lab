import React, { memo } from 'react';

interface Props {
  label: string;
  value: number;
  icon: string;
  color: string;
}

const StatsCard: React.FC<Props> = memo(({ label, value, icon, color }) => (
  <div className={`stats-card stats-${color}`}>
    <div className="stats-icon">{icon}</div>
    <div className="stats-info">
      <span className="stats-value">{value}</span>
      <span className="stats-label">{label}</span>
    </div>
  </div>
));

StatsCard.displayName = 'StatsCard';
export default StatsCard;
