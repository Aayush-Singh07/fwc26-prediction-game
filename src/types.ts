export interface Team {
  id: string;
  name: string;
  flagCode: string;
  rank: number;
  group: string;
}

export interface Group {
  id: string;
  name: string;
  teams: Team[];
}

export type GroupPredictions = Record<string, string[]>; // groupId -> list of teamIds in order (1st, 2nd, 3rd, 4th)

export interface UserDetails {
  name: string;
  email: string;
}

export interface Match {
  id: string; // e.g., 'R32_1', 'R16_1', etc.
  round: 'R32' | 'R16' | 'QF' | 'SF' | 'F';
  team1: Team | null;
  team2: Team | null;
  winner: Team | null;
  // Identifiers for drawing/tracking the bracket tree
  label1: string; // e.g., "1E", "3rd", "Winner R32-1"
  label2: string; // e.g., "3rd", "2A", "Winner R32-2"
  nextMatchId: string | null; // Match ID to advance the winner to
  slotIndex: 1 | 2; // Which slot (team1 or team2) of the next match to populate
}
