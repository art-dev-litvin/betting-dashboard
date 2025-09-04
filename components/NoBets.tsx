import React from "react";
import { FileQuestion } from "lucide-react";

export default function NoBets() {
  return (
    <div className="no-bets">
      <FileQuestion size={64} className="no-bets__icon" />
      <h3 className="no-bets__title">No bets added yet</h3>
      <p className="no-bets__desc">
        Add matches to your betslip to get started!
      </p>
    </div>
  );
}
