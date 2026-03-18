export interface Player {
  id: string;
  name: string;
  number: string;
  position: 'golman' | 'igrač';
  team: string;
}

export interface Match {
  id: string;
  homeTeam: string;
  awayTeam: string;
  date: string;
  venue: string;
  homeScore: number;
  awayScore: number;
  status: 'scheduled' | 'in_progress' | 'finished';
}

export interface PlayerStats {
  playerId: string;
  matchId: string;
  minutesPlayed: number;
  goals: number;
  assists: number;
  shotsOnTarget: number;
  blockedShots: number;
  corners: number;
  goalkeeperSaves: number;
  penaltySaves: number;
  freeKickSaves: number;
  yellowCards: number;
  redCards: number;
  fouls: number;
  freeKickGoals: number;
  penaltyGoals: number;
  freeKickGoalsAgainst: number;
  penaltyGoalsAgainst: number;
  substitutions: Substitution[];
}

export interface Substitution {
  id: string;
  playerId: string;
  matchId: string;
  timeIn: number; // minute
  timeOut: number; // minute
  type: 'substitution_in' | 'substitution_out';
}

export interface Season {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  matches: Match[];
}

export interface User {
  id: string;
  username: string;
  email: string;
  role: 'analyst' | 'coach' | 'admin';
  team?: string;
}

export interface Document {
  id: string;
  name: string;
  type: 'match_report' | 'player_contract' | 'other';
  url: string;
  uploadedAt: string;
  uploadedBy: string;
}


