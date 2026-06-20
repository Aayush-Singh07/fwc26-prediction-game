import { useState } from 'react';
import type { GroupPredictions, Match, UserDetails, Team } from './types';
import { GROUPS, TEAMS } from './data';
import { initializeMatches, allocateThirdPlaceTeams, triggerConfetti } from './utils';
import Registration from './components/Registration';
import GroupStage from './components/GroupStage';
import ThirdPlaceReview from './components/ThirdPlaceReview';
import KnockoutBracket from './components/KnockoutBracket';
import ShareCard from './components/ShareCard';

function App() {
  const [screen, setScreen] = useState<'registration' | 'group_stage' | 'third_place_review' | 'knockout_bracket' | 'summary'>('registration');
  const [userDetails, setUserDetails] = useState<UserDetails | null>(null);
  
  const [predictions, setPredictions] = useState<GroupPredictions>(() => {
    const initial: GroupPredictions = {};
    GROUPS.forEach(g => {
      initial[g.id] = ['', '', '', ''];
    });
    return initial;
  });

  const [matches, setMatches] = useState<Record<string, Match>>(() => initializeMatches());

  const handleStart = (details: UserDetails) => {
    setUserDetails(details);
    setScreen('group_stage');
  };

  const handlePredictionChange = (groupId: string, ranks: string[]) => {
    setPredictions(prev => ({
      ...prev,
      [groupId]: ranks
    }));
  };

  // Get the 12 third-place teams based on user predictions
  const getThirdPlaceTeams = (): Team[] => {
    return GROUPS.map(g => {
      const thirdPlaceTeamId = predictions[g.id][2];
      return TEAMS[thirdPlaceTeamId];
    }).filter(Boolean);
  };

  // Set up the Round of 32 seeding based on predictions and third place results
  const seedKnockoutBracket = (qualifiedThirds: Team[]) => {
    // Allocate third-place teams to slots
    const thirdPlaceAllocation = allocateThirdPlaceTeams(qualifiedThirds);

    setMatches(() => {
      const freshMatches = initializeMatches();
      
      // Seeding helper to return Team object by group position (0=1st, 1=2nd)
      const getTeamByPlace = (groupId: string, placeIndex: number): Team => {
        const teamId = predictions[groupId][placeIndex];
        return TEAMS[teamId];
      };

      // Seed all 16 matches of Round of 32
      // Match 1: 1E vs 3rd (slot for group E)
      freshMatches['R32_1'].team1 = getTeamByPlace('E', 0);
      freshMatches['R32_1'].team2 = thirdPlaceAllocation['E'] || null;

      // Match 2: 1I vs 3rd (slot for group I)
      freshMatches['R32_2'].team1 = getTeamByPlace('I', 0);
      freshMatches['R32_2'].team2 = thirdPlaceAllocation['I'] || null;

      // Match 3: 2A vs 2B
      freshMatches['R32_3'].team1 = getTeamByPlace('A', 1);
      freshMatches['R32_3'].team2 = getTeamByPlace('B', 1);

      // Match 4: 1F vs 2C
      freshMatches['R32_4'].team1 = getTeamByPlace('F', 0);
      freshMatches['R32_4'].team2 = getTeamByPlace('C', 1);

      // Match 5: 2K vs 2L
      freshMatches['R32_5'].team1 = getTeamByPlace('K', 1);
      freshMatches['R32_5'].team2 = getTeamByPlace('L', 1);

      // Match 6: 1H vs 2J
      freshMatches['R32_6'].team1 = getTeamByPlace('H', 0);
      freshMatches['R32_6'].team2 = getTeamByPlace('J', 1);

      // Match 7: 1D vs 3rd (slot for group D)
      freshMatches['R32_7'].team1 = getTeamByPlace('D', 0);
      freshMatches['R32_7'].team2 = thirdPlaceAllocation['D'] || null;

      // Match 8: 1G vs 3rd (slot for group G)
      freshMatches['R32_8'].team1 = getTeamByPlace('G', 0);
      freshMatches['R32_8'].team2 = thirdPlaceAllocation['G'] || null;

      // Match 9: 1C vs 2F
      freshMatches['R32_9'].team1 = getTeamByPlace('C', 0);
      freshMatches['R32_9'].team2 = getTeamByPlace('F', 1);

      // Match 10: 2E vs 2I
      freshMatches['R32_10'].team1 = getTeamByPlace('E', 1);
      freshMatches['R32_10'].team2 = getTeamByPlace('I', 1);

      // Match 11: 1A vs 3rd (slot for group A)
      freshMatches['R32_11'].team1 = getTeamByPlace('A', 0);
      freshMatches['R32_11'].team2 = thirdPlaceAllocation['A'] || null;

      // Match 12: 1L vs 3rd (slot for group L)
      freshMatches['R32_12'].team1 = getTeamByPlace('L', 0);
      freshMatches['R32_12'].team2 = thirdPlaceAllocation['L'] || null;

      // Match 13: 1J vs 2H
      freshMatches['R32_13'].team1 = getTeamByPlace('J', 0);
      freshMatches['R32_13'].team2 = getTeamByPlace('H', 1);

      // Match 14: 2D vs 2G
      freshMatches['R32_14'].team1 = getTeamByPlace('D', 1);
      freshMatches['R32_14'].team2 = getTeamByPlace('G', 1);

      // Match 15: 1B vs 3rd (slot for group B)
      freshMatches['R32_15'].team1 = getTeamByPlace('B', 0);
      freshMatches['R32_15'].team2 = thirdPlaceAllocation['B'] || null;

      // Match 16: 1K vs 3rd (slot for group K)
      freshMatches['R32_16'].team1 = getTeamByPlace('K', 0);
      freshMatches['R32_16'].team2 = thirdPlaceAllocation['K'] || null;

      return freshMatches;
    });
  };

  const advanceWinner = (matchId: string, winner: Team) => {
    setMatches(prev => {
      const nextMatches = { ...prev };
      
      // Update winner of current match
      const currentMatch: Match = { ...nextMatches[matchId], winner };
      nextMatches[matchId] = currentMatch;

      // Propagate winner to next match
      let current: Match = currentMatch;
      let currentWinner: Team | null = winner;

      while (current.nextMatchId) {
        const nextId = current.nextMatchId;
        const nextMatch = { ...nextMatches[nextId] };
        const slot = current.slotIndex;

        // Save old team before overwriting
        const oldTeam = slot === 1 ? nextMatch.team1 : nextMatch.team2;

        // Set the team in the next match
        if (slot === 1) {
          nextMatch.team1 = currentWinner;
        } else {
          nextMatch.team2 = currentWinner;
        }

        // If the team in the slot changed, we must clear the winner of the next match
        if (oldTeam?.id !== currentWinner?.id) {
          nextMatch.winner = null;
        }

        nextMatches[nextId] = nextMatch;
        
        // Setup next iteration
        current = nextMatch;
        currentWinner = nextMatch.winner;
      }
      
      if (matchId === 'F_1' && winner) {
        triggerConfetti();
        setTimeout(() => {
          setScreen('summary');
        }, 2500);
      }

      return nextMatches;
    });
  };

  const handleReset = () => {
    setPredictions(() => {
      const initial: GroupPredictions = {};
      GROUPS.forEach(g => {
        initial[g.id] = ['', '', '', ''];
      });
      return initial;
    });
    setMatches(initializeMatches());
    setScreen('registration');
  };

  return (
    <div className="app-container">
      <nav className="navbar">
        <div className="brand" onClick={handleReset}>
          ⚽ FIFA 26 <span className="brand-badge">Predictor</span>
        </div>

      </nav>

      <main className="main-content">
        {screen === 'registration' && (
          <Registration onStart={handleStart} />
        )}

        {screen === 'group_stage' && (
          <GroupStage
            groups={GROUPS}
            predictions={predictions}
            onPredictionChange={handlePredictionChange}
            onNext={() => {
              setScreen('third_place_review');
            }}
          />
        )}

        {screen === 'third_place_review' && (
          <ThirdPlaceReview
            thirdPlaceTeams={getThirdPlaceTeams()}
            onNext={(selectedThirds) => {
              seedKnockoutBracket(selectedThirds);
              setScreen('knockout_bracket');
            }}
          />
        )}

        {screen === 'knockout_bracket' && (
          <KnockoutBracket
            matches={matches}
            onSelectWinner={advanceWinner}
            onConfirm={() => setScreen('summary')}
          />
        )}

        {screen === 'summary' && userDetails && (
          <ShareCard
            userDetails={userDetails}
            matches={matches}
            onReset={handleReset}
          />
        )}
      </main>
    </div>
  );
}

export default App;
