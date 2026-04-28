# 🎬 Animation & Styling Quick Reference

## Available Animations

### Page Animations
```css
animate-fade-in           /* Fade in: 0.5s */
animate-fade-in-up        /* Fade + slide from bottom: 0.6s */
animate-slide-up          /* Slide up from bottom: 0.4s */
animate-slide-down        /* Slide down from top: 0.4s */
```

### Element Animations
```css
animate-scale-in          /* Scale 0.95 → 1: 0.3s */
animate-pulse-glow        /* Pulsing glow effect: 2s infinite */
animate-float             /* Floating motion: 6s infinite */
animate-shimmer           /* Loading shimmer: 2s infinite */
animate-bounce-dots       /* Bouncing dots: 1.4s infinite */
animate-count-up          /* Number count: 2.5s */
```

### How to Use

```tsx
// Page load animation
<div className="animate-fade-in-up">
  Content fades in and slides up
</div>

// Card reveal with stagger
<div 
  className="animate-slide-up"
  style={{ animationDelay: `${0.1 * index}s` }}
>
  Card slides up with delay
</div>

// Loading state
<div className="animate-spin">Loading...</div>
```

---

## Color System

### Primary Colors
```
Primary:      #7C3AED (Purple) - Main brand color
Secondary:    #4F46E5 (Indigo) - Accent color
Accent:       #06B6D4 (Cyan) - Highlights
```

### Status Colors
```
Success:      #10B981 (Green) - Positive/Authentic
Danger:       #EF4444 (Red) - Warning/AI Generated
Warning:      #F59E0B (Amber) - Caution
Info:         #3B82F6 (Blue) - Information
```

### Neutral Colors
```
Light bg:     #F8FAFC (Slate 50)
Light card:   #FFFFFF (White)
Dark bg:      #0F172A (Slate 950)
Dark card:    #1E293B (Slate 800)
```

---

## Utility Classes

### Shadows
```css
shadow-soft       /* Subtle shadow: 0 4px 6px rgba(...) */
shadow-glow       /* Glow effect: 0 0 20px rgba(124, 58, 237, 0.4) */
shadow-glow-sm    /* Small glow: 0 0 10px rgba(124, 58, 237, 0.2) */
```

### Transitions
```css
transition-all          /* All properties */
duration-300            /* 300ms */
duration-500            /* 500ms */
ease-out                /* Smooth ease-out */
cubic-bezier(0.4, 0, 0.2, 1)  /* Custom easing */
```

### Transform
```css
hover:scale-105         /* Hover: 105% scale */
active:scale-95         /* Click: 95% scale */
hover:translate-y-1     /* Hover: move up 1px */
```

### Blur & Backdrop
```css
backdrop-blur-xl        /* Blur: 20px */
backdrop-blur-2xl       /* Blur: 40px */
bg-white/80             /* 80% opacity white */
dark:bg-slate-900/80    /* Dark mode variant */
```

---

## Component Examples

### Button with Glow
```tsx
<button className="
  bg-gradient-to-r from-primary to-secondary
  px-6 py-3
  text-white font-semibold
  rounded-xl
  shadow-glow-sm
  transition-all duration-300
  hover:scale-105 hover:shadow-glow
  active:scale-95
">
  Click me
</button>
```

### Card with Hover
```tsx
<div className="
  rounded-2xl
  bg-white dark:bg-slate-800
  shadow-soft
  border border-slate-200 dark:border-slate-700
  p-6
  transition-all duration-300
  hover:scale-105 hover:shadow-lg hover:border-primary
">
  Content
</div>
```

### Animated List Item
```tsx
{items.map((item, idx) => (
  <div
    key={item.id}
    className="animate-fade-in"
    style={{ animationDelay: `${0.05 * idx}s` }}
  >
    {item.name}
  </div>
))}
```

### Loading Skeleton
```tsx
<div className="
  h-12 w-full
  rounded-lg
  bg-gradient-to-r from-slate-200 to-slate-300
  animate-shimmer
  dark:from-slate-700 dark:to-slate-800
">
</div>
```

