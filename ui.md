# School Management System — Detailed UI Design

## 1. Design Principles
- Clarity first: prioritize legibility, hierarchy, and predictability.
- Consistency across modules: one design system, shared components.
- Accessibility by default: meet WCAG 2.1 AA; support keyboard use and screen readers.
- Responsiveness: optimize for mobile, tablet, and desktop with fluid layouts.
- Performance-aware: avoid excessive re-renders, use skeletons, and lazy-load heavy UI.

## 2. Design System

### 2.1 Color Palette
- Primary: `#2563EB` (Blue)
- Secondary: `#7C3AED` (Purple)
- Success: `#10B981` (Green)
- Warning: `#F59E0B` (Amber)
- Danger: `#EF4444` (Red)
- Neutral: `#6B7280` (Gray)
- Background: `#F9FAFB` (Light Gray)
- Surface: `#FFFFFF` (White)
- Focus Ring: `#93C5FD` (Light Blue)
- Chart Colors: categorical set derived from primary/secondary + neutrals

### 2.2 Typography
- Headings: Inter, Poppins (600–700)
- Body: Inter, Roboto (400–500)
- Code: JetBrains Mono
- Base size: 16px (responsive scale)
- Headings scale: H1 32px, H2 24px, H3 20px, H4 18px
- Line-height: 1.4–1.6 depending on text density

### 2.3 Spacing & Sizing
- Spacing: `xs 4` / `sm 8` / `md 16` / `lg 24` / `xl 32` / `2xl 48`
- Container width: max `1280px` desktop, `960px` tablet, fluid mobile
- Border radius: `4px` (inputs), `8px` (cards), `9999px` (pills)
- Shadows: subtle elevation for interactive surfaces; avoid heavy drop shadows

### 2.4 Grid & Breakpoints
- Grid: 12-column on desktop; 8-column tablet; 4-column mobile
- Breakpoints: `sm 640px` / `md 768px` / `lg 1024px` / `xl 1280px`
- Content density adapts: tables collapse to cards below `md`

### 2.5 Iconography & Imagery
- Icons: simple stroked icons with 1.5–2px stroke; consistent sizing (16/20/24)
- Avatars: circle or rounded; initials fallback; support status badges
- Images: responsive, lazy-loaded, with placeholders

### 2.6 Motion
- Duration: 150–250ms standard, 300ms for large transitions
- Easing: standard `ease-in-out`; reduce motion option for accessibility
- Use motion to confirm actions (snackbars), not to distract

### 2.7 Theming & Modes
- Light mode default; dark mode supported (inverts surfaces, maintains contrast)
- RTL support for language switch; mirrored layout for sidebar and breadcrumbs
- Language selector persistent in header; remember preference

### 2.8 Accessibility
- Color contrast ≥ 4.5:1 for text, 3:1 for large text and icons
- Focus visible on interactive elements; skip-to-content in header
- Keyboard navigation: tab order logical; `Enter` submits, `Esc` closes modals
- Labels and helper text for all inputs; ARIA roles for components

## 3. Global Layout & Navigation

### 3.1 App Shell
- Header (64px): logo, school name, global search, notifications, user menu, settings
- Sidebar (240px): module navigation with icons, collapsible groups, role-aware items
- Content: responsive grid; breadcrumbs at top; page title and action bar
- Footer: version info, copyright, links (privacy, terms)

### 3.2 Navigation Patterns
- Primary navigation: sidebar modules (Dashboard, SIS, Attendance, Academics, Exams, Timetable, Fees, Library, Transport, Communication, HR, Hostel, Inventory, Reports, LMS, Settings)
- Secondary navigation: in-page tabs (e.g., SIS → Students / Admissions / Classes / Sections)
- Tertiary navigation: breadcrumbs (`Home / Module / Subpage`) with links
- Search: global omnibox for entities (students, staff, books, routes); typeahead suggestions

