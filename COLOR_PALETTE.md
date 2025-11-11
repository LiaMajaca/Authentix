# VeriChain Color Palette Reference

## Quick Color Guide

### Core Colors Used

#### Primary - Cyan/Blue Family
```
Cyan-50:     #f0fdfa    (light backgrounds)
Cyan-100:    #ccfbf1
Cyan-200:    #99f6e4
Cyan-300:    #5eead4
Cyan-400:    #2dd4bf    (medium highlights)
Cyan-500:    #06b6d4    (primary action)
Cyan-600:    #0891b2    (hover states)

Blue-50:     #f0f9ff    (light backgrounds)
Blue-100:    #e0f2fe
Blue-300:    #7dd3fc    (text accents)
Blue-500:    #0ea5e9    (primary interactive)
Blue-600:    #0284c7    (darker interactive)
Blue-700:    #0369a1    (text)
```

#### Secondary - Emerald/Teal (Success)
```
Emerald-50:  #f0fdf4    (background)
Emerald-100: #dcfce7
Emerald-200: #bbf7d0    (light highlight)
Emerald-300: #86efac
Emerald-400: #4ade80
Emerald-500: #22c55e    (medium)
Emerald-600: #16a34a
Emerald-700: #15803d    (dark)

Teal-50:     #f0fdfa
Teal-100:    #ccfbf1
Teal-200:    #99f6e4
Teal-500:    #14b8a6
Teal-600:    #0d9488
```

#### Accent - Purple/Violet
```
Purple-50:   #faf5ff    (background)
Purple-100:  #f3e8ff
Purple-200:  #e9d5ff
Purple-300:  #d8b4fe    (light)
Purple-400:  #c084fc    (medium)
Purple-500:  #a855f7
Purple-600:  #9333ea    (darker)
Purple-700:  #7e22ce
```

#### Warm - Orange/Rose
```
Orange-50:   #fff7ed
Orange-100:  #ffedd5
Orange-200:  #fed7aa
Orange-300:  #fdba74
Orange-600:  #ea580c

Rose-50:     #fff5f7
Rose-100:    #ffe4e8
Rose-200:    #fecdd3
Rose-300:    #fbcfe8
Rose-600:    #e11d48
```

#### Neutrals - Slate/Gray
```
Slate-50:    #f8fafc    (light bg)
Slate-100:   #f1f5f9
Slate-200:   #e2e8f0    (borders)
Slate-600:   #475569    (text)
Slate-700:   #334155    (dark text)
Slate-800:   #1e293b    (darker text)
Slate-900:   #0f172a    (darkest text)
```

## Gradient Combinations

### Recommended Gradients

**Primary Action Button:**
```
bg-gradient-to-r from-cyan-500 to-blue-600
hover:from-cyan-400 hover:to-blue-500
```

**Success/Verified:**
```
bg-gradient-to-r from-emerald-400 to-teal-500
```

**Dark Section Background:**
```
bg-gradient-to-br from-slate-900 via-indigo-900 to-purple-900
```

**Light Section Background:**
```
bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50
```

**Card Background:**
```
bg-gradient-to-br from-white to-blue-50
```

## Shadow Effects (Glow)

### Cyan Glow
```css
shadow-lg shadow-cyan-500/20
hover:shadow-xl hover:shadow-cyan-400/60
```

### Blue Glow
```css
shadow-lg shadow-blue-500/20
hover:shadow-xl hover:shadow-blue-400/30
```

### Green Glow (Success)
```css
shadow-lg shadow-emerald-400/50
```

## Typography Colors

### Headings (Gradient Text)
```
bg-gradient-to-r from-slate-900 via-blue-700 to-indigo-700
bg-clip-text text-transparent
```

### Primary Text
```
text-slate-800 or text-slate-900
```

### Secondary Text
```
text-slate-600
```

### Accent Text
```
text-cyan-600 or text-cyan-700
```

## Component-Specific Colors

### Navigation Bar
- Background: `from-slate-900 via-indigo-900 to-purple-900`
- Logo Icon Box: `from-cyan-400 to-blue-500`
- Logo Text: gradient cyan → purple
- Button: `from-cyan-500 to-blue-600`

### Hero Section
- Background: `from-slate-50 via-blue-50 to-indigo-50`
- Heading: gradient slate → blue → indigo
- Button: `from-cyan-500 to-blue-600` with cyan glow
- Shield Icon: `from-emerald-400 to-teal-500`

### Dashboard Cards
- **Trust Score**: Cyan-blue gradient
- **Fraud Flags**: Emerald-teal gradient
- **VTT Tokens**: Purple-violet gradient
- **Conversion Rate**: Rose-orange gradient

### Status Badges
- **Verified**: Emerald background with border
- **Pending**: Amber/orange background
- **Failed**: Red/rose background

### Form Elements
- Input Border (normal): `border-slate-200`
- Input Border (focus): `focus:border-cyan-400`
- Input Focus Ring: `focus:ring-cyan-400`

## Border Colors

### Primary Borders
```
border-cyan-300 (main)
border-cyan-200/50 (subtle)
```

### Card Borders
```
border-blue-200/50
```

### Emphasis Borders
```
border-emerald-300 (success)
border-orange-300 (warning)
```

## Animation Colors

### Pulse Effect
- Color: `bg-emerald-500` (for checkmarks)
- Color: `bg-cyan-500` (for active states)

### Gradient Blob Animation
- Background: `from-cyan-400 to-blue-500` 
- Opacity: `opacity-20 animate-pulse`

## Dark Mode Ready

The color scheme is designed to scale to a dark mode variant:

**Dark Mode Primary Backgrounds:**
- `from-slate-900 via-indigo-900 to-slate-900`

**Dark Mode Cards:**
- `from-slate-800 to-indigo-900`

**Dark Mode Text:**
- Light text: `text-cyan-300` or `text-blue-300`

## Accessibility Notes

All color combinations maintain:
- ✓ WCAG AA contrast ratios for text
- ✓ Visual hierarchy through color and weight
- ✓ Non-color only indicators (icons, badges, text)
- ✓ Clear focus states for keyboard navigation

## Implementation Tips

1. **Always use gradient combinations** for modern look
2. **Add shadow glows** to interactive elements
3. **Use color-coded badges** for status information
4. **Maintain contrast** with darker text on light backgrounds
5. **Animate on hover** with subtle transitions
6. **Use opacity variants** (e.g., `/20`, `/50`) for subtle effects
7. **Border colors** should be 2-3 shades lighter than fill colors

---

For more details, see `UI_REDESIGN_SUMMARY.md`
