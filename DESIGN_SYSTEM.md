# 🎨 SportShield AI - Design System Reference

## Color Palette

### Primary Colors
- **Primary**: `#5D006E` (Deep Purple) - Main brand color
- **Secondary**: `#7C3AED` (Violet) - Accent and gradients  
- **Accent**: `#F59E0B` (Amber/Orange) - Highlights and calls-to-action

### Semantic Colors
- **Success**: `#10b981` (Green) - Authentic, passed checks
- **Warning**: `#f59e0b` (Orange) - Medium risk, caution
- **Error**: `#ef4444` (Red) - AI Generated, high risk
- **Info**: `#3b82f6` (Blue) - Information, neutral

### Neutral Colors
- **Surface Light**: `#F8F6FB` - Background color
- **Surface Dark**: `#1A1A1A` - Dark mode background
- **Text**: `#1F2937` (Slate 900) - Primary text
- **Text Light**: `#6B7280` (Slate 600) - Secondary text

---

## Typography

### Headings
```html
<!-- Hero Title (5-6xl, bold, gradient) -->
<h1 class="text-5xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
  Your Heading Here
</h1>

<!-- Section Title (3xl, bold) -->
<h2 class="text-3xl font-bold text-slate-900 dark:text-white">
  Section Title
</h2>

<!-- Subsection (xl, semibold) -->
<h3 class="text-xl font-semibold text-slate-900 dark:text-white">
  Subsection
</h3>
```

### Body Text
```html
<!-- Regular body (base, regular) -->
<p class="text-base text-slate-600 dark:text-slate-300">
  Regular text content
</p>

<!-- Small text (sm, regular) -->
<p class="text-sm text-slate-500 dark:text-slate-400">
  Small supporting text
</p>

<!-- Label text (xs, uppercase, tracking) -->
<p class="text-xs uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">
  LABEL
</p>
```

---

## Component Patterns

### Glass Card
```html
<div class="glass rounded-2xl border border-white/20 bg-white/10 p-6 shadow-glass backdrop-blur-xl dark:border-white/10 dark:bg-black/10">
  <!-- Content -->
</div>
```

### Gradient Button
```html
<button class="rounded-2xl bg-gradient-to-r from-primary to-secondary px-6 py-3 text-sm font-semibold text-white transition-all hover:scale-105 hover:shadow-glow">
  Button Text
</button>
```

### Status Badge
```html
<!-- Success (Green) -->
<span class="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700 dark:bg-green-900/20 dark:text-green-300">
  Authentic
</span>

<!-- Warning (Orange) -->
<span class="rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-300">
  Medium Risk
</span>

<!-- Error (Red) -->
<span class="rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700 dark:bg-red-900/20 dark:text-red-300">
  High Risk
</span>
```

### Input Field
```html
<div class="glass rounded-2xl border border-white/20 bg-white/10 px-4 py-3 backdrop-blur-sm dark:border-white/10 dark:bg-black/10">
  <input class="w-full bg-transparent text-slate-900 placeholder-slate-400 focus:outline-none dark:text-white dark:placeholder-slate-500" />
</div>
```

---

## Animations

### Fade In
```css
@keyframes fadeIn {
  0% { opacity: 0; }
  100% { opacity: 1; }
}

.animate-fade-in {
  animation: fadeIn 0.5s ease-in-out;
}
```

### Slide Up
```css
@keyframes slideUp {
  0% {
    transform: translateY(20px);
    opacity: 0;
  }
  100% {
    transform: translateY(0);
    opacity: 1;
  }
}

.animate-slide-up {
  animation: slideUp 0.3s ease-out;
}
```

### Scale In
```css
@keyframes scaleIn {
  0% {
    transform: scale(0.95);
    opacity: 0;
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}

.animate-scale-in {
  animation: scaleIn 0.2s ease-out;
}
```

### Bouncing Dots
```html
<div className="flex space-x-1">
  <div className="h-2 w-2 animate-bounce-dots rounded-full bg-white" style={{ animationDelay: '0ms' }} />
  <div className="h-2 w-2 animate-bounce-dots rounded-full bg-white" style={{ animationDelay: '150ms' }} />
  <div className="h-2 w-2 animate-bounce-dots rounded-full bg-white" style={{ animationDelay: '300ms' }} />
</div>
```

---

## Spacing System

### Padding
```
p-2   = 8px
p-3   = 12px
p-4   = 16px
p-6   = 24px (cards)
p-8   = 32px (sections)
p-12  = 48px (containers)
```

