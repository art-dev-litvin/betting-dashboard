import Link from "next/link";

export default function HomePage() {
  return (
    <main className="landing">
      <section className="hero">
        <h1>⚽ Betting Dashboard</h1>
        <p>An easy way to view football matches and place bets online.</p>
        <Link href="/matches" className="btn">
          Go to Matches
        </Link>
      </section>
    </main>
  );
}
