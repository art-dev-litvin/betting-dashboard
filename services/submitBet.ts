import { BetSubmission, SubmittedBet } from "@/types/Bet";

export async function submitBet(
  betSubmission: BetSubmission
): Promise<SubmittedBet> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL!;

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
