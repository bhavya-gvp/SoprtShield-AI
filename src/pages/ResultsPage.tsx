import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { doc, getDoc, Timestamp } from 'firebase/firestore';
import { User } from 'firebase/auth';
import { CheckCircle, XCircle, AlertTriangle, ArrowLeft, Download, Share2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { db } from '../firebase';
import { validateFirestoreData, DEBUG } from '../lib/debug';
import DarkModeToggle from '../components/DarkModeToggle';

type Analysis = {
  fileUrl: string;
  fileName: string;
  result: 'real' | 'fake';
  score: number;
  risk: 'Low' | 'Medium' | 'High';
  confidence: number;
  insight: string;
  label: 'Authentic' | 'AI Generated';
  createdAt: Timestamp;
  mediaType: 'video' | 'image';
};

type ResultsPageProps = {
  user: User | null;
};

function CountUpNumber({ value }: { value: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let animationFrameId: number;
    let start = 0;
    const duration = 2500; // 2.5 seconds
    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function: cubic-bezier(0.25, 0.46, 0.45, 0.94)
      const easeProgress = progress < 0.5
        ? 2 * progress * progress
        : -1 + (4 - 2 * progress) * progress;
      
      setCount(Math.floor(easeProgress * value));
      
      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate);
      }
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [value]);

  return <>{count}</>;
}

