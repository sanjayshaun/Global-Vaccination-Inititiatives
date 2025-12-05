# Global Vaccination Initiatives - Design Guidelines

## Design Approach
**Material Design-Inspired Data Application** - Optimized for data density, form interactions, and dashboard clarity. Healthcare applications require trust through clean information hierarchy and efficient workflows.

## Typography System
- **Headings**: Inter or Roboto font family
  - H1: 2.5rem (dashboard title)
  - H2: 2rem (section headers)
  - H3: 1.5rem (card titles, form sections)
  - H4: 1.25rem (table headers, subsections)
- **Body**: 1rem with 1.6 line-height for readability of data-heavy content
- **Data/Numbers**: Tabular figures (1.125rem, medium weight) for statistics
- **Labels**: 0.875rem, uppercase, tracking-wide for form labels and table headers

## Layout System
**Spacing Scale**: Tailwind units of 2, 4, 6, and 8 for consistent rhythm
- Component padding: p-6 or p-8
- Section margins: mb-6 or mb-8
- Card spacing: gap-6 in grids
- Form field spacing: space-y-4
- Inner element spacing: p-4

**Grid Structure**: 
- Main content: max-w-7xl mx-auto px-4
- Dashboard cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-4 for statistics
- Table views: Full-width with internal max-width constraints
- Forms: max-w-3xl for optimal completion

## Core Components

### Navigation
Top navigation bar with consistent height (h-16), containing logo, main sections (Dashboard, Campaigns, Data Entry, Reports), and user menu on right

### Dashboard Cards
Statistics cards displaying key metrics (Total Vaccinations, Active Campaigns, Coverage Rate, Recent Updates) with large numerical displays, trend indicators, and supporting labels. Card design with subtle elevation, rounded corners (rounded-lg), organized in responsive grid

### Data Tables
Sortable, filterable tables with:
- Sticky headers with subtle background treatment
- Row hover states for interactivity
- Alternating row treatment for readability
- Inline action buttons (edit, delete) aligned right
- Pagination controls at bottom
- Search and filter bar above table

### Forms
Multi-section forms with clear visual groupings:
- Fieldset borders or cards for section separation
- Single-column layout on mobile, two-column on desktop where logical
- Required field indicators
- Inline validation messages
- Helper text beneath inputs
- Primary action button (right-aligned) and secondary cancel (left)
- Generous vertical spacing between field groups

### Buttons
- Primary: Solid treatment with medium padding (px-6 py-3)
- Secondary: Outline style
- Danger: For delete operations
- Icon buttons: Square (p-2) for table actions
- Loading states with spinner

### Empty States
Friendly illustrations with centered messaging when tables/lists are empty, including primary CTA to add first item

## Page Layouts

### Dashboard
Header area with page title and date range selector, followed by 4-column stats grid, then 2-column layout (Recent Campaigns table | Quick Actions card)

### Campaign Management
Filter/search bar, data table with columns: Campaign Name, Region, Start Date, Doses Administered, Status, Actions. Floating action button for "New Campaign"

### Data Entry
Stepped form with progress indicator, organized in logical sections (Campaign Details → Location → Vaccination Data → Review)

## Images
**Dashboard Header**: Vaccination-related banner image (1200x300px) showing healthcare workers or vaccination sites - serves as visual context without overwhelming data
**Empty States**: Simple, friendly illustrations (not photos) for empty tables/lists
**No large hero image** - this is a functional application, not a marketing site

## Accessibility
- High contrast ratios for all text
- Focus indicators on all interactive elements
- ARIA labels for icon-only buttons
- Semantic HTML structure for tables and forms
- Keyboard navigation through all workflows