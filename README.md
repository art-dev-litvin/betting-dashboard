# Betting Dashboard

A modern web dashboard for football match betting, built with Next.js, React, and TypeScript.

## Features

- **Football Match List**: Browse upcoming football matches.
- **Bet Placement**: Select matches and place bets via a modal bet slip.
- **Bet Management**: Add, update, and remove bets using context.
- **API Integration**: Fetches football data and submits bets via custom API endpoints.
- **Error Handling**: Graceful error messages for failed data fetches.
- **Responsive UI**: Built with modular React components and SCSS.

## Project Structure

```
app/
  ├── api/                # API routes (football-data, submit-bet)
  ├── matches/            # Match list page
  ├── layout.tsx          # App layout
  ├── globals.scss        # Global styles
components/
  ├── BetCard.tsx         # Bet display
  ├── BetSlipModal.tsx    # Modal for placing bets
  ├── Header.tsx          # App header
  ├── MatchCard.tsx       # Match display
  ├── MatchCardActions.tsx# Match actions
  ├── NoBets.tsx          # Empty state
context/
  └── BetContext.tsx      # React context for bet state
services/
  ├── fetchFootballData.ts# Fetches football data from API
  └── submitBet.ts        # Submits bets to API
types/
  ├── Bet.ts              # Bet types
  └── FootballData.ts     # Football data types
public/
  └── mock/               # Mock data for development
```

## Technologies

- **Next.js** (App Router)
- **React** (with Context API)
- **TypeScript**
- **SCSS**
- **ESLint** (with custom config)
- **Jest/Testing Library** (if tests are present)

## Setup & Usage

1. **Install dependencies**:

   ```bash
   npm install
   ```

2. **Run the development server**:

   ```bash
   npm run dev
   ```

3. **Open in browser**:
   Visit [http://localhost:3000](http://localhost:3000)

## API Endpoints

- `/api/football-data` - Returns football match data.
- `/api/submit-bet` - Accepts bet submissions.

## Approach

- Modular, maintainable code using React components and context.
- API routes for data fetching and bet submission.
- Error handling for robust user experience.
- TypeScript for type safety across the app.

---
