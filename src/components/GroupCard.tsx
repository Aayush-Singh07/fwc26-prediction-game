import React from 'react';
import type { Group } from '../types';

interface GroupCardProps {
  group: Group;
  prediction: string[]; // [1st, 2nd, 3rd, 4th]
  onChange: (ranks: string[]) => void;
}

export const GroupCard: React.FC<GroupCardProps> = ({ group, prediction, onChange }) => {
  const handlePositionSelect = (teamId: string, positionIndex: number) => {
    const newPrediction = [...prediction];

    // If this team was already selected for another position, clear it
    const existingPosition = newPrediction.indexOf(teamId);
    if (existingPosition !== -1) {
      newPrediction[existingPosition] = '';
    }

    // If another team was selected for this position, clear it
    newPrediction[positionIndex] = teamId;

    // Determine the 4th place team automatically
    // The 4th place team is the one that is not 1st, 2nd, or 3rd.
    const assignedIds = newPrediction.slice(0, 3);
    const unassigned = group.teams.find(t => !assignedIds.includes(t.id));
    if (unassigned) {
      newPrediction[3] = unassigned.id;
    } else {
      newPrediction[3] = '';
    }

    onChange(newPrediction);
  };

  const getTeamPosition = (teamId: string): number | null => {
    const idx = prediction.indexOf(teamId);
    if (idx >= 0 && idx < 3) return idx; // Only 0, 1, 2 (1st, 2nd, 3rd)
    return null;
  };

  return (
    <div className="glass-card scale-in">
      <div className="group-card-header">
        <div>
          <h2 className="group-card-title">{group.name}</h2>
          <p className="group-instruction">Rank teams by selecting their positions (1st, 2nd, 3rd)</p>
        </div>
      </div>

      <table className="group-table" style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem' }}>
        <thead>
          <tr style={{ borderBottom: '2px solid var(--border-clean)' }}>
            <th style={{ textAlign: 'left', padding: '0.75rem', fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>Team</th>
            <th style={{ textAlign: 'center', padding: '0.75rem', fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--text-secondary)', width: '80px' }}>Rank</th>
            <th style={{ textAlign: 'right', padding: '0.75rem', fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--text-secondary)', width: '220px' }}>Prediction</th>
          </tr>
        </thead>
        <tbody>
          {group.teams.map(team => {
            const position = getTeamPosition(team.id); // 0, 1, 2, or null
            return (
              <tr key={team.id} style={{ borderBottom: '1px solid var(--border-clean)' }}>
                <td style={{ padding: '0.75rem 0.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <img 
                      src={`https://flagcdn.com/w40/${team.flagCode}.png`} 
                      alt="" 
                      className="team-flag-img"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://flagcdn.com/w40/un.png';
                      }}
                    />
                    <span style={{ fontWeight: 600, fontSize: '0.95rem', color: 'var(--text-primary)' }}>{team.name}</span>
                  </div>
                </td>
                <td style={{ textAlign: 'center', padding: '0.75rem', color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: 500 }}>
                  #{team.rank}
                </td>
                <td style={{ textAlign: 'right', padding: '0.75rem 0.5rem' }}>
                  <div style={{ display: 'inline-flex', gap: '0.4rem' }}>
                    <button
                      type="button"
                      className={`pos-btn ${position === 0 ? 'active-1st' : ''}`}
                      onClick={() => handlePositionSelect(team.id, 0)}
                    >
                      1st
                    </button>
                    <button
                      type="button"
                      className={`pos-btn ${position === 1 ? 'active-2nd' : ''}`}
                      onClick={() => handlePositionSelect(team.id, 1)}
                    >
                      2nd
                    </button>
                    <button
                      type="button"
                      className={`pos-btn ${position === 2 ? 'active-3rd' : ''}`}
                      onClick={() => handlePositionSelect(team.id, 2)}
                    >
                      3rd
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};
export default GroupCard;
