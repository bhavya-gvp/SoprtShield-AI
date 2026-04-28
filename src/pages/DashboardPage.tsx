import { useEffect, useMemo, useState } from 'react';
import { collection, getDocs, orderBy, query, where } from 'firebase/firestore';
import { User } from 'firebase/auth';
import { Link } from 'react-router-dom';
import { BarChart3, Filter, FileText, CheckCircle, XCircle, AlertCircle, TrendingUp } from 'lucide-react';
import { db } from '../firebase';
import DarkModeToggle from '../components/DarkModeToggle';

type Analysis = {
  id: string;
  fileName: string;
  confidence?: number; // Main metric: 0-100
  score?: number; // Backwards compatibility
  createdAt: { toDate: () => Date };
  risk: 'Low' | 'Medium' | 'High';
  result: 'real' | 'fake';
};

type DashboardPageProps = {
  user: User | null;
};

const filters = ['All', 'High risk', 'Recent', 'AI Generated'] as const;

export default function DashboardPage({ user }: DashboardPageProps) {
  const [analyses, setAnalyses] = useState<Analysis[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]>('All');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) return;
    const load = async () => {
      setLoading(true);
      setError('');
      try {
        const analysesQuery = query(
          collection(db, 'analyses'),
          where('userId', '==', user.uid),
          orderBy('createdAt', 'desc')
        );
        const snapshot = await getDocs(analysesQuery);
        const list = snapshot.docs.map((doc) => ({
          id: doc.id,
          fileName: doc.data().fileName,
          confidence: doc.data().confidence || doc.data().score,
          score: doc.data().score,
          createdAt: doc.data().createdAt || { toDate: () => new Date() },
          risk: doc.data().risk,
          result: doc.data().result,
        })) as Analysis[];
        setAnalyses(list);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [user]);

  const filtered = useMemo(() => {
    if (activeFilter === 'High risk') {
      return analyses.filter((item) => item.risk === 'High');
    }
    if (activeFilter === 'Recent') {
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      return analyses.filter((item) => item.createdAt.toDate() >= weekAgo);
    }
    if (activeFilter === 'AI Generated') {
      return analyses.filter((item) => item.result === 'fake');
    }
    return analyses;
  }, [activeFilter, analyses]);

  const stats = useMemo(() => ({
    total: analyses.length,
    aiGenerated: analyses.filter((a) => a.result === 'fake').length,
    highRisk: analyses.filter((a) => a.risk === 'High').length,
    authentic: analyses.filter((a) => a.result === 'real').length,
  }), [analyses]);

  const formatDate = (value: { toDate: () => Date }) => {
    return value.toDate().toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'Low':
        return 'text-success dark:text-green-400';
      case 'Medium':
        return 'text-yellow-600 dark:text-yellow-400';
      case 'High':
        return 'text-danger dark:text-red-400';
      default:
        return 'text-slate-600';
    }
  };

  const getRiskBg = (risk: string) => {
    switch (risk) {
      case 'Low':
        return 'bg-success/20 text-success';
      case 'Medium':
        return 'bg-yellow-100/50 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-300';
      case 'High':
        return 'bg-danger/20 text-danger';
      default:
        return 'bg-slate-100 dark:bg-slate-900/20';
    }
  };

  return (
    <>
      <DarkModeToggle />
      <div className="space-y-8 animate-fade-in-up">
        {/* Header */}
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-gradient-to-br from-primary to-secondary p-3 shadow-glow-sm">
              <BarChart3 className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Activity Dashboard
              </h1>
              <p className="text-slate-600 dark:text-slate-400 mt-1">
                Monitor your analysis history and identify deepfake patterns
              </p>
            </div>
          </div>
        </div>

        {/* Stats Cards Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: FileText, label: 'Total Analyses', value: stats.total, color: 'from-blue-500 to-cyan-500' },
            { icon: CheckCircle, label: 'Authentic', value: stats.authentic, color: 'from-success to-emerald-500' },
            { icon: XCircle, label: 'AI Generated', value: stats.aiGenerated, color: 'from-danger to-orange-500' },
            { icon: AlertCircle, label: 'High Risk', value: stats.highRisk, color: 'from-orange-500 to-red-500' },
          ].map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={idx}
                className="group rounded-2xl bg-white dark:bg-slate-800 shadow-soft overflow-hidden hover:scale-105 transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${0.1 * idx}s` }}
              >
                <div className={`h-2 bg-gradient-to-r ${stat.color}`} />
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`rounded-lg bg-gradient-to-br ${stat.color} p-3 shadow-glow-sm`}>
                      <Icon className="h-5 w-5 text-white" />
                    </div>
                    <TrendingUp className="h-4 w-4 text-slate-400 group-hover:text-primary transition" />
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400 uppercase tracking-wider font-medium">
                    {stat.label}
                  </p>
                  <p className="text-3xl font-bold text-slate-900 dark:text-white mt-2">
                    {stat.value}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Filter Section */}
        <div className="rounded-2xl bg-white dark:bg-slate-800 shadow-soft p-6 animate-slide-up" style={{ animationDelay: '0.4s' }}>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <Filter className="h-5 w-5 text-primary" />
              <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">Filter Results:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {filters.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-xl px-4 py-2 text-sm font-medium transition-all duration-300 ${
                    activeFilter === filter
                      ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-glow scale-105'
                      : 'bg-slate-100 text-slate-900 dark:bg-slate-700 dark:text-white hover:bg-slate-200 dark:hover:bg-slate-600'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
            <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
              {filtered.length} result{filtered.length !== 1 ? 's' : ''}
            </p>
          </div>
        </div>

        {/* Analysis List */}
        {loading ? (
          <div className="rounded-2xl bg-white dark:bg-slate-800 shadow-soft p-12">
            <div className="flex flex-col items-center justify-center gap-4">
              <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent" />
              <p className="text-slate-600 dark:text-slate-300 font-medium">Loading your analysis history…</p>
            </div>
          </div>
        ) : error ? (
          <div className="rounded-2xl bg-danger/10 border border-danger/30 dark:border-danger/20 p-8">
            <p className="text-center text-danger font-semibold dark:text-red-400">{error}</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="rounded-2xl bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-900 border-2 border-dashed border-slate-300 dark:border-slate-600 p-12">
            <div className="text-center space-y-4">
              <div className="mx-auto rounded-full bg-white dark:bg-slate-700 p-4 w-fit">
                <FileText className="h-8 w-8 text-slate-400 dark:text-slate-500" />
              </div>
              <div>
                <p className="text-lg font-bold text-slate-900 dark:text-white">No analyses found</p>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                  {activeFilter !== 'All' ? 'Try adjusting your filters or ' : ''}Start analyzing media to see results here.
                </p>
              </div>
              <Link
                to="/upload"
                className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-primary to-secondary px-6 py-3 text-sm font-semibold text-white transition-all hover:scale-105 hover:shadow-glow active:scale-95"
              >
                Analyze Media
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((item, idx) => (
              <Link
                key={item.id}
                to={`/results/${item.id}`}
                className="group block rounded-xl bg-white dark:bg-slate-800 shadow-soft p-6 transition-all hover:scale-[1.01] hover:shadow-lg hover:border-primary border-2 border-transparent overflow-hidden animate-fade-in"
                style={{ animationDelay: `${0.05 * idx}s` }}
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-2">
                      {item.result === 'fake' ? (
                        <div className="rounded-lg bg-danger/20 p-2">
                          <XCircle className="h-5 w-5 text-danger" />
                        </div>
                      ) : (
                        <div className="rounded-lg bg-success/20 p-2">
                          <CheckCircle className="h-5 w-5 text-success" />
                        </div>
                      )}
                      <div>
                        <h3 className="font-bold text-slate-900 dark:text-white truncate group-hover:text-primary transition">
                          {item.fileName}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                          {formatDate(item.createdAt)}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 sm:ml-4">
                    {item.confidence !== undefined && (
                      <div className="text-right">
                        <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider font-semibold">Score</p>
                        <div className="flex items-baseline gap-1">
                          <span className="text-2xl font-bold text-slate-900 dark:text-white">
                            {item.confidence}
                          </span>
                          <span className="text-sm text-slate-600 dark:text-slate-400">%</span>
                        </div>
                      </div>
                    )}
                    <span
                      className={`rounded-lg px-4 py-2 text-sm font-bold whitespace-nowrap transition-all group-hover:scale-105 ${getRiskBg(item.risk)}`}
                    >
                      {item.risk} risk
                    </span>
                  </div>
                </div>
                {/* Progress bar */}
                <div className="mt-4 h-1 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-500"
                    style={{ width: `${item.confidence}%` }}
                  />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