### 3.3 Header Actions
- Notifications: grouped by type (alerts, reminders, messages) with filters
- User menu: profile, preferences (theme, language), change password, sign out
- Quick actions: contextual, role-sensitive shortcuts (e.g., “Add Student” for admins)

## 4. Core Components

### 4.1 Forms
- Inputs: text, email, number, password (toggle visibility), textarea
- Selects: single/multi, searchable; chips for selected items
- Date/Time: pickers with localization; range selection for reports
- Toggles: switches, checkboxes, radio groups; clear states and labels
- Upload: drag-and-drop, progress, validation (type/size), previews for images
- Validation: inline on blur; summary at top for multi-step forms; clear error messages
- Helper text: guidance for complex fields; tooltips for inline explanations

### 4.2 Buttons
- Variants: primary, secondary, outline, ghost, destructive
- Sizes: sm, md, lg; icons alone or with text
- Loading: spinner within button; disables during async

### 4.3 Data Display
- Tables: sortable columns, sticky header, zebra rows, responsive collapse to cards
- Pagination: server-driven; sizes `10/25/50/100`; infinite scroll optional for lists
- Filters: side drawer or toolbar; combinable; reset and apply actions
- Cards: summary widgets with icon, metric, trend; clickable for drill-down
- Tags/Badges: status indicators (e.g., `Pending`, `Approved`, `Defaulter`)
- Tooltips: concise; avoid long text
- Empty states: illustration + message + primary action
- Skeletons: for lists, charts, and forms; avoid content shift

### 4.4 Overlays
- Modals: confirm destructive actions; forms in modals for quick tasks
- Drawers: right-side for filters/details; non-blocking read
- Toasts/Snackbars: success, info, warning, error; auto-dismiss with manual close

### 4.5 Charts
- Types: line (trends), bar (comparisons), pie/donut (distribution), area (cumulative)
- Legends and tooltips: responsive; accessible descriptions
- Colors: consistent palette; limit slices to maintain readability

## 5. Page Templates

### 5.1 Authentication
- Login: centered card (max 400px); logo; username/email + password; remember-me; forgot password; language selector; optional social login; gradient/background image overlay
- Forgot Password: email input; confirmation message; back to login
- Reset Password: new + confirm; strength meter; success state
- MFA (optional): code input; backup codes; device trust option

### 5.2 Dashboard
- KPIs: attendance rate, fee collection status, upcoming exams, library circulation, transport status
- Widgets: quick links, announcements, recent messages, events calendar
- Charts: performance trends, fee defaulters, grade distribution
- Personalization: role-driven widgets (e.g., teacher timetable)

### 5.3 User Management
- Users List: table with filters (role, status), bulk actions (activate/deactivate, import/export), add user
- User Profile: tabs (Details, Activity, Roles & Permissions, Security)
- Audit Logs: timeline view; filters by module/action; export

### 5.4 SIS
- Students: list with search (admission no., name), filters (class, section, status), bulk actions; profile view with contact, medical, academics
- Admissions: application form; review queue; status transitions (pending/approved/rejected)
- Classes & Sections: manager with capacity, room assignment, class teacher; drag-and-drop section assignments
- Parent Mapping: link/unlink guardians; set primary contact

### 5.5 Attendance
- Daily Marking: class/section selector; roster grid with present/absent/late/leave; quick actions; face recognition entry point
- Period-wise: timetable-aware marking; class period selector; summary stats
- Reports: date range; export; anomalies; notifications to guardians
- Leave Applications: submission form; approval workflow; history

### 5.6 Academics
- Curriculum/Syllabus: create subjects, units; attach resources; progress tracking
- Lesson Planning: templates; schedule; completion status; auto suggestions
- Assignments/Homework: creation with rubric; submission tracking; plagiarism results; grading UI
- Calendar: academic events; filters; sync to personal calendar

