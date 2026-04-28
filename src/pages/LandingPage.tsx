import { Link } from 'react-router-dom';
import { User } from 'firebase/auth';
import { ArrowRight, Shield, Zap, Lock } from 'lucide-react';
import DarkModeToggle from '../components/DarkModeToggle';

type LandingPageProps = {
  user: User | null;
};

export default function LandingPage({ user }: LandingPageProps) {
  return (
    <>
      <DarkModeToggle />
      <div className="space-y-20">
        {/* Hero Section */}
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div className="space-y-8 animate-fade-in">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-primary dark:text-secondary">SportShield AI</p>
              <h1 className="mt-4 max-w-2xl text-5xl font-bold text-slate-900 dark:text-white sm:text-6xl">
                Protect Sports Media with AI
              </h1>
              <p className="mt-6 max-w-xl text-lg text-gray-600 dark:text-slate-300">
                Detect deepfakes in real-time, track misuse across platforms, and secure digital assets with enterprise-grade AI technology built for sports media.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                to={user ? '/upload' : '/auth'}
                className="group inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-primary to-secondary px-8 py-4 text-sm font-semibold text-white transition-all hover:scale-105 hover:shadow-glow"
              >
                Start Analysis
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to={user ? '/dashboard' : '/auth'}
                className="inline-flex items-center justify-center rounded-2xl border border-gray-200 bg-white px-8 py-4 text-sm font-semibold text-slate-900 transition-all hover:scale-105 hover:shadow-md dark:border-gray-700 dark:bg-slate-800 dark:text-white"
              >
                View Dashboard
              </Link>
            </div>

            {/* Stats */}
            <div className="grid gap-4 sm:grid-cols-3 pt-4">
              <div className="card rounded-xl p-4">
                <p className="text-2xl font-bold text-primary">99.2%</p>
                <p className="text-xs text-gray-600 dark:text-gray-400 uppercase tracking-wide">Accuracy</p>
              </div>
              <div className="card rounded-xl p-4">
                <p className="text-2xl font-bold text-primary">{'<'}2s</p>
                <p className="text-xs text-gray-600 dark:text-gray-400 uppercase tracking-wide">Detection</p>
              </div>
              <div className="card rounded-xl p-4">
                <p className="text-2xl font-bold text-primary">24/7</p>
                <p className="text-xs text-gray-600 dark:text-gray-400 uppercase tracking-wide">Monitoring</p>
              </div>
            </div>
          </div>

          {/* Hero Illustration */}
          <div className="relative overflow-hidden rounded-3xl card p-8 animate-slide-up">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10" />
            <div className="relative space-y-6">
              {/* Analysis Card */}
              <div className="rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/5 p-6 border border-primary/10 animate-fade-in" style={{ animationDelay: '0.2s' }}>
                <div className="mb-4 flex items-center justify-between">
                  <Shield className="h-5 w-5 text-primary" />
                  <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700 dark:bg-green-900/20 dark:text-green-300">
                    Live
                  </span>
                </div>
                <p className="text-sm text-gray-600 dark:text-slate-400">Deepfake Score</p>
                <div className="mt-3 flex items-end gap-2">
                  <p className="text-4xl font-bold text-slate-900 dark:text-white">72%</p>
                  <p className="text-sm text-red-600 dark:text-red-400">High risk</p>
                </div>
              </div>

              {/* Features Cards */}
              <div className="grid gap-3">
                {[
                  { icon: Zap, label: 'Real-time Analysis', color: 'text-yellow-500' },
                  { icon: Lock, label: 'Enterprise Security', color: 'text-green-500' },
                ].map((feature, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 rounded-xl bg-white border border-gray-100 p-3 dark:bg-slate-800 dark:border-gray-700"
                    style={{ animationDelay: `${0.4 + idx * 0.1}s` }}
                  >
                    <feature.icon className={`h-5 w-5 ${feature.color}`} />
                    <span className="text-sm font-medium text-slate-900 dark:text-white">{feature.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="space-y-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Trusted by Sports Teams</h2>
            <p className="mt-3 text-gray-600 dark:text-slate-300">Built for broadcast integrity and media verification</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-3">
            {[
              {
                title: 'Broadcast Integrity',
                desc: 'Verify authenticity before broadcast',
                icon: Shield,
              },
              {
                title: 'Real-time Insights',
                desc: 'Instant deepfake detection & alerts',
                icon: Zap,
              },
              {
                title: 'Secure Archives',
                desc: 'Encrypted storage with compliance',
                icon: Lock,
              },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="card rounded-2xl p-6 transition-all hover:scale-105 hover:shadow-lg animate-fade-in"
                style={{ animationDelay: `${0.1 * idx}s` }}
              >
                <feature.icon className="h-8 w-8 text-primary transition-transform hover:scale-110" />
                <h3 className="mt-4 font-semibold text-slate-900 dark:text-white">{feature.title}</h3>
                <p className="mt-2 text-sm text-gray-600 dark:text-slate-300">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="card rounded-3xl p-12">
          <div className="text-center space-y-6">
            <h3 className="text-3xl font-bold text-slate-900 dark:text-white">Ready to secure your sports media?</h3>
            <p className="text-gray-600 dark:text-slate-300">Join broadcast teams using SportShield AI to prevent deepfake fraud</p>
            <div className="flex flex-col gap-3 sm:flex-row justify-center">
              <Link
                to={user ? '/upload' : '/auth'}
                className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-primary to-secondary px-8 py-4 text-sm font-semibold text-white transition-all hover:scale-105 hover:shadow-glow"
              >
                Get Started Now
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
