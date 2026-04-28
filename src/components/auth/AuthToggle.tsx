import { motion } from 'framer-motion';

type AuthToggleProps = {
  mode: 'login' | 'signup';
  onChange: (mode: 'login' | 'signup') => void;
};

export default function AuthToggle({ mode, onChange }: AuthToggleProps) {
  const isLogin = mode === 'login';

  return (
    <motion.button
      type="button"
      onClick={() => onChange(isLogin ? 'signup' : 'login')}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="w-full rounded-2xl border border-slate-200/50 bg-white/30 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-white/50 dark:border-slate-700/50 dark:bg-slate-900/30 dark:text-slate-300 dark:hover:bg-slate-800/40"
    >
      {isLogin ? "Don't have an account? Sign up" : 'Already have an account? Login'}
    </motion.button>
  );
}
