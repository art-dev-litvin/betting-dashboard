import type { Bet } from "@/types/Bet";
import Image from "next/image";
import React from "react";
import { useBet } from "@/context/BetContext";
import { CircleCheckBig, Trash2 } from "lucide-react";
import { submitBet } from "@/services/submitBet";
import classNames from "classnames";
import toast from "react-hot-toast";

export default function BetCard({ bet }: { bet: Bet }) {
  const { submittedBets, removeBet, addSubmittedBet } = useBet();
  const submittedBet = submittedBets.find((b) => b.match.id === bet.match.id);

  const [stakeValue, setStakeValue] = React.useState(
    submittedBet?.stake ? String(submittedBet.stake) : ""
  );

  const potentialWinCount = React.useMemo(() => {
    const stakeNum = Number(stakeValue);
    if (stakeNum <= 0) return 0;

    return +(stakeNum * bet.odd).toFixed(2);
  }, [stakeValue, bet]);

  const onChangeStake = (e: React.ChangeEvent<HTMLInputElement>) => {
    let strValue = e.target.value;

    if (strValue.length > 1) {
      strValue = strValue.replace(/^0+/, "");
    }
    if (strValue === "") strValue = "0";
    setStakeValue(strValue);
  };

  const onSubmitBet = () => {
    submitBet({ ...bet, stake: Number(stakeValue), potentialWinCount })
      .then((submittedBetData) => {
        addSubmittedBet(submittedBetData);
        toast.success("Bet submitted successfully!");
      })
      .catch(() => {
        toast.error("Failed to submit bet.");
      });
  };

  return (
    <div
      className={classNames("bet-card", {
        submitted: submittedBet?.isSubmitted,
      })}>
      <div className="bet-card-action">
        {!submittedBet?.isSubmitted ? (
          <button
            className="bet-remove-btn"
            title="Remove bet"
            onClick={() => removeBet(bet.match.id)}>
            <Trash2 size={20} />
          </button>
        ) : (
          <CircleCheckBig className="bet-card-checked-icon" />
        )}
      </div>
      <div className="bet-match-datetime">
        {new Date(bet.match.utcDate).toLocaleString()}
      </div>
      <div className="bet-teams">
        <div className="bet-team">
          <Image
            width={40}
            height={40}
            src={bet.match.homeTeam.crest}
            alt={bet.match.homeTeam.name}
            className="bet-team-img"
          />
          <span className="bet-team-name">{bet.match.homeTeam.name}</span>
        </div>
        <span className="bet-vs">-</span>
        <div className="bet-team">
          <Image
            width={40}
            height={40}
            src={bet.match.awayTeam.crest}
            alt={bet.match.awayTeam.name}
            className="bet-team-img"
          />
          <span className="bet-team-name">{bet.match.awayTeam.name}</span>
        </div>
      </div>
      <div className="bet-stake-for">
        Stake on <span className="bet-stakeOn">{bet.stakeOn}</span> @{" "}
        <span className="bet-odd">{bet.odd}</span>
      </div>
      <div className="stake-info-wrapper">
        <label className="stake-label">
          Stake ($):
          <input
            onChange={onChangeStake}
            value={stakeValue}
            type="number"
            placeholder="Amount"
            className="stake-input"
            disabled={submittedBet?.isSubmitted}
            min="0"
          />
        </label>
        <div className="bet-potential-win">+{potentialWinCount} $</div>
      </div>

      {!submittedBet?.isSubmitted && (
        <button
          onClick={onSubmitBet}
          className="submit single-submit"
          disabled={potentialWinCount === 0}>
          Submit Bet
        </button>
      )}
    </div>
  );
}
