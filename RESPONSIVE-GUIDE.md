# Responsive Breakpoints Guide

## Tailwind CSS Breakpoints Used

```
Mobile First Approach:
├── Base (default)    : 0px - 639px    (mobile)
├── sm:              : 640px - 767px   (large mobile)
├── md:              : 768px - 1023px  (tablet)
├── lg:              : 1024px - 1279px (small desktop)
└── xl:              : 1280px+         (large desktop)
```

## Component Responsive Behavior

### Navigation Header
- **Mobile**: Hamburger menu, stacked layout
- **Desktop**: Horizontal navigation links

### Hero Section
```
Heading Size:
Mobile:  text-3xl (30px)
sm:      text-4xl (36px)
md:      text-5xl (48px)
lg:      text-6xl (60px)
xl:      text-7xl (72px)

Stats Layout:
All:     grid-cols-3 (always 3 columns)
Gaps:    gap-3 (mobile) → gap-6 (sm+)
```

### About Section
```
Grid:
Mobile:  1 column (stacked)
lg:      2 columns (side-by-side)

Image + Story layout
```

### Services Section
```
Grid:
Mobile:  1 column
md:      2 columns
lg:      3 columns

Card Padding:
Mobile:  p-6
md:      p-8
```

### Testimonials Section
```
Grid:
Mobile:  1 column
md:      2 columns
lg:      3 columns

Stats:
Mobile:  2 columns (2x2)
md:      4 columns (1x4)
```

### Contact Section
```
Form + Map Layout:
Mobile:  Stacked (1 column)
lg:      Side-by-side (2 columns)
```

## Typography Scale

```css
/* Mobile First */
text-base     : 16px
text-lg       : 18px
text-xl       : 20px
text-2xl      : 24px
text-3xl      : 30px

/* Tablet+ (md:) */
md:text-xl    : 20px
md:text-2xl   : 24px
md:text-4xl   : 36px
md:text-5xl   : 48px

/* Desktop+ (lg:) */
lg:text-5xl   : 48px
lg:text-6xl   : 60px
lg:text-7xl   : 72px
```

## Spacing System

```css
/* Padding (Sections) */
py-16        : 4rem (64px) mobile
md:py-20     : 5rem (80px) desktop

/* Margins (Section Headers) */
mb-12        : 3rem (48px) mobile
md:mb-16     : 4rem (64px) desktop

/* Gaps (Grids) */
gap-3        : 0.75rem (12px)
gap-6        : 1.5rem (24px)
gap-8        : 2rem (32px)
md:gap-8     : 2rem (32px)
md:gap-12    : 3rem (48px)
```

## Common Patterns

### Container
```tsx
<div className="container mx-auto px-4 sm:px-6 lg:px-8">
  {/* Centers content with responsive padding */}
</div>
```

### Responsive Grid
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
  {/* 1 col → 2 cols → 3 cols */}
</div>
```

### Responsive Text
```tsx
<h1 className="text-3xl md:text-4xl lg:text-5xl">
  {/* Grows with screen size */}
</h1>
```

### Responsive Padding
```tsx
<div className="p-6 sm:p-8 md:p-12">
  {/* More padding on larger screens */}
</div>
```

## Mobile-Specific Optimizations

1. **Smaller touch targets expanded**: Minimum 44x44px
2. **Text size never below 14px** for readability
3. **Hidden decorative elements** on mobile (blob animations)
4. **Optimized image sizes** for mobile bandwidth
5. **Stacked layouts** for narrow screens
6. **Reduced animations** on mobile for performance

## Testing Devices

### Common Mobile Sizes
- iPhone SE: 375x667
- iPhone 12/13: 390x844
- iPhone 14 Pro Max: 430x932
- Samsung Galaxy S21: 360x800
- iPad: 768x1024
- iPad Pro: 1024x1366

### Desktop Sizes
- Laptop: 1366x768
- Desktop: 1920x1080
- Large Desktop: 2560x1440

## CSS Prevention Techniques

```css
/* Prevent horizontal scroll */
html, body {
  max-width: 100%;
  overflow-x: hidden;
}

/* Box sizing */
* {
  box-sizing: border-box;
}

/* Smooth scrolling */
html {
  scroll-behavior: smooth;
}
```

## GSAP Animation Breakpoints

All animations work across all screen sizes, but:
- **Mobile**: Reduced motion option respected
- **Desktop**: Full animation effects
- **Performance**: Animations disabled on very old devices
