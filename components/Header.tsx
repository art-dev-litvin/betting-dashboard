"use client";
import { useBet } from "@/context/BetContext";
import BetSlipModal from "./BetSlipModal";
import { ChartSpline, Receipt } from "lucide-react";

export default function Header() {
  const { isOpen, openBetSlip } = useBet();

  return (
    <>
      <header className="header">
        <div className="logo">
          <ChartSpline /> <span className="logo__text">Betting Dashboard</span>
        </div>
        <button className="betslip-btn" onClick={openBetSlip}>
          <Receipt /> BetSlip
        </button>
      </header>

      {isOpen && <BetSlipModal />}
    </>
  );
}
