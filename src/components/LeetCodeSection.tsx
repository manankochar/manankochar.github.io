import { useCallback, useEffect, useState } from 'react';
import { Award, Code2, ExternalLink, RefreshCw, Terminal } from 'lucide-react';
import { LEETCODE_CONFIG } from '../data/leetcodeConfig';
import { PROFILE } from '../data/portfolioData';

interface SolvedData {
  solvedProblem: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
}

interface ContestData {
  contestAttend?: number;
  contestRating?: number;
  contestGlobalRanking?: number;
}

interface SubmissionItem {
  title: string;
  titleSlug: string;
  timestamp: string;
  statusDisplay: string;
  lang: string;
}

export function LeetCodeSection() {
  const [solved, setSolved] = useState<SolvedData | null>(null);
  const [contest, setContest] = useState<ContestData | null>(null);
  const [submissions, setSubmissions] = useState<SubmissionItem[]>([]);
  const [ranking, setRanking] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [apiStatus, setApiStatus] = useState<'live' | 'fallback'>('live');

  const fetchLeetCode = useCallback(async () => {
    setLoading(true);
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 7000);

    try {
      const base = `https://alfa-leetcode-api.onrender.com/${LEETCODE_CONFIG.username}`;
      const [profileRes, solvedRes, contestRes, subRes] = await Promise.all([
        fetch(base, { signal: controller.signal }),
        fetch(`${base}/solved`, { signal: controller.signal }),
        fetch(`${base}/contest`, { signal: controller.signal }),
        fetch(`${base}/submission?limit=5`, { signal: controller.signal }),
      ]);

      if (!solvedRes.ok) throw new Error('LeetCode proxy unavailable');

      const solvedJson = await solvedRes.json();
      setSolved({
        solvedProblem: solvedJson.solvedProblem ?? 0,
        easySolved: solvedJson.easySolved ?? 0,
        mediumSolved: solvedJson.mediumSolved ?? 0,
        hardSolved: solvedJson.hardSolved ?? 0,
      });

      if (profileRes.ok) {
        const pJson = await profileRes.json();
        if (typeof pJson.ranking === 'number') setRanking(pJson.ranking);
      }

      if (contestRes.ok) {
        const cJson = await contestRes.json();
        if (typeof cJson.contestRating === 'number') setContest(cJson);
      }

      if (subRes.ok) {
        const sJson = await subRes.json();
        if (Array.isArray(sJson.submission)) {
          setSubmissions(sJson.submission.slice(0, 5));
        }
      }

      setApiStatus('live');
    } catch {
      setApiStatus('fallback');
    } finally {
      window.clearTimeout(timeout);
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const id = window.setTimeout(() => {
      void fetchLeetCode();
    }, 0);
    return () => window.clearTimeout(id);
  }, [fetchLeetCode]);

  const snap = LEETCODE_CONFIG.verifiedSnapshot;
  const totalSolved =
    apiStatus === 'live' && solved ? solved.solvedProblem : snap.totalSolved;
  const easySolved = apiStatus === 'live' && solved ? solved.easySolved : snap.easySolved;
  const mediumSolved = apiStatus === 'live' && solved ? solved.mediumSolved : snap.mediumSolved;
  const hardSolved = apiStatus === 'live' && solved ? solved.hardSolved : snap.hardSolved;
  const rating = contest?.contestRating ?? snap.contestRating;
  const rank = ranking ?? snap.ranking;
  const totalDist = (easySolved ?? 0) + (mediumSolved ?? 0) + (hardSolved ?? 0);

  return (
    <section id="leetcode" className="relative border-b border-slate-800/70 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-amber-400">
              // 06. ALGORITHMS &amp; DSA
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              LeetCode &amp; Problem Solving
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Live telemetry synced from LeetCode public profile with verified fallback configuration.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] ${
                apiStatus === 'live'
                  ? 'border-[#00ff9d]/30 bg-[#00ff9d]/10 text-[#00ff9d]'
                  : 'border-amber-500/30 bg-amber-500/10 text-amber-300'
              }`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
              {loading
                ? 'Querying API...'
                : apiStatus === 'live'
                ? 'Live API Connected'
                : 'API Offline (Configurable)'}
            </span>

            <button
              type="button"
              onClick={fetchLeetCode}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-[#0b0f17] px-3 py-2 font-mono text-xs text-slate-300 hover:border-slate-600 disabled:opacity-50"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>

            <a
              href={PROFILE.leetcodeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-amber-400/40 bg-amber-400/10 px-4 py-2 font-mono text-xs font-semibold text-amber-300 transition hover:bg-amber-400/20"
            >
              <Code2 className="h-4 w-4" />
              <span>LeetCode Profile</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Metrics Panel */}
          <div className="panel-surface min-w-0 rounded-xl p-6 lg:col-span-7">
            <div className="mb-5 flex items-center justify-between border-b border-slate-800/80 pb-4">
              <div className="flex items-center gap-2 font-mono text-xs text-slate-300">
                <Terminal className="h-4 w-4 text-amber-400" />
                <span>@{LEETCODE_CONFIG.username}</span>
              </div>
              {rank !== null && (
                <span className="font-mono text-xs text-slate-400">
                  Global Rank: <strong className="text-slate-200">#{rank.toLocaleString()}</strong>
                </span>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-lg border border-slate-800 bg-[#070b12] p-4">
                <div className="font-mono text-[10px] uppercase text-slate-500">Total Solved</div>
                <div className="mt-1 font-display text-2xl font-bold text-white">
                  {loading ? '—' : totalSolved !== null ? totalSolved : 'N/A'}
                </div>
              </div>
              <div className="rounded-lg border border-slate-800 bg-[#070b12] p-4">
                <div className="font-mono text-[10px] uppercase text-[#00ff9d]">Easy</div>
                <div className="mt-1 font-display text-2xl font-bold text-[#00ff9d]">
                  {loading ? '—' : easySolved !== null ? easySolved : 'N/A'}
                </div>
              </div>
              <div className="rounded-lg border border-slate-800 bg-[#070b12] p-4">
                <div className="font-mono text-[10px] uppercase text-amber-400">Medium</div>
                <div className="mt-1 font-display text-2xl font-bold text-amber-300">
                  {loading ? '—' : mediumSolved !== null ? mediumSolved : 'N/A'}
                </div>
              </div>
              <div className="rounded-lg border border-slate-800 bg-[#070b12] p-4">
                <div className="font-mono text-[10px] uppercase text-rose-400">Hard</div>
                <div className="mt-1 font-display text-2xl font-bold text-rose-400">
                  {loading ? '—' : hardSolved !== null ? hardSolved : 'N/A'}
                </div>
              </div>
            </div>

            {/* Distribution Bar */}
            {totalDist > 0 && (
              <div className="mt-4">
                <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] text-slate-400">
                  <span>DIFFICULTY DISTRIBUTION</span>
                  <span>
                    {Math.round(((easySolved ?? 0) / totalDist) * 100)}% E ·{' '}
                    {Math.round(((mediumSolved ?? 0) / totalDist) * 100)}% M ·{' '}
                    {Math.round(((hardSolved ?? 0) / totalDist) * 100)}% H
                  </span>
                </div>
                <div className="flex h-2 w-full overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="bg-[#00ff9d]"
                    style={{ width: `${((easySolved ?? 0) / totalDist) * 100}%` }}
                  />
                  <div
                    className="bg-amber-400"
                    style={{ width: `${((mediumSolved ?? 0) / totalDist) * 100}%` }}
                  />
                  <div
                    className="bg-rose-400"
                    style={{ width: `${((hardSolved ?? 0) / totalDist) * 100}%` }}
                  />
                </div>
              </div>
            )}

            {/* Contest Rating & Recent Submissions */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-slate-800/80 bg-[#070a10] p-4">
                <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
                  <Award className="h-4 w-4 text-sky-400" />
                  <span>Contest Telemetry</span>
                </div>
                <div className="mt-2 font-mono text-sm text-slate-200">
                  {rating !== null
                    ? `Rating: ${Math.round(rating)}`
                    : 'No public contest rating recorded yet'}
                </div>
              </div>

              <div className="rounded-lg border border-slate-800/80 bg-[#070a10] p-4">
                <div className="font-mono text-xs text-slate-400">Recent Submissions</div>
                {submissions.length > 0 ? (
                  <ul className="mt-2 space-y-1.5 font-mono text-xs">
                    {submissions.slice(0, 3).map((s, i) => (
                      <li key={i} className="flex items-center justify-between gap-2 text-slate-300">
                        <a
                          href={`https://leetcode.com/problems/${s.titleSlug}/`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="truncate hover:text-[#00ff9d]"
                        >
                          {s.title}
                        </a>
                        <span className="shrink-0 text-[#00ff9d]">{s.lang}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 font-mono text-xs text-slate-500">
                    {loading
                      ? 'Fetching submission stream...'
                      : 'No public submissions exposed via API.'}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Core DSA Tracks */}
          <div className="panel-surface flex min-w-0 flex-col justify-between rounded-xl p-6 lg:col-span-5">
            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-sky-400">
                DSA &amp; CS Core Focus
              </h3>
              <p className="mt-2 text-sm text-slate-300">
                Practicing algorithmic problem solving in C++ and Python alongside core Computer Science fundamentals.
              </p>

              <ul className="mt-5 space-y-2.5">
                {LEETCODE_CONFIG.coreTracks.map((track) => (
                  <li
                    key={track}
                    className="flex items-center gap-2.5 rounded-lg border border-slate-800/80 bg-[#070b12] px-3.5 py-2.5 font-mono text-xs text-slate-200"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#00ff9d]" />
                    <span>{track}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 border-t border-slate-800/80 pt-4 font-mono text-[11px] text-slate-500">
              Source: live query to <code className="text-slate-300">leetcode.com/u/rZoCmrZgCM</code> · verified profile data.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
