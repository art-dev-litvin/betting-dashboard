import { FootballData } from "@/types/FootballData";

export async function fetchFootballData(): Promise<FootballData> {
  const baseUrl = "http://localhost:3000";
  const res = await fetch(`${baseUrl}/api/football-data`, {
    next: { revalidate: 60 },
  });

  if (!res.ok) throw new Error("Failed to fetch football data");
  return res.json();
}
