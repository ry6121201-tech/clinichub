# Design Brief

## Visual Direction
Clinical-modern professional healthcare interface. Teal-blue primary (trust, calm), sage-green secondary (balance), coral-orange accents (action). Medical clarity without sterility.

## Color Palette
| Token | OKLCH | Purpose |
|-------|-------|---------|
| Primary | 0.62 0.11 204 | Clinical authority, navigation |
| Secondary | 0.65 0.08 140 | Balance, supporting actions |
| Accent | 0.60 0.15 25 | CTAs, urgent actions, status |
| Success | 0.68 0.15 125 | Confirmed appointments, green badges |
| Warning | 0.68 0.18 50 | Pending review, amber badges |
| Destructive | 0.55 0.22 20 | Cancellations, deletions |
| Muted | 0.93 0.00 0 | Dividers, subtle backgrounds |
| Border | 0.89 0.00 0 | Section dividers |

## Typography
| Layer | Font | Usage | Scale |
|-------|------|-------|-------|
| Display | Satoshi | Headers, titles | 24–32px, 600–700w |
| Body | Figtree | Content, labels, lists | 14–16px, 400–600w |
| Mono | JetBrains Mono | Patient IDs, appointment codes | 12–13px, 400w |

## Structural Zones
| Zone | Treatment | Rationale |
|------|-----------|-----------|
| Header/Nav | bg-sidebar border-b, elevated text | Clear separation, navigation focus |
| Sidebar | bg-sidebar, border-r divider | Information hierarchy, consistent navigation |
| Content | Alternating bg-background / bg-muted-50 | Rhythm, visual breathing room |
| Cards | bg-card, shadow-subtle, border-border | Data grouping, hover states |
| Footer | border-t, text-muted-foreground | Minimal, contextual |

## Component Patterns
- **Status Badges**: Inline badges with semantic colors (success green, pending amber, destructive red)
- **Appointment Cards**: Card-based rows with time, patient, doctor, actions
- **Data Tables**: Card containers with hover state, hover-elevate animation
- **Buttons**: Primary (teal), secondary (sage), accent (coral), state-based opacity
- **Form Inputs**: Subtle border-input, focus: ring + shadow-subtle

## Motion & Interaction
- Transition smooth: `all 0.3s cubic-bezier(0.4, 0, 0.2, 1)`
- Hover states: Subtle shadow elevation, slight scale (1.01x) for cards
- Loading: Pulse animation on data fetch indicators
- Navigation: Slide transitions, 0.2s duration

## Differentiation
Medical dashboards typically render as dense spreadsheets. This design balances information density with breathing room — card-based layouts, strategic color accents on status indicators, patient-focused self-booking flow, and physician dashboards with availability editors.

## Clinical UI Patterns
- **Card-clinical**: Bordered card with subtle shadow, hover elevation
- **Appointment Slot**: Flexbox row with border, hover muted background, clickable
- **Status Badges**: Semantic colors (green/amber/red) with semantic text
- **Patient Badge**: Teal-tinted badge for patient identifiers
- **Data Labels**: Uppercase, muted, 0.75rem for density
- **Hover Elevate**: Smooth transition with 1.01x scale, elevated shadow

## Constraints
- Max 5 colors in use at once (primary, secondary, accent + neutral + semantic)
- All typography uses bundled fonts (Satoshi, Figtree, JetBrains Mono)
- No decorative gradients or ambient orbs — clarity over aesthetics
- Border radius: consistent 0.625rem (md), 0.375rem (sm) for input fields
- Minimum touch target: 44px for buttons, 48px for interactive elements
- Hover states: Shadow elevation + micro scale (1.01x) for tactile feedback
- Form inputs: Subtle border-input focus with ring + shadow-subtle
