export type FootballData = {
  filters: { season: string; matchday: string };
  resultSet: { count: number; first: string; last: string; played: number };
  competition: {
    id: number;
    name: string;
    code: string;
    type: string;
    emblem: string;
  };
  matches: Match[];
};
export type Match = {
  area: { id: number; name: string; code: string; flag: string };
  competition: {
    id: number;
    name: string;
    code: string;
    type: string;
    emblem: string;
  };
  season: {
    id: number;
    startDate: string;
    endDate: string;
    currentMatchday: number;
    winner: null | any;
    stages: string[];
  };
  id: number;
  utcDate: string;
  status: string;
  minute: string;
  injuryTime: number;
  attendance: number | null;
  venue: string | null;
  matchday: number;
  stage: string;
  group: string | null;
  lastUpdated: string;
  homeTeam: Team;
  awayTeam: Team;
  score: {
    winner: string;
    duration: string;
    fullTime: { home: number; away: number };
    halfTime: { home: number; away: number };
  };
  goals: Goal[];
  penalties: Penalty[];
  bookings: any[];
  substitutions: any[];
  odds: { homeWin: number; draw: number; awayWin: number };
  referees: Referee[];
};
export type Team = {
  id: number;
  name: string;
  shortName: string;
  tla: string;
  crest: string;
  coach: { id: number | null; name: string | null; nationality: string | null };
  leagueRank: number;
  formation: string;
  lineup: any[];
  bench: any[];
};
export type Goal = {
  minute: number;
  injuryTime: number | null;
  type: string;
  team: { id: number; name: string };
  scorer: { id: number; name: string };
  assist: { id: number; name: string } | null;
  score: { home: number; away: number };
};
export type Penalty = {
  player: { id: number; name: string };
  team: { id: number; name: string };
  scored: boolean;
  score?: { home: number | null; away: number | null };
};
export type Referee = {
  id: number;
  name: string;
  type: string;
  nationality: string | null;
};
