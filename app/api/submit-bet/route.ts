import { BetSubmission, SubmittedBet } from "@/types/Bet";

export async function POST(request: Request) {
  try {
    const data: BetSubmission = await request.json();

    const submittedBet: SubmittedBet = { ...data, isSubmitted: true };
    return new Response(JSON.stringify(submittedBet), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch {
    return new Response(JSON.stringify({ error: "Invalid JSON" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }
}