### Margins
```
m-2 = 8px
m-3 = 12px
m-4 = 16px
m-6 = 24px
m-8 = 32px
```

### Gaps
```
gap-2 = 8px
gap-3 = 12px
gap-4 = 16px
gap-6 = 24px
gap-8 = 32px
```

---

## Border Radius

```
rounded-xl   = 8px   (small elements)
rounded-2xl  = 16px  (cards, buttons)
rounded-3xl  = 24px  (large containers)
rounded-[28px] = 28px (premium cards)
rounded-full = 9999px (circles)
```

---

## Shadows

```css
/* Soft shadow (default card) */
box-shadow: 0 18px 45px rgba(93, 0, 110, 0.08);

/* Glass shadow (glassmorphism) */
box-shadow: 0 8px 32px rgba(31, 38, 135, 0.37);

/* Glow shadow (hover states) */
box-shadow: 0 0 20px rgba(93, 0, 110, 0.3);

/* Normal shadow */
box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
```

---

## Dark Mode Classes

```html
<!-- Light mode only -->
<div class="text-slate-900">Light text</div>

<!-- Dark mode variant -->
<div class="text-slate-900 dark:text-white">Adapts to theme</div>

<!-- Dark glass card -->
<div class="glass dark:border-white/10 dark:bg-black/10">
  <!-- Content -->
</div>

<!-- Dark gradient -->
<div class="bg-gradient-to-r from-primary dark:from-secondary">
  <!-- Content -->
</div>
```

---

## Hover & Active States

### Button Hover
```html
<button class="transition-all hover:scale-105 hover:shadow-glow active:scale-95">
  Hover me
</button>
```

### Card Hover
```html
<div class="transition-all hover:scale-[1.02] hover:shadow-glow">
  Hover card
</div>
```

### Link Hover
```html
<a class="text-primary transition hover:text-secondary dark:text-secondary dark:hover:text-accent">
  Link
</a>
```

---

## Progress Bar Pattern

```html
<div className="h-2 w-full rounded-full bg-white/20 dark:bg-black/20">
  <div
    className="h-full rounded-full bg-gradient-to-r from-primary to-secondary transition-all duration-500"
    style={{ width: `${progress}%` }}
  />
</div>
```

---

## Confidence Circle Pattern

```html
<div
  className="h-32 w-32 rounded-full confidence-circle"
  style={{ '--confidence-angle': `${(confidence / 100) * 360}deg` }}
/>
```

---

## Empty State Pattern

```html
<div class="rounded-3xl border border-white/20 border-dashed bg-white/10 p-12 text-center">
  <Icon className="mx-auto h-12 w-12 text-slate-400" />
  <p class="mt-4 text-lg font-medium text-slate-900 dark:text-white">
    No results found
  </p>
  <p class="text-sm text-slate-600 dark:text-slate-400">
    Start by uploading media to analyze
  </p>
</div>
```

---

## Usage Examples

### Creating a New Card Component
```tsx
export default function MyCard() {
  return (
    <div className="glass rounded-2xl border border-white/20 bg-white/10 p-6 shadow-glass backdrop-blur-xl transition-all hover:scale-105 hover:shadow-glow dark:border-white/10 dark:bg-black/10">
      <h3 className="font-semibold text-slate-900 dark:text-white">Title</h3>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Content</p>
    </div>
  );
}
```

### Creating a New Button
```tsx
<button className="rounded-2xl bg-gradient-to-r from-primary to-secondary px-6 py-3 text-sm font-semibold text-white transition-all hover:scale-105 hover:shadow-glow disabled:opacity-50 disabled:hover:scale-100">
  Click me
</button>
```

### Creating Animated Content
```tsx
<div className="animate-fade-in">
  Content fades in
</div>

<div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
  Content slides up with delay
</div>
```

---

## Design Checklist

- [ ] Use `glass` class for card backgrounds
- [ ] Add `dark:` prefix for dark mode support
- [ ] Include `transition-all` for smooth effects
- [ ] Use gradient text for headings
- [ ] Add `hover:scale-105` or `hover:scale-[1.02]` for interactivity
- [ ] Include `shadow-glow` on hover for primary actions
- [ ] Use semantic colors (success, warning, error, info)
- [ ] Apply rounded corners (minimum 16px)
- [ ] Include animations for page loads and interactions
- [ ] Test both light and dark modes

---

**Last Updated:** April 22, 2026  
**Version:** 1.0.0  
**Status:** Active & Deployed