export default function ResultsPage({ user }: ResultsPageProps) {
  const { analysisId } = useParams();
  const navigate = useNavigate();
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!analysisId) return;

    const load = async () => {
      setLoading(true);
      setError('');
      try {
        const snapshot = await getDoc(doc(db, 'analyses', analysisId));
        if (!snapshot.exists()) {
          setError('Analysis not found.');
          return;
        }
        const data = snapshot.data() as Analysis;
        
        // Validate Firestore data
        const validation = validateFirestoreData(data);
        if (!validation.valid) {
          console.warn('Firestore data issues:', validation.errors);
        }
        
        DEBUG.firestoreRead('analyses', analysisId, data);
        setAnalysis(data);
      } catch (err) {
        setError((err as Error).message);
        DEBUG.error('ResultsPage.load', err);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [analysisId]);

  const formatDate = (value: Timestamp | undefined) => {
    if (!value) return 'Unknown';
    return new Date(value.toDate()).toLocaleString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getStatusIcon = (result: string) => {
    return result === 'real' ? (
      <CheckCircle className="h-6 w-6 text-success dark:text-green-400" />
    ) : (
      <XCircle className="h-6 w-6 text-danger dark:text-red-400" />
    );
  };

  const getRiskIcon = (risk: string) => {
    switch (risk) {
      case 'Low':
        return <CheckCircle className="h-5 w-5 text-success dark:text-green-400" />;
      case 'Medium':
        return <AlertTriangle className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />;
      case 'High':
        return <XCircle className="h-5 w-5 text-danger dark:text-red-400" />;
      default:
        return null;
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center p-6">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          <p className="mt-4 text-gray-600 dark:text-slate-300">Loading analysis results…</p>
        </div>
      </div>
    );
  }

  if (error || !analysis) {
    return (
      <div className="flex min-h-screen items-center justify-center p-6">
        <div className="text-center">
          <XCircle className="mx-auto h-16 w-16 text-danger" />
          <p className="mt-4 text-lg font-semibold text-danger dark:text-red-400">{error || 'Unable to load result.'}</p>
          <button
            onClick={() => navigate('/upload')}
            className="mt-6 rounded-xl bg-gradient-to-r from-primary to-secondary px-6 py-3 text-sm font-semibold text-white transition-all hover:scale-105 hover:shadow-glow active:scale-95"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <DarkModeToggle />
      <div className="min-h-screen animate-fade-in-up p-6">
        <button
          onClick={() => navigate('/upload')}
          className="mb-8 flex items-center gap-2 rounded-xl bg-white/80 px-4 py-2 text-sm font-medium text-slate-700 shadow-soft backdrop-blur-sm transition-all hover:scale-105 dark:bg-slate-800/80 dark:text-slate-300"
        >
          <ArrowLeft className="h-4 w-4" />
          New Analysis
        </button>

        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
          {/* Media Preview Section */}
          <section className="animate-slide-up rounded-3xl overflow-hidden shadow-soft">
            <div className="relative aspect-square overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 to-slate-800">
              {analysis.mediaType === 'video' ? (
                <video 
                  src={analysis.fileUrl} 
                  controls 
                  className="h-full w-full object-cover"
                />
              ) : (
                <img 
                  src={analysis.fileUrl} 
                  alt={analysis.fileName} 
                  className="h-full w-full object-cover"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

              {/* Status Badge */}
              <div className="absolute right-6 top-6 z-10 animate-slide-down">
                <div className={`flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-bold backdrop-blur-xl shadow-lg ${
                  analysis.result === 'real'
                    ? 'bg-success/30 text-success border border-success/50 dark:text-green-300'
                    : 'bg-danger/30 text-danger border border-danger/50 dark:text-red-300'
                }`}>
                  {getStatusIcon(analysis.result)}
                  {analysis.label}
                </div>
              </div>

              {/* Floating Glow Elements */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute -left-20 -top-20 h-40 w-40 rounded-full bg-primary/20 blur-3xl animate-float" />
                <div className="absolute -bottom-20 -right-20 h-40 w-40 rounded-full bg-secondary/20 blur-3xl animate-float" style={{ animationDelay: '2s' }} />
              </div>
            </div>

            {/* File Info */}
            <div className="bg-white dark:bg-slate-800 p-6 rounded-b-3xl">
              <p className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">File analyzed</p>
              <p className="text-lg font-semibold text-slate-900 dark:text-white mt-2 truncate">
                {analysis.fileName}
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
                {formatDate(analysis.createdAt)}
              </p>
              <div className="mt-4 flex gap-2">
                <button className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-slate-100 dark:bg-slate-700 px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 transition-all hover:scale-105">
                  <Download className="h-4 w-4" />
                  Report
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-slate-100 dark:bg-slate-700 px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 transition-all hover:scale-105">
                  <Share2 className="h-4 w-4" />
                  Share
                </button>
              </div>
            </div>
          </section>

          {/* Analysis Results Section */}
          <aside className="space-y-6 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            {/* Confidence Score Card */}
            <div className="rounded-3xl bg-gradient-to-br from-white to-slate-50 dark:from-slate-800 dark:to-slate-900 shadow-soft overflow-hidden">
              <div className="p-8">
                <p className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">AI Confidence</p>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                    Score Assessment
                  </h2>
                </div>

                {/* Animated Circular Progress */}
                <div className="flex items-center justify-center mb-8">
                  <div className="relative h-40 w-40">
                    {/* Background circle */}
                    <svg className="h-full w-full -rotate-90" viewBox="0 0 120 120">
                      <circle
                        cx="60"
                        cy="60"
                        r="54"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="8"
                        className="text-slate-200 dark:text-slate-700"
                      />
                      {/* Progress circle */}
                      <circle
                        cx="60"
                        cy="60"
                        r="54"
                        fill="none"
                        stroke="url(#gradient)"
                        strokeWidth="8"
                        strokeDasharray={Math.PI * 2 * 54}
                        strokeDashoffset={Math.PI * 2 * 54 * (1 - analysis.confidence / 100)}
                        className="transition-all duration-2500"
                        style={{ animationDuration: '2.5s' }}
                      />
                      <defs>
                        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#7C3AED" />
                          <stop offset="100%" stopColor="#4F46E5" />
                        </linearGradient>
                      </defs>
                    </svg>
                    {/* Center value */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <div className="text-center">
                        <div className="text-4xl font-bold text-slate-900 dark:text-white">
                          <CountUpNumber value={analysis.confidence} />%
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide mt-1">
                          AI Detection
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="text-center">
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    {analysis.confidence > 70
                      ? 'High likelihood of AI-generated content'
                      : analysis.confidence > 40
                      ? 'Moderate signs of AI processing detected'
                      : 'Media appears authentic'}
                  </p>
                </div>
              </div>
            </div>

            {/* Risk Assessment Card */}
            <div className="rounded-3xl bg-white dark:bg-slate-800 shadow-soft p-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Risk Assessment</h3>
                <div className={`flex items-center gap-2 rounded-xl px-4 py-2 font-bold ${
                  analysis.risk === 'Low' 
                    ? 'bg-success/20 text-success' 
                    : analysis.risk === 'Medium' 
                    ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300'
                    : 'bg-danger/20 text-danger'
                }`}>
                  {getRiskIcon(analysis.risk)}
                  {analysis.risk}
                </div>
              </div>

              <div className="space-y-3">
                <div className="rounded-xl bg-slate-50 dark:bg-slate-700/50 p-4">
                  <p className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Classification</p>
                  <p className="text-xl font-bold text-slate-900 dark:text-white capitalize">
                    {analysis.result === 'real' ? '✓ Authentic' : '⚠ AI Generated'}
                  </p>
                </div>
              </div>
            </div>

            {/* Insight Card */}
            <div className="rounded-3xl bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border border-blue-200 dark:border-blue-800/30 shadow-soft p-8">
              <p className="text-xs uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-3 font-semibold">AI Insight</p>
              <p className="text-base leading-7 text-slate-700 dark:text-slate-300 font-medium">
                {analysis.insight}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
