/**
 * Manual configuration & graceful fallback for LeetCode stats.
 * Live data is queried from https://alfa-leetcode-api.onrender.com/manankochar
 * Keep numbers strictly `null` unless verified — never fabricate metrics.
 */
export interface LeetCodeFallbackConfig {
  username: string;
  profileUrl: string;
  // Set these only if you want to pin verified offline snapshots when the public proxy sleeps:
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
  username: 'manankochar',
  profileUrl: 'https://leetcode.com/manankochar',
  verifiedSnapshot: {
    totalSolved: null,
    easySolved: null,
    mediumSolved: null,
    hardSolved: null,
    contestRating: null,
    ranking: null,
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
