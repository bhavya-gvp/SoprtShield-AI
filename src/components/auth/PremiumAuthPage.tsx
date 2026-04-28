import { motion } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signInWithPopup } from 'firebase/auth';
import { auth, googleProvider } from '../../firebase';
import AuthCard from './AuthCard';
import AuthHeader from './AuthHeader';
import InputField from './InputField';
import Button from './Button';
import GoogleButton from './GoogleButton';
import Divider from './Divider';
import AuthToggle from './AuthToggle';
import DarkModeToggle from '../DarkModeToggle';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export default function PremiumAuthPage() {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [generalError, setGeneralError] = useState('');

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (mode === 'signup') {
      if (!confirmPassword) {
        newErrors.confirmPassword = 'Please confirm your password';
      } else if (password !== confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setGeneralError('');

    if (!validateForm()) return;

    setIsLoading(true);
    try {
      if (mode === 'login') {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
      }
    } catch (err) {
      const errorMessage = (err as Error).message;
      if (errorMessage.includes('already-in-use')) {
        setErrors({ email: 'Email already in use' });
      } else if (errorMessage.includes('wrong-password')) {
        setErrors({ password: 'Incorrect password' });
      } else if (errorMessage.includes('user-not-found')) {
        setErrors({ email: 'No account found with this email' });
      } else {
        setGeneralError(errorMessage || 'Authentication failed. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setGeneralError('');
    setIsLoading(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setGeneralError((err as Error).message || 'Google sign-in failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const isFormValid = email && password && (mode === 'login' || password === confirmPassword);

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Animated gradient background */}
      <div className="fixed inset-0 bg-gradient-to-br from-slate-50 via-purple-50 to-blue-50 dark:from-slate-950 dark:via-purple-950 dark:to-slate-950 -z-10" />
      
      {/* Animated background elements */}
      <motion.div
        className="fixed top-10 left-10 h-96 w-96 rounded-full bg-primary/10 blur-3xl"
        animate={{
          x: [0, 30, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="fixed bottom-10 right-10 h-96 w-96 rounded-full bg-secondary/10 blur-3xl"
        animate={{
          x: [0, -30, 0],
          y: [0, 30, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <DarkModeToggle />

      {/* Main content */}
      <div className="relative flex min-h-screen items-center justify-center px-4 py-12">
        <AuthCard>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            {/* Header */}
            <motion.div variants={itemVariants}>
              <AuthHeader subtitle="Secure access to your sports analytics dashboard" />
            </motion.div>

            {/* Google Sign-in */}
            <motion.div variants={itemVariants}>
              <GoogleButton onClick={handleGoogleSignIn} isLoading={isLoading} />
            </motion.div>

            {/* Divider */}
            <motion.div variants={itemVariants}>
              <Divider />
            </motion.div>

            {/* Form */}
            <motion.form onSubmit={handleSubmit} className="space-y-4" variants={itemVariants}>
              {generalError && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="rounded-2xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-600 dark:text-red-400 animate-fade-in"
                >
                  {generalError}
                </motion.div>
              )}

              <InputField
                label="Email address"
                type="email"
                icon={<Mail size={18} />}
                placeholder="you@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors({ ...errors, email: '' });
                }}
                error={errors.email}
                disabled={isLoading}
              />

              <div className="relative">
                <InputField
                  label="Password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder={mode === 'login' ? 'Enter your password' : 'Create a secure password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errors.password) setErrors({ ...errors, password: '' });
                  }}
                  error={errors.password}
                  disabled={isLoading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-10 text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 transition"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              {mode === 'signup' && (
                <InputField
                  label="Confirm password"
                  type="password"
                  placeholder="Confirm your password"
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    if (errors.confirmPassword) setErrors({ ...errors, confirmPassword: '' });
                  }}
                  error={errors.confirmPassword}
                  disabled={isLoading}
                />
              )}

              <Button
                type="submit"
                variant="primary"
                isLoading={isLoading}
                disabled={!isFormValid || isLoading}
              >
                {mode === 'login' ? 'Sign in' : 'Create account'}
              </Button>
            </motion.form>

            {/* Toggle */}
            <motion.div variants={itemVariants}>
              <AuthToggle mode={mode} onChange={setMode} />
            </motion.div>

            {/* Terms */}
            <motion.p
              variants={itemVariants}
              className="text-center text-xs text-slate-500 dark:text-slate-400"
            >
              By continuing, you agree to our Terms of Service and Privacy Policy
            </motion.p>
          </motion.div>
        </AuthCard>
      </div>
    </div>
  );
}
