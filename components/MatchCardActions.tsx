"use client";

import { useBet } from "@/context/BetContext";
import { toast } from "react-hot-toast";
import { Match } from "@/types/FootballData";
import React from "react";
import classNames from "classnames";

interface MatchCardActionsProps {
  match: Match;
}

export default function MatchCardActions({ match }: MatchCardActionsProps) {
  const { addOrUpdateBet, bets, submittedBets } = useBet();

  const { selectedBet, submittedBet } = React.useMemo(() => {
    const selectedBet = bets.find((bet) => bet.match.id === match.id);
    const submittedBet = submittedBets.find(
      (sb) => sb.match.id === match.id && sb.isSubmitted
    );
    return { selectedBet, submittedBet };
  }, [bets, match.id, submittedBets]);

  const handleBet = (stakeOn: "home" | "draw" | "away", odds: number) => {
    if (submittedBet) {
      toast.error("Bet already submitted!");
      return;
    }
    addOrUpdateBet({ match, stakeOn, odd: odds });
  };

  const betOptions: {
    label: string;
    stakeOn: "home" | "draw" | "away";
    odds: number;
  }[] = [
    { label: "Home", stakeOn: "home", odds: match.odds.homeWin },
    { label: "Draw", stakeOn: "draw", odds: match.odds.draw },
    { label: "Away", stakeOn: "away", odds: match.odds.awayWin },
  ];

  return (
    <div className="odds">
      {betOptions.map((option) => (
        <button
          key={option.stakeOn}
          className={classNames({
            selected: selectedBet?.stakeOn === option.stakeOn,
          })}
          onClick={() => handleBet(option.stakeOn, option.odds)}
          disabled={!!submittedBet}>
          {option.label} {option.odds}
        </button>
      ))}
    </div>
  );
}
