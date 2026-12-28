# Exercise 4 — SmartParking admin dashboard

English translation of the [Swedish assignment](../assignment.pdf) for Frontend Development .NET, autumn 2026.

SmartParking needs a professional, responsive dashboard where garage staff can monitor occupancy, review recent transactions and manage reported faults. It must work on mobile and desktop and pass the Lighthouse accessibility test.

**Submission requirement** — Submit at least one version using Bootstrap 5 or Tailwind CSS. Implement both frameworks for an extra challenge.

## Level 1 requirements

### 1. Layout and navigation

- Place the sidebar on the left on desktop. Hide it or move it to the top on mobile.
- Build a responsive layout using Bootstrap’s `.container-fluid`, `.row` and `.col-*`, or Tailwind’s `flex` or `grid` with responsive utilities such as `md:w-1/4` and `md:flex-row`.
- Use `<nav>` for sidebar navigation, `<header>` for the top area and `<main>` for the main content.

### 2. Key figures

Place three cards side by side at the top of the dashboard and stack them on mobile.

| Card | Example | Presentation |
| --- | --- | --- |
| Revenue today | 4,500 kr | Daily total |
| Current occupancy | 87% | Percentage |
| Spaces with reported faults | 1 | Red badge with the count or “Action required” |

### 3. Recent parking sessions

Show the five most recent arrivals in a responsive table. Include registration number, check-in time, space number and status. Use a green badge for “Active” and a gray badge for “Completed”. Bootstrap examples include `.table`, `.table-striped` and `.table-hover`. Equivalent Tailwind utilities are also suitable.

### 4. Fault reports and repairs

List reported faults. Beside each report, add a red “Mark as fixed” or “Fix” button using, for example, `.btn .btn-danger` or `bg-red-700 text-white`.

Activating the button opens a dialog asking “Do you want to mark this space as repaired?” Include **Close** and **Confirm** buttons.

## Level 2 accessibility challenge

These criteria are additional to Level 1.

- Give every symbol-only icon or button a clear `aria-label`.
- Move keyboard focus into the dialog when it opens. If using Bootstrap, let its built-in modal manage focus.
- Run Lighthouse in Chrome DevTools and verify WCAG contrast between text, badges and backgrounds.

## Example dashboard

**SmartParking Admin** · Overview (Dashboard) · Camera views · Pricing settings

### Garage level A — Status

Revenue today **4,500 kr** · Current occupancy **87%** · Reported spaces **1 — Action required**

### Recent activity

| Registration | Check-in | Space | Status |
| --- | --- | --- | --- |
| ABC-123 | 14:22 | 04 | Active |
| XYZ-987 | 14:05 | 19 | Active |
| KML-442 | 13:58 | 12 | Completed |
| LZX-757 | 11:23 | 11 | Active |
| ULL-147 | 10:57 | 01 | Active |

### Current fault reports

Space 14 — Charging station out of order (short circuit). **Mark as fixed**

© 2026 SmartParking AB — Internal control
