import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Activity,
  AlertCircle,
  ExternalLink,
  GitBranch,
  GitFork,
  RefreshCw,
  Star,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { GitHubIcon } from './BrandIcons';

interface GitHubUser {
  login: string;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
}

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  html_url: string;
  updated_at: string;
  fork: boolean;
}

interface GitHubEvent {
  id: string;
  type: string;
  repo: { name: string };
  created_at: string;
}

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

const LANGUAGE_COLORS: Record<string, string> = {
  Python: '#3572A5',
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  'Jupyter Notebook': '#DA5B0B',
  HTML: '#e34c26',
  CSS: '#563d7c',
  PHP: '#4F5D95',
  'C++': '#f34b7d',
};

const LEVEL_CLASSES = [
  'bg-slate-800/70',
  'bg-[#00ff9d]/20',
  'bg-[#00ff9d]/45',
  'bg-[#00ff9d]/70',
  'bg-[#00ff9d]',
];

export function GitHubSection() {
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [events, setEvents] = useState<GitHubEvent[]>([]);
  const [contributions, setContributions] = useState<ContributionDay[]>([]);
  const [totalContributions, setTotalContributions] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [langFilter, setLangFilter] = useState<string>('All');
  const [hoveredDay, setHoveredDay] = useState<ContributionDay | null>(null);

  const fetchGitHub = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const [userRes, reposRes, eventsRes, contribRes] = await Promise.all([
        fetch(`https://api.github.com/users/${PROFILE.handle}`),
        fetch(`https://api.github.com/users/${PROFILE.handle}/repos?sort=updated&per_page=100`),
        fetch(`https://api.github.com/users/${PROFILE.handle}/events/public?per_page=8`),
        fetch(`https://github-contributions-api.jogruber.de/v4/${PROFILE.handle}?y=last`),
      ]);

      if (!userRes.ok || !reposRes.ok) {
        throw new Error(
          userRes.status === 403 || reposRes.status === 403
            ? 'GitHub public API rate limit reached for this IP.'
            : 'Unable to reach GitHub public API right now.',
        );
      }

      const userData: GitHubUser = await userRes.json();
      const reposData: GitHubRepo[] = await reposRes.json();
      setUser(userData);
      setRepos(reposData.filter((r) => r.name.toLowerCase() !== 'manankochar'));

      if (eventsRes.ok) {
        const evData: GitHubEvent[] = await eventsRes.json();
        setEvents(evData);
      }

      if (contribRes.ok) {
        const cData = await contribRes.json();
        if (Array.isArray(cData.contributions)) {
          setContributions(cData.contributions);
        }
        if (cData.total && typeof cData.total.lastYear === 'number') {
          setTotalContributions(cData.total.lastYear);
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load GitHub data.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const id = window.setTimeout(() => {
      void fetchGitHub();
    }, 0);
    return () => window.clearTimeout(id);
  }, [fetchGitHub]);

  const languages = useMemo(() => {
    const counts: Record<string, number> = {};
    repos.forEach((r) => {
      if (r.language) counts[r.language] = (counts[r.language] || 0) + 1;
    });
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .map(([name, count]) => ({ name, count }));
  }, [repos]);

  const totalStars = useMemo(
    () => repos.reduce((acc, r) => acc + r.stargazers_count, 0),
    [repos],
  );

  const visibleRepos = useMemo(() => {
    const list =
      langFilter === 'All' ? repos : repos.filter((r) => r.language === langFilter);
    return list.slice(0, 6);
  }, [langFilter, repos]);

  // Group 365 days into 7-day columns for heatmap
  const weeks = useMemo(() => {
    const result: ContributionDay[][] = [];
    for (let i = 0; i < contributions.length; i += 7) {
      result.push(contributions.slice(i, i + 7));
    }
    return result;
  }, [contributions]);

  return (
    <section id="github" className="relative border-b border-slate-800/70 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#00ff9d]">
              // 05. OPEN SOURCE &amp; TELEMETRY
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              GitHub Activity
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Live public repositories, language breakdown, and contribution activity fetched directly from GitHub.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={fetchGitHub}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-[#0b0f17] px-3 py-2 font-mono text-xs text-slate-300 transition hover:border-slate-600 disabled:opacity-50"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Sync</span>
            </button>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-[#00ff9d]/40 bg-[#00ff9d]/10 px-4 py-2 font-mono text-xs font-semibold text-[#00ff9d] transition hover:bg-[#00ff9d]/20"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>Explore My GitHub</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Error / Fallback State */}
        {error && !loading && (
          <div className="panel-surface mb-8 flex flex-col items-start justify-between gap-4 rounded-xl border-amber-500/30 p-6 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
              <div>
                <div className="font-mono text-sm font-semibold text-amber-300">
                  Live GitHub Feed Temporarily Unavailable
                </div>
                <p className="mt-1 text-xs text-slate-400">
                  {error} Showing direct profile link instead of fabricated metrics.
                </p>
              </div>
            </div>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#00ff9d] px-4 py-2 font-mono text-xs font-semibold text-[#05070b]"
            >
              Visit github.com/manankochar
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        )}

        {/* Stats Summary */}
        {!error && (
          <>
            <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="panel-surface rounded-xl p-4">
                <div className="font-mono text-[11px] uppercase text-slate-500">Public Repos</div>
                <div className="mt-1 font-display text-2xl font-bold text-white">
                  {loading ? '—' : user?.public_repos ?? '—'}
                </div>
              </div>
              <div className="panel-surface rounded-xl p-4">
                <div className="font-mono text-[11px] uppercase text-slate-500">Total Stars</div>
                <div className="mt-1 font-display text-2xl font-bold text-amber-300">
                  {loading ? '—' : totalStars}
                </div>
              </div>
              <div className="panel-surface rounded-xl p-4">
                <div className="font-mono text-[11px] uppercase text-slate-500">Followers</div>
                <div className="mt-1 font-display text-2xl font-bold text-sky-400">
                  {loading ? '—' : user?.followers ?? '—'}
                </div>
              </div>
              <div className="panel-surface rounded-xl p-4">
                <div className="font-mono text-[11px] uppercase text-slate-500">
                  Contributions (1Y)
                </div>
                <div className="mt-1 font-display text-2xl font-bold text-[#00ff9d]">
                  {loading ? '—' : totalContributions ?? '—'}
                </div>
              </div>
            </div>

            {/* Contribution Heatmap */}
            {weeks.length > 0 && (
              <div className="panel-surface mb-8 rounded-xl p-5 sm:p-6">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-mono text-xs text-slate-300">
                    <Activity className="h-4 w-4 text-[#00ff9d]" />
                    <span>Contribution Heatmap (Last 12 Months)</span>
                  </div>
                  <div className="font-mono text-[11px] text-slate-400">
                    {hoveredDay
                      ? `${hoveredDay.date}: ${hoveredDay.count} contribution${
                          hoveredDay.count === 1 ? '' : 's'
                        }`
                      : 'Hover any cell to inspect date'}
                  </div>
                </div>

                <div className="w-full max-w-full overflow-x-auto pb-2">
                  <div className="inline-flex gap-1">
                    {weeks.map((week, wIdx) => (
                      <div key={wIdx} className="flex flex-col gap-1">
                        {week.map((day) => (
                          <div
                            key={day.date}
                            onMouseEnter={() => setHoveredDay(day)}
                            onMouseLeave={() => setHoveredDay(null)}
                            className={`h-3 w-3 rounded-[2px] transition hover:ring-1 hover:ring-white ${
                              LEVEL_CLASSES[day.level] ?? LEVEL_CLASSES[0]
                            }`}
                            title={`${day.date}: ${day.count} contributions`}
                          />
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Repositories + Recent Activity */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Public Repos Grid */}
              <div className="min-w-0 space-y-4 lg:col-span-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-mono text-xs uppercase tracking-wider text-slate-400">
                    Recent Public Repositories
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => setLangFilter('All')}
                      className={`rounded border px-2.5 py-1 font-mono text-[11px] transition ${
                        langFilter === 'All'
                          ? 'border-[#00ff9d]/50 bg-[#00ff9d]/15 text-[#00ff9d]'
                          : 'border-slate-800 bg-[#0b0f17] text-slate-400'
                      }`}
                    >
                      All
                    </button>
                    {languages.slice(0, 5).map((l) => (
                      <button
                        key={l.name}
                        type="button"
                        onClick={() => setLangFilter(l.name)}
                        className={`rounded border px-2.5 py-1 font-mono text-[11px] transition ${
                          langFilter === l.name
                            ? 'border-sky-400/50 bg-sky-500/15 text-sky-300'
                            : 'border-slate-800 bg-[#0b0f17] text-slate-400'
                        }`}
                      >
                        {l.name} ({l.count})
                      </button>
                    ))}
                  </div>
                </div>

                {loading ? (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {Array.from({ length: 4 }).map((_, i) => (
                      <div
                        key={i}
                        className="panel-surface h-32 animate-pulse rounded-xl p-4"
                      />
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {visibleRepos.map((repo) => (
                      <a
                        key={repo.id}
                        href={repo.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="panel-surface group flex flex-col justify-between rounded-xl p-4 transition hover:-translate-y-0.5 hover:border-[#00ff9d]/40"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <span className="truncate font-mono text-sm font-semibold text-white group-hover:text-[#00ff9d]">
                              {repo.name}
                            </span>
                            <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-500 group-hover:text-[#00ff9d]" />
                          </div>
                          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-400">
                            {repo.description || 'Repository source & implementation.'}
                          </p>
                        </div>

                        <div className="mt-4 flex items-center justify-between font-mono text-[11px] text-slate-400">
                          <div className="flex items-center gap-3">
                            {repo.language && (
                              <span className="inline-flex items-center gap-1.5">
                                <span
                                  className="h-2.5 w-2.5 rounded-full"
                                  style={{
                                    backgroundColor:
                                      LANGUAGE_COLORS[repo.language] || '#38bdf8',
                                  }}
                                />
                                {repo.language}
                              </span>
                            )}
                            <span className="inline-flex items-center gap-1">
                              <Star className="h-3 w-3 text-amber-400" />
                              {repo.stargazers_count}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <GitFork className="h-3 w-3 text-sky-400" />
                              {repo.forks_count}
                            </span>
                          </div>
                        </div>
                      </a>
                    ))}
                  </div>
                )}
              </div>

              {/* Recent Public Activity */}
              <div className="panel-surface min-w-0 rounded-xl p-5 lg:col-span-4">
                <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-300">
                  <GitBranch className="h-4 w-4 text-sky-400" />
                  <span>Recent Activity Log</span>
                </div>

                {loading ? (
                  <div className="space-y-3">
                    {Array.from({ length: 4 }).map((_, i) => (
                      <div key={i} className="h-10 animate-pulse rounded bg-slate-800/50" />
                    ))}
                  </div>
                ) : events.length === 0 ? (
                  <p className="font-mono text-xs text-slate-500">
                    No recent public event stream returned by GitHub API.
                  </p>
                ) : (
                  <ul className="space-y-3 font-mono text-xs">
                    {events.slice(0, 6).map((ev) => (
                      <li
                        key={ev.id}
                        className="border-b border-slate-800/70 pb-2.5 last:border-none last:pb-0"
                      >
                        <div className="flex items-center justify-between text-[11px] text-slate-400">
                          <span className="text-[#00ff9d]">
                            {ev.type.replace('Event', '')}
                          </span>
                          <span>{new Date(ev.created_at).toLocaleDateString()}</span>
                        </div>
                        <div className="mt-0.5 truncate text-slate-200">{ev.repo.name}</div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