### 5.7 Examinations & Grading
- Exam Types & Schedules: configure types; schedule per class/section; room allocation
- Mark Entry: grid by student/subject; validation; auto calculations; moderation
- Report Cards: template selection; preview; bulk generation; distribution
- Analytics: grade distribution, rank calculation, GPA; performance predictions

### 5.8 Timetable
- Master Timetable: weekly grid; teachers/rooms allocation; conflict detection; auto-suggest
- Class-wise/Teacher-wise: filter views; printable; export
- Substitutions: real-time assignment; notify affected classes

### 5.9 Fee Management
- Fee Structures: define per class/year; add categories (tuition, transport, library); due dates; discounts
- Collection: receipt generation; payment modes; gateway integration; defaulter lists
- Analytics: collection trend; aging; reminders; fraud alerts
- Discounts/Scholarships: eligibility; approvals; audit trail

### 5.10 Library
- Catalog: search by title/author/ISBN; categories; availability; QR/Barcode integration
- Issue/Return: scan, due dates, fines; member status; history
- Reservations: queue management; notifications
- Analytics: demand forecast; recommendations; stock

### 5.11 Transport
- Routes/Vehicles: map view; capacity; maintenance schedules; staff assignments
- Student Allocation: stop selection; fees; changes history
- Tracking: GPS integration panel; expected arrival; delay predictions; alerts

### 5.12 Communication
- Announcements: create/broadcast; target roles/classes; schedule; attachments
- Messaging: threaded conversations; parent-teacher channels; read receipts
- Notifications: SMS/email/push/in-app; templates; delivery status
- Chatbot: help panel; common queries; sentiment capture

### 5.13 Human Resources
- Staff Profiles: personal, employment, documents; performance; leave
- Payroll: salary structures; payslips; approvals; audit
- Recruitment: CV parsing; pipeline stages; screening results

### 5.14 Hostel
- Rooms: allocation; occupancy; maintenance tickets
- Fees: billing; payment status; reminders
- Visitors/Mess: logs; schedules; inventory

### 5.15 Inventory & Assets
- Assets: registration; location; depreciation; maintenance
- Stock: suppliers; purchase orders; reorder points
- Analytics: lifecycle predictions; procurement recommendations

### 5.16 Reports & Analytics
- Pre-built: attendance, fees, exams, library, transport, HR
- Builder: select data sources; filters; groupings; visualization choices; export (PDF/Excel/CSV)
- Scheduling: recurring reports; recipients; delivery channels
- Insights: AI-generated highlights; anomalies; trend forecasts

### 5.17 LMS
- Courses: list; filters; enrollment; progress
- Content: videos, documents; tagging; difficulty; recommendations
- Assessments: quizzes; grading; feedback; adaptive paths
- Discussions: forums; moderation; sentiment overview

## 6. Interaction & States

### 6.1 Loading
- Skeletons for tables/cards/forms; spinners for small inline loads
- Progressive hydration of dashboard widgets; prioritize KPIs

### 6.2 Empty
- Clear message, helpful action, minimal illustration
- Examples: “No students found” + “Add Student” button

### 6.3 Errors
- Inline validation near fields; page-level alerts for submission failures
- Retry actions for transient errors; diagnostic info for admins

### 6.4 Confirmations
- Critical actions (delete, irreversible) use modal with explicit copy
- Soft actions use toasts with undo when feasible

### 6.5 Real-time & Notifications
- WebSocket updates for messages, substitutions, alerts
- Badge counts in header; notification drawer with filters and mark-read

## 7. Responsiveness Guidelines
- Mobile-first: vertical stacking; large tap targets; simplified tables → cards
- Tablet: two-column forms; horizontal tabs; collapsible sidebar
- Desktop: full 12-column grid; dense data tables; floating panels
- Breakpoint-specific visibility: hide heavy charts on mobile or provide summaries

