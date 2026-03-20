# ReconSaaS Frontend

A production-grade Next.js 14 frontend for the ReconSaaS Enterprise Reconciliation platform.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript 5 |
| Styling | Tailwind CSS 3 |
| State | React useState/useMemo/hooks (no external store) |
| Icons | Material Symbols Outlined |
| Font | Inter (Google Fonts) |

## Project Structure

```
frontend/
├── src/
│   ├── app/                        # Next.js App Router pages
│   │   ├── layout.tsx              # Root layout (fonts, globals)
│   │   ├── page.tsx                # Root → redirect to /dashboard
│   │   ├── globals.css             # Global styles + Tailwind
│   │   ├── dashboard/
│   │   │   └── page.tsx            # Main dashboard with KPIs, batches, exceptions
│   │   ├── reconciliation/
│   │   │   ├── page.tsx            # Redirect → /reconciliation/bank
│   │   │   ├── bank/page.tsx       # Bank reconciliation table
│   │   │   ├── credit/page.tsx     # Credit card reconciliation table
│   │   │   └── ota/page.tsx        # OTA reconciliation table
│   │   ├── uploads/
│   │   │   └── page.tsx            # File upload + preview + data integrity
│   │   ├── templates/
│   │   │   └── page.tsx            # Template cards + field mapping drawer
│   │   ├── reports/
│   │   │   └── page.tsx            # Report generation + scheduling + AI query
│   │   └── audit-log/
│   │       └── page.tsx            # Audit log with expand/collapse rows
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Sidebar.tsx         # Navigation sidebar with active state
│   │   │   ├── TopBar.tsx          # Header with search + notifications
│   │   │   └── AppLayout.tsx       # Wrapper combining Sidebar + TopBar
│   │   ├── ui/
│   │   │   ├── index.tsx           # Shared UI: Badge, KPICard, Pagination, etc.
│   │   │   └── NewReconModal.tsx   # Multi-step modal for new reconciliation
│   │   └── reconciliation/
│   │       └── ReconTable.tsx      # Filterable, sortable, paginated recon table
│   ├── data/
│   │   └── mock.ts                 # All mock data (replace with API calls)
│   ├── hooks/
│   │   └── index.ts                # useSearch, usePagination, useSort, useFileUpload
│   ├── lib/
│   │   └── utils.ts                # cn(), formatCurrency(), filterBySearch(), etc.
│   └── types/
│       └── index.ts                # Full TypeScript type definitions
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.js
└── postcss.config.js
```

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Type-check
npm run type-check
```

Open [http://localhost:3000](http://localhost:3000) — redirects to `/dashboard`.

## Pages & Features

### Dashboard (`/dashboard`)
- Live KPI stats (Total Records, Matched, Exceptions, Avg Processing)
- Active batch progress table with status filter
- Exception summary with "Review" actions
- Reconciliation health percentages
- Quick actions (Upload, Generate Report, Auto-match Rules, Export)
- Pending approval banner
- System feed status indicators

### Reconciliation (`/reconciliation/bank|credit|ota`)
- Tab navigation between Bank, Credit, OTA
- Real-time search by ref/counterparty/date
- Status filter (Matched/Partial/Unmatched)
- Variance threshold filter
- Column sorting (click any header)
- Confidence bar visualization
- Pagination (10 rows/page)
- Export button

### Uploads (`/uploads`)
- Drag-and-drop or click-to-browse file upload
- Data type selector (Bank/GL/Credit/OTA)
- Preview table with new/duplicate flags
- Summary KPIs (fresh, duplicate, to-insert)
- Confirm insertion action
- Data integrity timeline with gap visualization
- Collapsible integrity panel

### Templates (`/templates`)
- Grid of template cards
- Search + type filter
- Slide-in drawer with field mapping editor
- Editable source field dropdowns
- Add new field mapping
- Save / Test buttons
- Create new template action

### Reports (`/reports`)
- 4 standard report categories with generate buttons
- Loading state during generation
- Scheduled reports table with pause/resume toggle
- Add schedule modal
- AI analytics query box with mock response

### Audit Log (`/audit-log`)
- Search by entity/user/description
- Category filter (Resolution/Reconciliation/Security/Upload/System)
- User filter (dynamic from data)
- Date preset buttons (7/30/90 days)
- Expandable rows showing prev/new state diff
- CSV export (downloads real file)
- Pagination

## Backend Integration Guide

All data is in `src/data/mock.ts`. To connect to a real backend:

1. Replace mock data with API calls using `fetch` or a client like `axios`/`react-query`
2. Add a `src/lib/api.ts` with typed API functions
3. Add `src/app/api/` routes for any BFF (Backend for Frontend) patterns
4. Add authentication with `next-auth` or your auth provider
5. Replace `alert()` calls with toast notifications (`react-hot-toast`)

### Example API replacement (Reconciliation)
```ts
// src/lib/api.ts
export async function fetchBankTransactions(params: ReconFilters) {
  const res = await fetch(`/api/reconciliation/bank?${new URLSearchParams(params)}`);
  return res.json() as Promise<{ data: ReconTransaction[]; total: number }>;
}
```

## Environment Variables

Create `.env.local` for your environment:
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
# Add auth secrets, etc.
```
