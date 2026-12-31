# Design System for Research Website

## typography
- Font family: Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif
- Base font size: 16px
- Line height: 1.5
- Heading scale: 
  - h1: 2rem, 700
  - h2: 1.75rem, 600
  - h3: 1.5rem, 600
  - h4: 1.25rem, 600
  - h5: 1.1rem, 600
  - h6: 1rem, 600

## spacing
- Unit: 4px (base)
- Scale: 4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px
- Margin/padding utilities use this scale

## colors
- Primary: #1a1a2e (dark navy)
- Secondary: #16213e
- Accent: #e94560 (vermillion)
- Success: #38bdf8 (sky)
- Warning: #f6e05e (yellow)
- Error: #f87171 (rose)
- Neutral 50: #f8f9fa
- Neutral 100: #f1f5f8
- Neutral 200: #e2e8f0
- Neutral 300: #cbd5e1
- Neutral 400: #94a3b8
- Neutral 500: #64748b
- Neutral 600: #475569
- Neutral 700: #334155
- Neutral 800: #1e293b
- Neutral 900: #0f172a

## border radius
- sm: 0.125rem
- md: 0.25rem
- lg: 0.5rem
- full: 9999px

## shadows
- sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05)
- md: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)
- lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)

## breakpoints
- xs: 0px (phone)
- md: 768px (tablet)
- lg: 1024px (desktop)
- xl: 1280px (large desktop)
- 2xl: 1536px (extra large)

## responsive utilities
- `max-w-sm`: max-width: 640px
- `max-w-md`: max-width: 768px
- `max-w-lg`: max-width: 1024px
- `max-w-xl`: max-width: 1280px
- `max-w-2xl`: max-width: 1536px

## focus ring
- `focus-visible`: outline-2 outline-offset-2 outline-primary-500
- `focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2`

## accessibility
- Contrast minimum: 4.5:1 for normal text, 3:1 for large text
- Focus visible: must be clearly visible
- Color must not be the only means of conveying information
- ARIA labels for interactive elements

## component variants
- Buttons: primary, secondary, ghost, danger, link
- Inputs: default, outline, filled, disabled
- Cards: default, elevated, bordered
- Modals: default, small, large, fullscreen
- Tabs: default, justified
- Nav: default, tabs, pills

## dark mode
- `dark` class on html element
- `prefers-color-scheme: dark` media query
- Invert colors for dark mode while preserving readability
- Custom color palette for dark mode

## animation
- Duration: 150ms, 200ms, 300ms, 500ms
- Easing: ease-out, ease-in, ease-in-out, cubic-bezier(0.4, 0, 0.2, 1)
- Transitions: all, colors, shadows, transforms

## states
- Hover: transition property, background color change
- Active: transition property, transform scale(0.98)
- Disabled: opacity-50 cursor-not-allowed
- Loading: spinner animation, disabled cursor