## 8. Accessibility Guidelines
- Provide text alternatives for icons; descriptive button labels
- ARIA roles: `dialog`, `navigation`, `table`, `tabpanel`, `alert`
- Keyboard: tab sequence preserved; `Space` for toggles; `Esc` to close overlays
- Forms: associate labels; `aria-describedby` for helper/error text
- Reduced motion: respect OS preference; disable non-essential animations

## 9. Microcopy & Tone
- Friendly, professional, concise
- Action-oriented buttons: “Save”, “Submit”, “Generate Report”
- Error messages: specific + remediation (“Invalid date format. Use DD/MM/YYYY.”)
- Success messages: confirm outcome + next step (“Report generated. View or Download.”)

## 10. Data Table Patterns
- Column behaviors: sort, resize, optional pin; consistent date/number formats
- Row selection: multi-select with bulk actions; persistent selection across pages where feasible
- Inline actions: view, edit, delete, export; kebab menu for secondary actions
- Sticky header/footer: showing total records, current page, quick filters

## 11. Forms Patterns
- Wizard for multi-step: progress indicator; allow back/forward; autosave drafts
- Validation strategy: synchronous for format, asynchronous for uniqueness (e.g., admission number)
- Error Summary: top-of-form anchor list on submit failure
- Autosuggest fields: debounced search; show key details (e.g., student name + class)

## 12. Charts & Analytics
- Annotate peaks/drops; captions explain metric sources
- Export chart images; provide underlying data table for accessibility
- Dashboard filters scope all widgets; clear reset

## 13. Printing & Export
- Printable views for timetables, report cards, receipts; print styles optimize paper
- Export consistency: CSV includes headers; PDF has brand and metadata

## 14. Security & Privacy in UI
- Sensitive data masking: partial display for IDs, phone numbers
- Session timeouts: pre-expiry warning; preserve unsaved work
- Role-based UI: hide restricted actions; disable non-permitted controls
- Consent flows: biometrics and analytics have explicit opt-in and explanations

## 15. Settings & Preferences
- Profile: photo, contact, language, theme
- Notifications: channel preferences per event type
- Accessibility: font size, contrast, reduced motion
- Data: export personal data (for compliance)

## 16. Module-Specific Key Screens (Samples)

### 16.1 Students Profile
- Header: avatar, name, class/section, status; quick actions (message, add leave)
- Tabs: Overview, Academics, Attendance, Parents, Medical, Transport, Library
- Right panel: insights (risk level, recommendations); activity timeline

### 16.2 Fee Collection
- Receipt creation: student search; structure items; discounts; payment method; print
- Defaulter dashboard: filter by days overdue; contact actions; bulk reminders

### 16.3 Timetable Builder
- Weekly grid: drag subjects; room and teacher validation; conflict toast
- Suggestions: AI button for optimized arrangement; preview changes

### 16.4 Exam Results Entry
- Subject grid: keyboard-friendly input; validation; auto grade; save states
- Moderation: compare distributions; adjust thresholds; audit log

## 17. Performance Considerations
- Virtualize long lists; paginate server-side
- Debounce searches and filters; cache results
- Lazy-load charts and heavy modules; code-split route-level

## 18. Internationalization
- Language packs: UI strings externalized
- Date/time/number formats: locale-aware; user preference overrides
- RTL: mirrored layout, icons adjusted; test common flows

## 19. Dark Mode Specs
- Surfaces: `#0B1220` to `#111827`; text `#E5E7EB`
- Primary/secondary adjusted for contrast; focus ring visible
- Charts: darker backgrounds; bright lines with sufficient contrast

## 20. Quality Checklist
- Consistent spacing and typography
- Keyboard and screen reader navigability verified
- Responsive across `sm/md/lg/xl`
- Error and empty states present for all pages
- Role-based visibility confirmed
- Performance budgets honored (TTI, bundle size, interactions)

---

This UI design defines the shared patterns, components, and page templates to implement the School Management System consistently across modules, ensuring usability, accessibility, and maintainability.
