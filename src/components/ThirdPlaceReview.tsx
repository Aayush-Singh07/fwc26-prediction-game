import React, { useState } from 'react';
import type { Team } from '../types';

interface ThirdPlaceReviewProps {
  thirdPlaceTeams: Team[]; // The 12 teams that finished 3rd
  onNext: (selectedTeams: Team[]) => void;
}

export const ThirdPlaceReview: React.FC<ThirdPlaceReviewProps> = ({
  thirdPlaceTeams,
  onNext
}) => {
  // Sort third-place teams by FIFA ranking (lower number is better, e.g., 1 is first)
  const sortedThirdPlaceTeams = [...thirdPlaceTeams].sort((a, b) => a.rank - b.rank);

  // Initialize selectedTeamIds with the top 8 teams by default
  const [selectedTeamIds, setSelectedTeamIds] = useState<Set<string>>(() => {
    return new Set(sortedThirdPlaceTeams.slice(0, 8).map(t => t.id));
  });

  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleRowClick = (teamId: string) => {
    setErrorMsg(null);
    setSelectedTeamIds(prev => {
      const next = new Set(prev);
      if (next.has(teamId)) {
        next.delete(teamId);
      } else {
        if (next.size < 8) {
          next.add(teamId);
        } else {
          setErrorMsg("You have already selected 8 teams. Deselect one of the seeded teams first to make space.");
        }
      }
      return next;
    });
  };

  return (
    <div className="third-place-container fade-in">
      <div className="glass-card" style={{ padding: '2.5rem' }}>
        <h2 className="section-title">Third-Place Seeding Review</h2>
        <p className="section-desc">
          The 8 best third-place teams qualify for the Round of 32. Tap any team to toggle its selection status (Seeded vs. Eliminated) to manually override.
        </p>

        <div className="table-responsive">
          <table className="third-place-table">
            <thead>
              <tr className="tp-row-head">
                <th className="tp-th" style={{ width: '40px', textAlign: 'center' }}>Pos</th>
                <th className="tp-th">Team</th>
                <th className="tp-th" style={{ width: '60px', textAlign: 'center' }}>Group</th>
                <th className="tp-th" style={{ width: '60px', textAlign: 'center' }}>Rank</th>
                <th className="tp-th" style={{ width: '90px', textAlign: 'center' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {sortedThirdPlaceTeams.map((team, index) => {
                const isSelected = selectedTeamIds.has(team.id);
                return (
                  <tr 
                    key={team.id} 
                    className={`tp-row-team ${isSelected ? 'advancing' : 'eliminated'}`}
                    onClick={() => handleRowClick(team.id)}
                    style={{ cursor: 'pointer' }}
                  >
                    <td className="tp-td tp-pos" style={{ textAlign: 'center' }}>
                      {index + 1}
                    </td>
                    <td className="tp-td">
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <img 
                          src={`https://flagcdn.com/w40/${team.flagCode}.png`} 
                          alt={team.name}
                          style={{ width: '24px', height: '16px', borderRadius: '1px', objectFit: 'cover' }}
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = 'https://flagcdn.com/w40/un.png';
                          }}
                        />
                        <span className="tp-team-name" style={{ fontWeight: isSelected ? 600 : 400 }}>{team.name}</span>
                      </div>
                    </td>
                    <td className="tp-td" style={{ textAlign: 'center', fontWeight: 600 }}>
                      {team.group}
                    </td>
                    <td className="tp-td" style={{ textAlign: 'center', color: isSelected ? 'var(--text-primary)' : 'var(--text-muted)', fontWeight: 600 }}>
                      #{team.rank}
                    </td>
                    <td className="tp-td" style={{ textAlign: 'center' }}>
                      {isSelected ? (
                        <span className="tp-badge adv">Seeded</span>
                      ) : (
                        <span className="tp-badge elim">Eliminated</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem', marginTop: '2rem' }}>
          {errorMsg && (
            <div style={{ color: '#ef4444', fontSize: '0.85rem', fontWeight: 600 }}>
              ⚠️ {errorMsg}
            </div>
          )}
          <button 
            className="btn btn-primary" 
            onClick={() => {
              if (selectedTeamIds.size === 8) {
                // Pass selected teams in order of their ranks
                const selectedTeams = sortedThirdPlaceTeams.filter(t => selectedTeamIds.has(t.id));
                onNext(selectedTeams);
              }
            }}
            disabled={selectedTeamIds.size !== 8}
          >
            {selectedTeamIds.size === 8 ? 'Proceed to Knockout Bracket ⚽' : `Select exactly 8 teams (${selectedTeamIds.size}/8)`}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ThirdPlaceReview;

