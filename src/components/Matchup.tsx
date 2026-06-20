import React from 'react';
import type { Match, Team } from '../types';

interface MatchupProps {
  match: Match;
  onSelectWinner: (matchId: string, winner: Team) => void;
}

export const Matchup: React.FC<MatchupProps> = ({ match, onSelectWinner }) => {
  const { team1, team2, winner, label1, label2, id } = match;

  const handleTeamClick = (team: Team | null) => {
    if (!team) return;
    onSelectWinner(id, team);
  };

  const isAllFilled = team1 !== null && team2 !== null;

  return (
    <div className={`matchup-container ${isAllFilled ? 'all-filled' : ''}`}>
      <span className="matchup-id">{id.replace('_', ' ')}</span>
      
      {/* Team 1 */}
      {team1 ? (
        <div 
          className={`match-team ${winner?.id === team1.id ? 'winner-team' : winner ? 'loser-team' : ''}`}
          onClick={() => handleTeamClick(team1)}
        >
          <img 
            src={`https://flagcdn.com/w40/${team1.flagCode}.png`} 
            alt={team1.name} 
            className="match-team-flag"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://flagcdn.com/w40/un.png';
            }}
          />
          <span className="match-team-name">{team1.name}</span>
          <div className="match-team-indicator">
            <span className="match-team-indicator-dot"></span>
          </div>
        </div>
      ) : (
        <div className="match-team empty-team">
          <span className="match-team-name">{label1}</span>
        </div>
      )}

      {/* Team 2 */}
      {team2 ? (
        <div 
          className={`match-team ${winner?.id === team2.id ? 'winner-team' : winner ? 'loser-team' : ''}`}
          onClick={() => handleTeamClick(team2)}
        >
          <img 
            src={`https://flagcdn.com/w40/${team2.flagCode}.png`} 
            alt={team2.name} 
            className="match-team-flag"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://flagcdn.com/w40/un.png';
            }}
          />
          <span className="match-team-name">{team2.name}</span>
          <div className="match-team-indicator">
            <span className="match-team-indicator-dot"></span>
          </div>
        </div>
      ) : (
        <div className="match-team empty-team">
          <span className="match-team-name">{label2}</span>
        </div>
      )}
    </div>
  );
};
export default Matchup;
