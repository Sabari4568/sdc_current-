import React from 'react';
import TeamCard from './TeamCard';
import './TeamGrid.css';

export default function TeamGrid({ members, tierLabel, onOpenProfile, size = 'md' }) {
  if (!members || members.length === 0) {
    return null;
  }

  const gridClass = size === 'lg' ? 'tg__grid tg__grid--lg' : 'tg__grid tg__grid--md';

  return (
    <div className={gridClass}>
      {members.map((m, i) => (
        <TeamCard
          key={m.id}
          member={m}
          index={i}
          tierLabel={tierLabel}
          onOpenProfile={onOpenProfile}
        />
      ))}
    </div>
  );
}
