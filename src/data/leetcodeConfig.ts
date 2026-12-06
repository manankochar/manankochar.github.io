/**
 * Manual configuration & graceful fallback for LeetCode stats.
 * Live data is queried from https://alfa-leetcode-api.onrender.com/rZoCmrZgCM
 * Fallback numbers match verified live API output observed on 2026-12-06.
 */
export interface LeetCodeFallbackConfig {
  username: string;
  profileUrl: string;
  verifiedSnapshot: {
    totalSolved: number | null;
    easySolved: number | null;
    mediumSolved: number | null;
    hardSolved: number | null;
    contestRating: number | null;
    ranking: number | null;
  };
  coreTracks: string[];
}

export const LEETCODE_CONFIG: LeetCodeFallbackConfig = {
  username: 'rZoCmrZgCM',
  profileUrl: 'https://leetcode.com/u/rZoCmrZgCM/',
  verifiedSnapshot: {
    totalSolved: 159,
    easySolved: 67,
    mediumSolved: 71,
    hardSolved: 21,
    contestRating: null,
    ranking: 1135613,
  },
  coreTracks: [
    'Arrays, Hashing & Sliding Window',
    'Trees, Graphs & BFS / DFS',
    'Dynamic Programming & Memoization',
    'Recursion, Backtracking & Heaps',
    'Binary Search & Two Pointers',
    'System Design & CS Fundamentals',
  ],
};
