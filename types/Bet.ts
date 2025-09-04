import { Match } from "@/types/FootballData";

export type Bet = {
  match: Match;
  stakeOn: "home" | "draw" | "away";
  odd: number;
};

export interface BetSubmission extends Bet {
  stake: number;
  potentialWinCount: number;
}

export type SubmittedBet = BetSubmission & {
  isSubmitted: true;
};
