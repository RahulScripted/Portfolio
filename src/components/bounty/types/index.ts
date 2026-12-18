import type { StaticImageData } from "next/image";

export type RadarPoint = { subject: string; value: number };
export type Rank = { label: string; min: number; color: string };
export type LangIcon = { src: StaticImageData; alt: string };

export type Difficulty = "Easy" | "Medium" | "Hard";
export type ActiveSegment = { name: Difficulty; value: number } | null;

export type LeetcodeStats = {
  rating: number;
  globalRank: number;
  contests: number;
  profileRank: number;
  easy: number;
  medium: number;
  hard: number;
  total: number;
};

export type GithubDay = { date: string; count: number; level: number };
export type GithubStats = {
  followers: number;
  publicRepos: number;
  totalStars: number;
  languages: string[];
  contributions: Record<string, number>;
  weeks: GithubDay[];
  year: string;
  years: string[];
};

export type CodechefStats = {
  rating: number;
  stars: number;
  globalRank: number | string;
  solved: number;
  contests: number;
  username: string;
};

export type StatsData = {
  leetcode: LeetcodeStats | null;
  github: GithubStats | null;
  codechef: CodechefStats | null;
  loading: boolean;
};
