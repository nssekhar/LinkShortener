# URL Shortener Design Guidelines

## Design Approach
**System-Based Design** using Linear-inspired principles for a clean, functional dashboard experience optimized for productivity and data clarity.

## Core Design Principles
1. **Clarity First**: Clean typography and generous spacing prioritize readability
2. **Data-Centric**: Table and stat displays are the visual focus
3. **Functional Efficiency**: Every element serves a clear purpose
4. **Professional Minimalism**: Refined aesthetic without unnecessary decoration

---

## Typography
- **Primary Font**: Inter (Google Fonts) for UI elements, tables, and forms
- **Monospace Font**: JetBrains Mono for codes and URLs
- **Scale**:
  - Page titles: text-2xl font-semibold
  - Section headers: text-lg font-medium
  - Body text: text-sm
  - Table data: text-sm
  - Short codes: text-sm font-mono
  - Small labels/metadata: text-xs text-gray-500

---

## Layout System
**Spacing Primitives**: Use Tailwind units of 2, 4, 6, and 8 consistently
- Component padding: p-4 or p-6
- Section spacing: space-y-6 or space-y-8
- Form field gaps: gap-4
- Table cell padding: px-4 py-3

**Container Strategy**:
- Max width: max-w-6xl mx-auto
- Page padding: px-4 md:px-6 lg:px-8
- Vertical rhythm: py-8 for page content

---

## Component Library

### Navigation Header
- Fixed top bar with subtle bottom border
- Left: Logo/brand name ("LinkShort" or similar)
- Right: Navigation links (Dashboard, Health)
- Height: h-16
- Layout: flex items-center justify-between

### Dashboard Table
- Full-width responsive table with hover states on rows
- Columns: Short Code (mono font) | Target URL (truncated with ellipsis) | Clicks (right-aligned) | Last Clicked | Actions
- Copy button next to each URL (icon with tooltip)
- Action buttons: small, ghost-style with icons
- Empty state: centered message with illustration placeholder
- Rows alternate subtle background on hover

### Stats Page
- Hero-style stat card at top showing:
  - Large click count (text-4xl font-bold)
  - Short code (text-lg font-mono)
  - Target URL (text-sm, truncated)
  - Created date, Last clicked
- Grid layout: grid-cols-2 md:grid-cols-4 gap-4 for key metrics
- Click timeline or graph placeholder section below

### Forms (Add Link)
- Card-based form with border
- Stacked input fields with labels above
- Input styling: border, rounded-lg, focus ring
- Custom code input: optional toggle/checkbox to show field
- Validation: inline error text-sm text-red-500 below fields
- Submit button: full-width on mobile, auto-width on desktop
- Success message: green toast notification top-right
- Loading state: disabled button with spinner icon

### Buttons
- Primary: solid background, medium weight text
- Secondary/Ghost: transparent background, border
- Danger (delete): red variant
- Icon buttons: square, centered icon
- States: hover opacity-90, active scale-95
- Sizes: text-sm px-4 py-2 (default), text-xs px-3 py-1.5 (small)

### Status Indicators
- Chips/badges for metadata (e.g., "Active", click counts)
- Rounded-full px-3 py-1 text-xs
- Color-coded: green for active, gray for stats

### Empty States
- Centered vertically in container
- Icon placeholder (heroicons outline)
- Headline text-lg font-medium
- Descriptive text text-sm text-gray-500
- Primary action button

### Loading States
- Skeleton loaders for table rows (animate-pulse)
- Spinner for async actions (inline with button)
- Disabled form states with opacity-50

---

## Page-Specific Layouts

### Dashboard (/)
- Header navigation bar
- Page title "Dashboard" with "Add Link" button aligned right
- Form card for adding links (collapsible or modal)
- Table section below with search/filter input above table
- Footer with health status indicator

### Stats Page (/code/:code)
- Back button to dashboard
- Large stat card hero section
- Metrics grid below
- URL preview card
- Delete link button at bottom (danger style)

### Health Check (/healthz)
- Simple centered card
- System status indicators
- Uptime display
- Version info
- Green/red status badges

---

## Responsive Behavior
- **Mobile (< 768px)**: Stack all columns, full-width buttons, simplified table (cards instead)
- **Tablet (768-1024px)**: 2-column stats grid, compact table
- **Desktop (> 1024px)**: Full table, 4-column stats grid

---

## Animations
Use sparingly - only for:
- Button hover/active states (opacity/scale transitions)
- Toast notifications (slide-in from top-right)
- Loading spinners
- Skeleton pulse for loading states

**No** scroll animations, parallax, or decorative effects.

---

## Icons
**Library**: Heroicons (outline for most UI, solid for filled states)
- Copy: DocumentDuplicateIcon
- Delete: TrashIcon
- External link: ArrowTopRightOnSquareIcon
- Stats: ChartBarIcon
- Add: PlusIcon
- Check: CheckCircleIcon (success)
- Error: XCircleIcon (errors)

---

## Images
**No hero images** - this is a utility application focused on data and functionality. All visual hierarchy comes from typography, spacing, and component design.