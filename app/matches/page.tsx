import Header from "@/components/Header";
import MatchCard from "@/components/MatchCard";
import { fetchFootballData } from "@/services/fetchFootballData";
import { Match } from "@/types/FootballData";

export const dynamic = "force-static";

export default async function MatchesPage() {
  let footballData;
  let matches: Match[] = [];
  let error = null;
  try {
    footballData = await fetchFootballData();
    matches = footballData.matches;
  } catch {
    error = "Failed to load matches. Please try again later.";
  }

  return (
    <div>
      <Header />
      <main className="matches">
        <h1>Match List</h1>
        {error ? (
          <div className="error-message">{error}</div>
        ) : (
          <div className="matches-list">
            {matches.map((match) => (
              <MatchCard key={match.id} match={match} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
