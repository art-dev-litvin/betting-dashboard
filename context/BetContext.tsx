"use client";

import { createContext, useContext, useState } from "react";
import { Bet, SubmittedBet } from "@/types/Bet";

type BetContextType = {
  bets: Bet[];
  submittedBets: SubmittedBet[];
  isOpen: boolean;
  addOrUpdateBet: (bet: Bet) => void;
  removeBet: (matchId: number) => void;
  updateBet: (bet: Bet) => void;
  openBetSlip: () => void;
  closeBetSlip: () => void;
  addSubmittedBet: (submittedBet: SubmittedBet) => void;
};

const BetContext = createContext<BetContextType | undefined>(undefined);

export function BetProvider({ children }: { children: React.ReactNode }) {
  const [bets, setBets] = useState<Bet[]>([]);
  const [submittedBets, setSubmittedBets] = useState<SubmittedBet[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  function addOrUpdateBet(bet: Bet) {
    setBets((prev) => {
      const exists = prev.find((b) => b.match.id === bet.match.id);
      if (exists) {
        return prev.map((b) => (b.match.id === bet.match.id ? bet : b));
      } else {
        return [...prev, bet];
      }
    });
    setIsOpen(true);
  }

  function removeBet(matchId: number) {
    setBets((prev) => prev.filter((b) => b.match.id !== matchId));
    setSubmittedBets((prev) => prev.filter((b) => b.match.id !== matchId));
  }

  function updateBet(bet: Bet) {
    setBets((prev) =>
      prev.map((b) => (b.match.id === bet.match.id ? { ...b, ...bet } : b))
    );
  }

  function openBetSlip() {
    setIsOpen(true);
  }

  function closeBetSlip() {
    setIsOpen(false);
  }

  function addSubmittedBet(submittedBet: SubmittedBet) {
    setSubmittedBets((prev) => [...prev, submittedBet]);
  }

  return (
    <BetContext.Provider
      value={{
        bets,
        submittedBets,
        addSubmittedBet,
        addOrUpdateBet,
        updateBet,
        removeBet,
        isOpen,
        openBetSlip,
        closeBetSlip,
      }}>
      {children}
    </BetContext.Provider>
  );
}

export function useBet() {
  const ctx = useContext(BetContext);
  if (!ctx) throw new Error("useBet must be inside BetProvider");
  return ctx;
}
