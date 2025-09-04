import { FootballData } from "@/types/FootballData";

export async function fetchFootballData(): Promise<FootballData> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL!;
  const res = await fetch(`${baseUrl}/api/football-data`, {
    next: { revalidate: 60 },
  });

  if (!res.ok) throw new Error("Failed to fetch football data");
  return res.json();
}
