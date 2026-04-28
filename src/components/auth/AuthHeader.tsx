import { motion } from 'framer-motion';

type AuthHeaderProps = {
  subtitle: string;
};

export default function AuthHeader({ subtitle }: AuthHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-3 text-center"
    >
      <div className="flex items-center justify-center gap-2">
        <div className="h-8 w-8 rounded-2xl bg-gradient-to-br from-purple-600 to-pink-600" />
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">SportShield AI</h1>
      </div>
      <p className="text-sm text-slate-600 dark:text-slate-400">{subtitle}</p>
    </motion.div>
  );
}
