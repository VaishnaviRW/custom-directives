export interface Iplayers {
  id: number;
  name: string;
  country: string;
  role: 'Batsman' | 'Bowler' | 'All-Rounder' | 'Wicket Keeper';
  team: string;
  runs?: number;
  wickets?: number;
}
