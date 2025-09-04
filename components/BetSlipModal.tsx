"use client";

import { useBet } from "@/context/BetContext";
import React from "react";
import BetCard from "./BetCard";
import { X } from "lucide-react";
import NoBets from "./NoBets";

export default function BetSlipModal() {
  const { closeBetSlip, bets } = useBet();

  const preventModalPropagation = (e: React.MouseEvent<HTMLDivElement>) =>
    e.stopPropagation();

  return (
    <div className="modal-overlay" onClick={closeBetSlip}>
      <div className="modal" onClick={preventModalPropagation}>
        <div className="modal-title-wrapper">
          <h2 className="modal-title">Your BetSlip</h2>
        </div>
        <div className="bets">
          {bets.length === 0 ? (
            <NoBets />
          ) : (
            bets.map((bet) => <BetCard bet={bet} key={bet.match.id} />)
          )}
        </div>
        <div className="close-modal">
          <button className="close-modal__button" onClick={closeBetSlip}>
            <X size={30} />
          </button>
        </div>
      </div>
    </div>
  );
}
