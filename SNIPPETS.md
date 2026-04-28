# 🎨 SportShield AI - Copy-Paste Snippets

Quick reference snippets for common UI patterns. Copy and paste these into your components!

---

## Glass Card Components

### Basic Glass Card
```jsx
<div className="glass rounded-2xl border border-white/20 bg-white/10 p-6 shadow-glass backdrop-blur-xl dark:border-white/10 dark:bg-black/10">
  <h3 className="font-semibold text-slate-900 dark:text-white">Title</h3>
  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Content here</p>
</div>
```

### Glass Card with Hover
```jsx
<div className="glass rounded-2xl border border-white/20 bg-white/10 p-6 shadow-glass backdrop-blur-xl transition-all hover:scale-105 hover:shadow-glow dark:border-white/10 dark:bg-black/10">
  Content
</div>
```

### Premium Glass Card (28px)
```jsx
<div className="glass rounded-[28px] border border-white/20 bg-white/10 p-8 shadow-glass backdrop-blur-xl dark:border-white/10 dark:bg-black/10">
  Content
</div>
```

---

## Buttons

### Gradient Primary Button
```jsx
<button className="rounded-2xl bg-gradient-to-r from-primary to-secondary px-6 py-3 text-sm font-semibold text-white transition-all hover:scale-105 hover:shadow-glow">
  Click Me
</button>
```

### Gradient Button with Icon
```jsx
<button className="group inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-primary to-secondary px-8 py-4 text-sm font-semibold text-white transition-all hover:scale-105 hover:shadow-glow">
  Start Analysis
  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
</button>
```

### Ghost Button
```jsx
<button className="glass rounded-2xl border border-white/20 px-8 py-4 text-sm font-semibold text-slate-900 transition-all hover:scale-105 dark:text-white">
  Secondary Action
</button>
```

### Button with Loading State
```jsx
<button disabled={isLoading} className="w-full rounded-2xl bg-gradient-to-r from-slate-900 to-slate-800 px-6 py-4 text-sm font-semibold text-white transition-all hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100">
  {isLoading ? (
    <div className="flex items-center justify-center gap-2">
      <div className="flex space-x-1">
        <div className="h-2 w-2 animate-bounce-dots rounded-full bg-white" style={{ animationDelay: '0ms' }} />
        <div className="h-2 w-2 animate-bounce-dots rounded-full bg-white" style={{ animationDelay: '150ms' }} />
        <div className="h-2 w-2 animate-bounce-dots rounded-full bg-white" style={{ animationDelay: '300ms' }} />
      </div>
      <span>Analyzing...</span>
    </div>
  ) : (
    'Analyze Media'
  )}
</button>
```

---

## Status Badges

### Authentic Badge (Green)
```jsx
<span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700 dark:bg-green-900/20 dark:text-green-300">
  ✓ Authentic
</span>
```

### AI Generated Badge (Red)
```jsx
<span className="rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700 dark:bg-red-900/20 dark:text-red-300">
  ✗ AI Generated
</span>
```

### Medium Risk Badge (Orange)
```jsx
<span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-300">
  ⚠ Medium Risk
</span>
```

### Low Risk Badge (Green)
```jsx
<span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700 dark:bg-green-900/20 dark:text-green-300">
  ✓ Low Risk
</span>
```

### High Risk Badge (Red)
```jsx
<span className="rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700 dark:bg-red-900/20 dark:text-red-300">
  ✗ High Risk
</span>
```

---

## Input Fields

### Glass Input
```jsx
<input
  type="text"
  placeholder="Enter text..."
  className="glass w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-slate-900 placeholder-slate-400 backdrop-blur-sm transition focus:border-primary focus:outline-none dark:border-white/10 dark:bg-black/10 dark:text-white dark:placeholder-slate-500"
/>
```

### Input with Label
```jsx
<div className="space-y-2">
  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
    Email Address
  </label>
  <input
    type="email"
    placeholder="you@example.com"
    className="glass w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-slate-900 placeholder-slate-400 backdrop-blur-sm transition focus:border-primary focus:outline-none dark:border-white/10 dark:bg-black/10 dark:text-white dark:placeholder-slate-500"
  />
</div>
```

### Password Input with Toggle
```jsx
const [showPassword, setShowPassword] = useState(false);

<div className="relative space-y-2">
  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
    Password
  </label>
  <input
    type={showPassword ? 'text' : 'password'}
    placeholder="Enter password..."
    className="glass w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-slate-900 placeholder-slate-400 backdrop-blur-sm transition focus:border-primary focus:outline-none dark:border-white/10 dark:bg-black/10 dark:text-white dark:placeholder-slate-500"
  />
  <button
    type="button"
    onClick={() => setShowPassword(!showPassword)}
    className="absolute right-3 top-10 text-slate-500 transition hover:text-slate-700 dark:hover:text-slate-300"
  >
    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
  </button>
</div>
```

---

## Headers & Typography

### Hero Title with Gradient
```jsx
<h1 className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-5xl font-bold text-transparent dark:from-secondary dark:via-accent dark:to-primary">
  Protect Sports Media with AI
</h1>
```

### Section Title
```jsx
<h2 className="text-3xl font-bold text-slate-900 dark:text-white">
  Activity Dashboard
</h2>
```

### Subtitle
```jsx
<p className="mt-2 text-slate-600 dark:text-slate-300">
  Review your analysis history and spot suspicious patterns.
</p>
```

### Label Text
```jsx
<p className="text-sm uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">
  ANALYSIS RESULT
</p>
```

---

## Loading & States

