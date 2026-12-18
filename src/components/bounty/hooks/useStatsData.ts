"use client";

import { useState, useEffect, useCallback } from "react";
import type { CodechefStats, GithubStats, LeetcodeStats, StatsData } from "../types";

async function safeFetch<T>(url: string): Promise<T | null> {
  try {
    const r = await fetch(url);
    const text = await r.text();
    if (!r.ok) return null;
    return JSON.parse(text) as T;
  } catch {
    return null;
  }
}

export default function useStatsData() {
  const [data, setData] = useState<StatsData>({
    leetcode: null,
    github: null,
    codechef: null,
    loading: true,
  });
  const currentYear = String(new Date().getFullYear());
  const [githubYear, setGithubYear] = useState(currentYear);
  const [githubLoading, setGithubLoading] = useState(false);

  useEffect(() => {
    Promise.all([
      safeFetch<LeetcodeStats>("/api/leetcode"),
      safeFetch<GithubStats>(`/api/github?year=${currentYear}`),
      safeFetch<CodechefStats>("/api/codechef"),
    ]).then(([leetcode, github, codechef]) => {
      setData({ leetcode, github, codechef, loading: false });
    });
  }, [currentYear]);

  const selectGithubYear = useCallback(
    (year: string) => {
      if (year === githubYear) return;
      setGithubYear(year);
      setGithubLoading(true);
      safeFetch<GithubStats>(`/api/github?year=${year}`).then((github) => {
        if (github) setData((prev) => ({ ...prev, github }));
        setGithubLoading(false);
      });
    },
    [githubYear]
  );

  return { ...data, githubYear, githubLoading, selectGithubYear, currentYear };
}
