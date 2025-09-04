import { Match } from "@/types/FootballData";
import Image from "next/image";
import MatchCardActions from "./MatchCardActions";

type Props = {
  match: Match;
};

export default function MatchCard({ match }: Props) {
  return (
    <div className="match-card">
      <p className="match-card-date">
        {new Date(match.utcDate).toLocaleString()}
      </p>

      <div className="teams">
        <div className="team-info">
          <span className="match-card-team-avatar">
            <Image
              sizes="auto"
              fill
              src={match.homeTeam.crest}
              alt={match.homeTeam.name}
            />
          </span>
          {match.homeTeam.name}
        </div>
        <span className="teams-vs">vs</span>
        <div className="team-info">
          <span className="match-card-team-avatar">
            <Image
              fill
              sizes="auto"
              src={match.awayTeam.crest}
              alt={match.awayTeam.name}
            />
          </span>
          {match.awayTeam.name}
        </div>
      </div>

      <MatchCardActions match={match} />
    </div>
  );
}