### Dark Mode Toggle
```tsx
<button
  onClick={toggleDarkMode}
  className="
    rounded-lg
    bg-white/80 dark:bg-slate-800/80
    p-2.5
    shadow-soft backdrop-blur-xl
    transition-all duration-300
    hover:scale-110 hover:shadow-glow-sm
    dark:hover:shadow-glow
  "
>
  {isDark ? <Sun /> : <Moon />}
</button>
```

---

## Responsive Design

### Breakpoints
```
sm: 640px   - Mobile Large
md: 768px   - Tablet
lg: 1024px  - Desktop
xl: 1280px  - Wide Desktop
```

### Usage
```tsx
<div className="
  grid gap-4
  sm:grid-cols-2      /* 2 columns on mobile+ */
  lg:grid-cols-4      /* 4 columns on desktop */
">
  {items.map(item => <Card key={item.id} />)}
</div>
```

### Mobile Menu Example
```tsx
{mobileMenuOpen && (
  <div className="
    border-t border-white/10
    bg-white/80 dark:bg-slate-950/80
    md:hidden
    animate-slide-down
  ">
    {/* Mobile nav items */}
  </div>
)}
```

---

## Dark Mode Patterns

### Conditional Styling
```tsx
// Text color
className="text-slate-900 dark:text-white"

// Background
className="bg-white dark:bg-slate-800"

// Border
className="border-slate-200 dark:border-slate-700"

// With opacity
className="bg-white/80 dark:bg-black/20"
```

### Dark Mode Toggle
```tsx
// In DarkModeToggle.tsx
const applyDarkMode = (isDark: boolean) => {
  document.documentElement.classList.toggle('dark', isDark);
  document.body.style.backgroundColor = isDark ? '#0f172a' : '#f8fafc';
  document.body.style.transition = 'background-color 0.4s ease';
};
```

---

## Easing Functions

### Standard Easing
```css
ease-out        /* Cubic: (0.4, 0, 0.2, 1) */
ease-in         /* Cubic: (0.4, 0, 1, 1) */
ease-in-out     /* Cubic: (0.4, 0, 0.2, 1) */
```

### Custom Easing (in Tailwind)
```js
// tailwind.config.ts
transitionTimingFunction: {
  'expo-out': 'cubic-bezier(0.4, 0, 0.2, 1)',
  'ease-sine': 'cubic-bezier(0.4, 0, 0.6, 1)',
}
```

### Count-Up Animation
```js
// Cubic-bezier for smooth number animation
'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
```

---

## Performance Tips

### ✅ Do's
```css
/* Use these (GPU accelerated) */
transform: translate()  
transform: scale()      
opacity: 0.5            

/* For background transitions */
background-color        
border-color            
```

### ❌ Don'ts
```css
/* Avoid (cause repaints) */
width: 100px           
height: 100px          
left: 10px             
top: 10px              
```

### Media Query
```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## Testing Animations

### Browser DevTools
1. Open DevTools (F12)
2. Go to "Rendering" tab
3. Check "Paint flashing" to see repaints
4. Animations should be smooth (60 FPS)

### Accessibility Check
1. Settings → Accessibility
2. Enable "Reduce motion"
3. Animations should stop/minimize

### Mobile Testing
1. Use Chrome DevTools device emulation
2. Test on actual mobile devices
3. Check touch interactions smooth

---

## Common Patterns

### Staggered List Animation
```tsx
{items.map((item, idx) => (
  <div
    key={item.id}
    className="animate-slide-up"
    style={{ animationDelay: `${idx * 0.1}s` }}
  >
    {item.content}
  </div>
))}
```

### Hover Scale on Cards
```tsx
<div className="
  hover:scale-105
  transition-transform duration-300
  ease-out
">
  Card content
</div>
```

### Glow on Hover
```tsx
<button className="
  hover:shadow-glow
  transition-shadow duration-300
">
  Glowing button
</button>
```

### Smooth Page Transitions
```tsx
<div className="animate-fade-in-up">
  <h1>Page title</h1>
  {/* Content loads with animation */}
</div>
```

---

## Resources

- **Tailwind CSS**: https://tailwindcss.com/docs/animation
- **Framer Motion**: https://www.framer.com/motion/
- **Cubic Bezier**: https://cubic-bezier.com/
- **Easing Functions**: https://easings.net/

---

**Version**: 1.0  
**Last Updated**: April 27, 2026
