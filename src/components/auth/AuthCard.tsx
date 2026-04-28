import { motion } from 'framer-motion';

type AuthCardProps = {
  children: React.ReactNode;
};

export default function AuthCard({ children }: AuthCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="relative mx-auto w-full max-w-md"
    >
      {/* Animated gradient glow background */}
      <motion.div
        className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-purple-600/30 via-pink-500/30 to-indigo-600/30 blur-2xl opacity-60"
        animate={{
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Glassmorphism card */}
      <div className="relative rounded-3xl border border-white/20 bg-white/10 px-8 py-10 backdrop-blur-md dark:border-slate-700/30 dark:bg-slate-950/40 sm:px-10 sm:py-12">
        {/* Radial glow overlay */}
        <div className="absolute inset-0 rounded-3xl bg-[radial-gradient(circle_at_top,_rgba(147,51,234,0.15),_transparent_60%)]" />

        {/* Content */}
        <div className="relative z-10">{children}</div>
      </div>
    </motion.div>
  );
}
