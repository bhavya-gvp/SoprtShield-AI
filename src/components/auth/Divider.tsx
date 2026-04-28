import { motion } from 'framer-motion';

export default function Divider() {
  return (
    <motion.div
      initial={{ opacity: 0, scaleX: 0 }}
      animate={{ opacity: 1, scaleX: 1 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="relative flex items-center gap-3 py-4"
    >
      <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300/50 to-transparent dark:via-slate-700/50" />
      <span className="text-xs font-medium uppercase tracking-widest text-slate-500 dark:text-slate-400">
        or
      </span>
      <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300/50 to-transparent dark:via-slate-700/50" />
    </motion.div>
  );
}
