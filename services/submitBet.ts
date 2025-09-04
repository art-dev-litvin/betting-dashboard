import { BetSubmission, SubmittedBet } from "@/types/Bet";

export async function submitBet(
  betSubmission: BetSubmission
): Promise<SubmittedBet> {
  const baseUrl = "http://localhost:3000";

  const res = await fetch(`${baseUrl}/api/submit-bet`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(betSubmission),
  });

  if (!res.ok) throw new Error("Failed to submit bet");
  return res.json();
}