### Loading Spinner
```jsx
<div className="flex flex-col items-center justify-center gap-4">
  <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent" />
  <p className="text-slate-600 dark:text-slate-300">Loading...</p>
</div>
```

### Progress Bar
```jsx
<div className="h-2 w-full rounded-full bg-white/20 dark:bg-black/20">
  <div
    className="h-full rounded-full bg-gradient-to-r from-primary to-secondary transition-all duration-500 progress-bar"
    style={{ '--progress-width': '66%' } as React.CSSProperties}
  />
</div>
```

### Progress Bar with Label
```jsx
<div className="space-y-3">
  <div className="flex items-center justify-between text-sm">
    <span className="text-slate-600 dark:text-slate-300">Analyzing media with AI…</span>
    <span className="text-slate-500 dark:text-slate-400">2/3</span>
  </div>
  <div className="h-2 w-full rounded-full bg-white/20 dark:bg-black/20">
    <div
      className="h-full rounded-full bg-gradient-to-r from-primary to-secondary transition-all duration-500"
      style={{ width: '66%' }}
    />
  </div>
</div>
```

### Error Message
```jsx
<div className="flex items-center gap-2 rounded-xl bg-red-50 p-4 text-red-700 dark:bg-red-900/20 dark:text-red-400">
  <AlertCircle className="h-5 w-5 flex-shrink-0" />
  <p className="text-sm">Permission denied. Please check Firebase Storage rules.</p>
</div>
```

### Success Message
```jsx
<div className="flex items-center gap-2 rounded-xl bg-green-50 p-4 text-green-700 dark:bg-green-900/20 dark:text-green-400 animate-fade-in">
  <CheckCircle className="h-5 w-5 flex-shrink-0" />
  <p className="text-sm">Analysis complete! Redirecting to results...</p>
</div>
```

---

## Empty States

### Empty State with Icon
```jsx
<div className="glass rounded-3xl border border-white/20 border-dashed bg-white/10 p-12 shadow-glass backdrop-blur-xl dark:border-white/10 dark:bg-black/10">
  <div className="text-center space-y-4">
    <FileText className="h-12 w-12 mx-auto text-slate-400 dark:text-slate-600" />
    <p className="text-lg font-medium text-slate-900 dark:text-white">
      No analysis records found
    </p>
    <p className="text-sm text-slate-600 dark:text-slate-400">
      Start analyzing media to see results here.
    </p>
    <a href="/upload" className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-primary to-secondary px-6 py-3 text-sm font-semibold text-white transition-all hover:scale-105 hover:shadow-glow">
      Analyze Media
    </a>
  </div>
</div>
```

---

## Animated Content

### Fade-in Animation
```jsx
<div className="animate-fade-in">
  Content fades in on load
</div>
```

### Fade-in with Stagger
```jsx
<div className="space-y-3 animate-fade-in">
  {items.map((item, idx) => (
    <div key={idx} style={{ animationDelay: `${0.1 * idx}s` }}>
      {item}
    </div>
  ))}
</div>
```

### Slide-up Animation
```jsx
<div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
  Content slides up with delay
</div>
```

### Scale-in Animation
```jsx
<div className="animate-scale-in">
  Content scales in
</div>
```

---

## Feature Cards

### Feature Card with Icon
```jsx
<div className="glass group rounded-2xl border border-white/20 bg-white/10 p-6 shadow-glass backdrop-blur-xl transition-all hover:scale-105 hover:shadow-glow dark:border-white/10 dark:bg-black/10">
  <Shield className="h-8 w-8 text-primary transition-transform group-hover:scale-110" />
  <h3 className="mt-4 font-semibold text-slate-900 dark:text-white">Broadcast Integrity</h3>
  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Verify authenticity before broadcast</p>
</div>
```

---

## Navigation Elements

### Filter Button (Active)
```jsx
<button className="rounded-full bg-gradient-to-r from-primary to-secondary px-4 py-2 text-sm font-medium text-white shadow-glow scale-105">
  High Risk
</button>
```

### Filter Button (Inactive)
```jsx
<button className="rounded-full bg-white/20 px-4 py-2 text-sm font-medium text-slate-900 transition-all hover:bg-white/30 dark:bg-black/20 dark:text-white dark:hover:bg-black/30">
  Low Risk
</button>
```

---

## Dark Mode Template

```jsx
import { useEffect, useState } from 'react';

export default function Component() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('darkMode');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const shouldBeDark = saved ? JSON.parse(saved) : prefersDark;
    setIsDark(shouldBeDark);
    document.documentElement.classList.toggle('dark', shouldBeDark);
  }, []);

  const toggleDark = () => {
    const newDark = !isDark;
    setIsDark(newDark);
    document.documentElement.classList.toggle('dark', newDark);
    localStorage.setItem('darkMode', JSON.stringify(newDark));
  };

  return (
    <div className="text-slate-900 dark:text-white">
      Content
      <button onClick={toggleDark}>Toggle Dark Mode</button>
    </div>
  );
}
```

---

## Responsive Layout

### 2-Column Grid
```jsx
<div className="grid gap-6 lg:grid-cols-2">
  <div>Content Left</div>
  <div>Content Right</div>
</div>
```

### 3-Column Grid
```jsx
<div className="grid gap-6 sm:grid-cols-3">
  <div>Column 1</div>
  <div>Column 2</div>
  <div>Column 3</div>
</div>
```

### Flex Row with Wrap
```jsx
<div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
  <div>Left content</div>
  <div>Right content</div>
</div>
```

---

**Last Updated:** April 22, 2026  
**Version:** 1.0.0  
**All snippets tested and production-ready!** ✅
