import React from 'react';
import type { Match, Team } from '../types';

interface KnockoutBracketProps {
  matches: Record<string, Match>;
  onSelectWinner: (matchId: string, winner: Team) => void;
  onConfirm: () => void;
}

interface MatchupCardProps {
  match: Match;
  onSelectWinner: (matchId: string, winner: Team) => void;
}

export const MatchupCard: React.FC<MatchupCardProps> = ({ match, onSelectWinner }) => {
  const { team1, team2, winner, label1, label2, id } = match;

  const handleTeamClick = (team: Team | null) => {
    if (!team) return;
    onSelectWinner(id, team);
  };

  const renderTeamRow = (team: Team | null, label: string) => {
    const isSelected = winner?.id === team?.id && team !== null;
    const isDeselected = winner !== null && winner.id !== team?.id;
    const isDisabled = team === null;
    
    const displayName = team ? team.name : label;

    return (
      <div 
        className={`match-team-row ${isSelected ? 'selected' : ''} ${isDeselected ? 'deselected' : ''} ${isDisabled ? 'empty' : ''}`}
        onClick={() => {
          if (!isDisabled && team) {
            handleTeamClick(team);
          }
        }}
      >
        {team ? (
          <img 
            src={`https://flagcdn.com/w40/${team.flagCode}.png`} 
            alt={team.name}
            className="match-team-row-flag"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://flagcdn.com/w40/un.png';
            }}
          />
        ) : (
          <div className="match-team-row-flag-placeholder">?</div>
        )}
        
        <span className="match-team-row-name">
          {displayName}
        </span>

        <div className="match-team-row-indicator"></div>
      </div>
    );
  };

  return (
    <div className="matchup-card-container">
      <div className="matchup-card-id">{id.replace('_', ' ')}</div>
      {renderTeamRow(team1, label1)}
      {renderTeamRow(team2, label2)}
    </div>
  );
};

export const KnockoutBracket: React.FC<KnockoutBracketProps> = ({
  matches,
  onSelectWinner,
  onConfirm,
}) => {
  const col1_r32_left = ['R32_1', 'R32_2', 'R32_3', 'R32_4', 'R32_5', 'R32_6', 'R32_7', 'R32_8'];
  const col2_r16_left = ['R16_1', 'R16_2', 'R16_3', 'R16_4'];
  const col3_qf_left = ['QF_1', 'QF_2'];
  const col4_sf_left = ['SF_1'];

  const col6_sf_right = ['SF_2'];
  const col7_qf_right = ['QF_3', 'QF_4'];
  const col8_r16_right = ['R16_5', 'R16_6', 'R16_7', 'R16_8'];
  const col9_r32_right = ['R32_9', 'R32_10', 'R32_11', 'R32_12', 'R32_13', 'R32_14', 'R32_15', 'R32_16'];

  const finalMatch = matches['F_1'];
  const champion = finalMatch?.winner;

  // Check if all bracket matches have winners
  const isBracketComplete = Object.values(matches).every(m => m.winner !== null);

  return (
    <div className="bracket-screen fade-in">
      <h2 className="section-title">Knockout Stage Bracket</h2>
      <p className="section-desc" style={{ marginBottom: '1rem' }}>
        Select the winning teams to advance them through the tournament rounds.
      </p>

      <div className="bracket-mobile-tip">
        Touch & swipe horizontally to view all rounds ↔
      </div>

      <div className="bracket-scroll-container">
        <div className="bracket-tree-wrapper">
          {/* Column 1: Round of 32 Left */}
          <div className="bracket-column">
            <div className="bracket-column-header">R32 Left</div>
            {col1_r32_left.map(id => (
              <MatchupCard key={id} match={matches[id]} onSelectWinner={onSelectWinner} />
            ))}
          </div>

          {/* Column 2: Round of 16 Left */}
          <div className="bracket-column">
            <div className="bracket-column-header">R16 Left</div>
            {col2_r16_left.map(id => (
              <MatchupCard key={id} match={matches[id]} onSelectWinner={onSelectWinner} />
            ))}
          </div>

          {/* Column 3: Quarterfinals Left */}
          <div className="bracket-column">
            <div className="bracket-column-header">Quarterfinals L</div>
            {col3_qf_left.map(id => (
              <MatchupCard key={id} match={matches[id]} onSelectWinner={onSelectWinner} />
            ))}
          </div>

          {/* Column 4: Semifinals Left */}
          <div className="bracket-column">
            <div className="bracket-column-header">Semifinals L</div>
            {col4_sf_left.map(id => (
              <MatchupCard key={id} match={matches[id]} onSelectWinner={onSelectWinner} />
            ))}
          </div>

          {/* Column 5: Center - Trophy & Final */}
          <div className="bracket-center">
            <div className="trophy-container">
              <span className="trophy-icon">🏆</span>
            </div>

            <div style={{ width: '100%' }}>
              <div className="bracket-column-header" style={{ color: 'var(--accent)' }}>Grand Final</div>
              {finalMatch && (
                <MatchupCard match={finalMatch} onSelectWinner={onSelectWinner} />
              )}
            </div>

            {champion ? (
              <div className="champion-card scale-in">
                <div className="champion-label">Champion</div>
                <img 
                  src={`https://flagcdn.com/w80/${champion.flagCode}.png`} 
                  alt={champion.name}
                  className="champion-flag"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://flagcdn.com/w80/un.png';
                  }}
                />
                <div className="champion-name">{champion.name}</div>
              </div>
            ) : (
              <div 
                style={{ 
                  padding: '0.75rem 1rem', 
                  width: '100%', 
                  border: '1.5px dashed var(--border-clean)', 
                  color: 'var(--text-muted)', 
                  fontSize: '0.75rem', 
                  fontStyle: 'italic',
                  textAlign: 'center',
                  background: 'var(--bg-secondary)'
                }}
              >
                TBD Champion
              </div>
            )}
          </div>

          {/* Column 6: Semifinals Right */}
          <div className="bracket-column">
            <div className="bracket-column-header">Semifinals R</div>
            {col6_sf_right.map(id => (
              <MatchupCard key={id} match={matches[id]} onSelectWinner={onSelectWinner} />
            ))}
          </div>

          {/* Column 7: Quarterfinals Right */}
          <div className="bracket-column">
            <div className="bracket-column-header">Quarterfinals R</div>
            {col7_qf_right.map(id => (
              <MatchupCard key={id} match={matches[id]} onSelectWinner={onSelectWinner} />
            ))}
          </div>

          {/* Column 8: Round of 16 Right */}
          <div className="bracket-column">
            <div className="bracket-column-header">R16 Right</div>
            {col8_r16_right.map(id => (
              <MatchupCard key={id} match={matches[id]} onSelectWinner={onSelectWinner} />
            ))}
          </div>

          {/* Column 9: Round of 32 Right */}
          <div className="bracket-column">
            <div className="bracket-column-header">R32 Right</div>
            {col9_r32_right.map(id => (
              <MatchupCard key={id} match={matches[id]} onSelectWinner={onSelectWinner} />
            ))}
          </div>
        </div>
      </div>

      {/* Confirm Button */}
      {isBracketComplete && (
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '1.5rem' }}>
          <button 
            className="btn btn-primary" 
            onClick={onConfirm}
            style={{
              padding: '0.85rem 3rem',
              fontSize: '1.05rem',
              fontWeight: 'bold',
            }}
          >
            CONFIRM BRACKET PREDICTIONS 🎉
          </button>
        </div>
      )}
    </div>
  );
};

export default KnockoutBracket;
