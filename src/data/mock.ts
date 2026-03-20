import type {
  ReconTransaction,
  AuditLog,
  Template,
  ScheduledReport,
  UploadRecord,
  BatchItem,
  ExceptionItem,
  SystemFeed,
} from '@/types';

import type { ReconRow } from '@/types';

export function mapToReconRows(data: ReconTransaction[]): ReconRow[] {
  return data.map((t) => ({
    id: t.id,
    bankDate: t.date,
    glDate: t.date,
    bankDescription: t.counterparty,
    glDescription: t.counterparty,
    bankAmount: t.bankAmount ?? 0,
    glAmount: t.bookAmount ?? 0,
    variance: t.variance ?? 0,
    status: t.status,
    confidence: t.confidence ?? 0,
  }));
}
// ─── Dashboard ───────────────────────────────────────────────────────────────
export const BATCH_ITEMS: BatchItem[] = [
  { id: '1', name: 'HDFC_STATEMENT_OCT.csv', type: 'Bank', status: 'processing', progress: 73, records: 1240, timestamp: 'Jan 24, 02:15 PM' },
  { id: '2', name: 'AMEX_CORP_OCT.xlsx', type: 'Credit', status: 'completed', progress: 100, records: 892, timestamp: 'Jan 24, 12:00 PM' },
  { id: '3', name: 'OTA_REPORT_Q3.csv', type: 'OTA', status: 'failed', progress: 35, records: 0, timestamp: 'Jan 24, 09:30 AM' },
  { id: '4', name: 'GL_LEDGER_JAN.xlsx', type: 'GL', status: 'pending', progress: 0, records: 5200, timestamp: 'Jan 24, 08:00 AM' },
];

export const EXCEPTION_ITEMS: ExceptionItem[] = [
  { id: '1', type: 'Amount Mismatch', count: 234, timestamp: 'Jan 16, 10:00 AM', icon: 'currency_rupee', iconBg: 'bg-red-100 dark:bg-red-900/30', iconColor: 'text-red-600' },
  { id: '2', type: 'Date Threshold', count: 92, timestamp: 'Jan 15, 11:30 AM', icon: 'event_busy', iconBg: 'bg-amber-100 dark:bg-amber-900/30', iconColor: 'text-amber-600' },
  { id: '3', type: 'Identity Conflict', count: 45, timestamp: 'Jan 16, 08:00 AM', icon: 'person_alert', iconBg: 'bg-blue-100 dark:bg-blue-900/30', iconColor: 'text-blue-600' },
];

export const SYSTEM_FEEDS: SystemFeed[] = [
  { name: 'Bank of America API', status: 'online', syncedAt: '2m ago' },
  { name: 'Stripe Payments', status: 'online', syncedAt: '5m ago' },
  { name: 'Oracle ERP Link', status: 'warning', syncedAt: 'Retrying...' },
];

// ─── Reconciliation Transactions ─────────────────────────────────────────────
export const BANK_TRANSACTIONS: ReconTransaction[] = [
  { id: '1', date: 'Oct 24, 2023', txRef: 'TRX-94201', counterparty: 'AMAZON PAY INDIAAMAZON PAY INDIA', bookAmount: 128500, bankAmount: 128500, variance: 0, status: 'Matched', confidence: 100 },
  { id: '2', date: 'Oct 24, 2023', txRef: 'TRX-94198', counterparty: 'TATA CONSULTANCY', bookAmount: 580000, bankAmount: 580000, variance: 0, status: 'Matched', confidence: 100 },
  { id: '3', date: 'Oct 23, 2023', txRef: 'TRX-94195', counterparty: 'PAYTM SERVICES', bookAmount: 34200, bankAmount: 38500, variance: 4300, status: 'Partial', confidence: 82 },
  { id: '4', date: 'Oct 22, 2023', txRef: 'TRX-94192', counterparty: 'RELIANCE RETAIL', bookAmount: 42218, bankAmount: 42218, variance: 0, status: 'Matched', confidence: 98 },
  { id: '5', date: 'Oct 22, 2023', txRef: 'TRX-94185', counterparty: 'ZOOM VIDEO COMM', bookAmount: 5299, bankAmount: 5299, variance: 0, status: 'Matched', confidence: 100 },
  { id: '6', date: 'Oct 21, 2023', txRef: 'TRX-94174', counterparty: 'OLA CABS', bookAmount: 3412, bankAmount: 3500, variance: 88, status: 'Matched', confidence: 95 },
  { id: '7', date: 'Oct 20, 2023', txRef: 'TRX-94160', counterparty: 'HDFC INTEREST CR', bookAmount: 11240, bankAmount: 10800, variance: 440, status: 'Partial', confidence: 78 },
  { id: '8', date: 'Oct 19, 2023', txRef: 'TRX-94155', counterparty: 'FRESHWORKS INC', bookAmount: 84000, bankAmount: 84000, variance: 0, status: 'Matched', confidence: 100 },
  { id: '9', date: 'Oct 18, 2023', txRef: 'TRX-94142', counterparty: 'SWIGGY BUSINESS', bookAmount: 15624, bankAmount: 15624, variance: 0, status: 'Matched', confidence: 92 },
  { id: '10', date: 'Oct 17, 2023', txRef: 'TRX-94138', counterparty: 'INFOSYS LIMITED', bookAmount: 210000, bankAmount: 220000, variance: 10000, status: 'Unmatched', confidence: 45 },
  { id: '11', date: 'Oct 17, 2023', txRef: 'TRX-94130', counterparty: 'BYJU\'S LEARNING', bookAmount: 8900, bankAmount: 8900, variance: 0, status: 'Matched', confidence: 100 },
  { id: '12', date: 'Oct 16, 2023', txRef: 'TRX-94120', counterparty: 'FLIPKART INDIA', bookAmount: 67500, bankAmount: 67500, variance: 0, status: 'Matched', confidence: 97 },
];


export const CREDIT_TRANSACTIONS: ReconTransaction[] = [
  { id: '1', date: 'Oct 24, 2023', txRef: 'CC-20123', counterparty: 'AMEX CORP CARD', bookAmount: 45000, bankAmount: 45000, variance: 0, status: 'Matched', confidence: 100 },
  { id: '2', date: 'Oct 23, 2023', txRef: 'CC-20118', counterparty: 'ICICI PLATINUM', bookAmount: 12800, bankAmount: 13200, variance: 400, status: 'Partial', confidence: 85 },
  { id: '3', date: 'Oct 22, 2023', txRef: 'CC-20110', counterparty: 'HDFC REGALIA', bookAmount: 89000, bankAmount: 89000, variance: 0, status: 'Matched', confidence: 100 },
  { id: '4', date: 'Oct 21, 2023', txRef: 'CC-20105', counterparty: 'AXIS PRIVILEGE', bookAmount: 23400, bankAmount: 25000, variance: 1600, status: 'Unmatched', confidence: 52 },
  { id: '5', date: 'Oct 20, 2023', txRef: 'CC-20098', counterparty: 'SBI ELITE CARD', bookAmount: 5600, bankAmount: 5600, variance: 0, status: 'Matched', confidence: 99 },
  { id: '6', date: 'Oct 19, 2023', txRef: 'CC-20092', counterparty: 'CITI PRESTIGE', bookAmount: 178000, bankAmount: 178000, variance: 0, status: 'Matched', confidence: 100 },
  { id: '7', date: 'Oct 18, 2023', txRef: 'CC-20085', counterparty: 'KOTAK LEAGUE', bookAmount: 34500, bankAmount: 34500, variance: 0, status: 'Matched', confidence: 96 },
  { id: '8', date: 'Oct 17, 2023', txRef: 'CC-20078', counterparty: 'YES FIRST EXCL', bookAmount: 9200, bankAmount: 9750, variance: 550, status: 'Partial', confidence: 79 },
];

export const OTA_TRANSACTIONS: ReconTransaction[] = [
  { id: '1', date: 'Oct 24, 2023', txRef: 'OTA-10201', counterparty: 'BOOKING.COM', bookAmount: 45200, bankAmount: 45200, variance: 0, status: 'Matched', confidence: 100 },
  { id: '2', date: 'Oct 23, 2023', txRef: 'OTA-10188', counterparty: 'EXPEDIA GROUP', bookAmount: 88000, bankAmount: 90500, variance: 2500, status: 'Partial', confidence: 87 },
  { id: '3', date: 'Oct 22, 2023', txRef: 'OTA-10174', counterparty: 'AIRBNB INC', bookAmount: 32400, bankAmount: 32400, variance: 0, status: 'Matched', confidence: 100 },
  { id: '4', date: 'Oct 21, 2023', txRef: 'OTA-10165', counterparty: 'MAKEMYTRIP', bookAmount: 56800, bankAmount: 60000, variance: 3200, status: 'Unmatched', confidence: 48 },
  { id: '5', date: 'Oct 20, 2023', txRef: 'OTA-10150', counterparty: 'CLEARTRIP', bookAmount: 18900, bankAmount: 18900, variance: 0, status: 'Matched', confidence: 100 },
  { id: '6', date: 'Oct 19, 2023', txRef: 'OTA-10142', counterparty: 'AGODA SERVICES', bookAmount: 124000, bankAmount: 124000, variance: 0, status: 'Matched', confidence: 98 },
  { id: '7', date: 'Oct 18, 2023', txRef: 'OTA-10135', counterparty: 'GOIBIBO', bookAmount: 27800, bankAmount: 28500, variance: 700, status: 'Partial', confidence: 81 },
];

// ─── Upload Preview Records ───────────────────────────────────────────────────
export const UPLOAD_PREVIEW_RECORDS: UploadRecord[] = [
  { id: '1', date: 'Jan 01, 2024', ref: 'BNK-001', counterparty: 'AMAZON INDIA', amount: 45200, type: 'debit', flag: 'new' },
  { id: '2', date: 'Jan 02, 2024', ref: 'BNK-002', counterparty: 'SALARY CREDIT', amount: 185000, type: 'credit', flag: 'new' },
  { id: '3', date: 'Jan 02, 2024', ref: 'BNK-003', counterparty: 'SWIGGY ORDER', amount: 850, type: 'debit', flag: 'new' },
  { id: '4', date: 'Jan 03, 2024', ref: 'BNK-004', counterparty: 'RELIANCE JIO', amount: 599, type: 'debit', flag: 'duplicate' },
  { id: '5', date: 'Jan 04, 2024', ref: 'BNK-005', counterparty: 'REFUND - FLIPKART', amount: 2400, type: 'credit', flag: 'new' },
  { id: '6', date: 'Jan 05, 2024', ref: 'BNK-006', counterparty: 'HDFC CARD BILL', amount: 32000, type: 'debit', flag: 'new' },
  { id: '7', date: 'Jan 06, 2024', ref: 'BNK-007', counterparty: 'ZEPTO QUICK', amount: 1240, type: 'debit', flag: 'new' },
  { id: '8', date: 'Jan 07, 2024', ref: 'BNK-008', counterparty: 'INTEREST CREDIT', amount: 11800, type: 'credit', flag: 'new' },
  { id: '9', date: 'Jan 07, 2024', ref: 'BNK-009', counterparty: 'OLA ELECTRIC', amount: 5900, type: 'debit', flag: 'duplicate' },
  { id: '10', date: 'Jan 08, 2024', ref: 'BNK-010', counterparty: 'GOOGLE PAY', amount: 3400, type: 'debit', flag: 'new' },
];

// ─── Templates ───────────────────────────────────────────────────────────────
export const TEMPLATES: Template[] = [
  {
    id: '1', name: 'HDFC Bank Statement', description: 'Standard monthly MT940 export', icon: 'account_balance',
    type: 'System', fieldsCount: 24, usageCount: 1240, lastUsed: 'Jan 22, 2024',
    fieldMappings: [
      { systemField: 'Date', sourceField: 'booking_date', rule: 'Parsed & normalized automatically' },
      { systemField: 'Description', sourceField: 'description', rule: 'Used for matching, review & audit' },
      { systemField: 'Debit', sourceField: 'transaction_amount', rule: 'IF debit_credit_flag = D THEN Amount ELSE 0' },
      { systemField: 'Credit', sourceField: 'transaction_amount', rule: 'IF debit_credit_flag = C THEN Amount ELSE 0' },
      { systemField: 'Balance', sourceField: 'closing_balance', rule: 'Direct mapping' },
    ],
  },
  {
    id: '2', name: 'American Express Corp', description: 'Corporate card monthly statement', icon: 'credit_card',
    type: 'System', fieldsCount: 18, usageCount: 840, lastUsed: 'Jan 20, 2024',
  },
  {
    id: '3', name: 'Booking.com OTA Feed', description: 'Weekly OTA revenue & commission', icon: 'hotel',
    type: 'Custom', fieldsCount: 31, usageCount: 360, lastUsed: 'Jan 18, 2024',
  },
  {
    id: '4', name: 'Oracle GL Export', description: 'General Ledger ERP extract', icon: 'storage',
    type: 'System', fieldsCount: 42, usageCount: 620, lastUsed: 'Jan 15, 2024',
  },
  {
    id: '5', name: 'ICICI Credit Card', description: 'ICICI Platinum/Coral card', icon: 'credit_card',
    type: 'Custom', fieldsCount: 16, usageCount: 280, lastUsed: 'Jan 10, 2024',
  },
  {
    id: '6', name: 'Stripe Payments', description: 'Stripe payout reconciliation feed', icon: 'payments',
    type: 'Custom', fieldsCount: 28, usageCount: 940, lastUsed: 'Jan 23, 2024',
  },
];

// ─── Scheduled Reports ───────────────────────────────────────────────────────
export const SCHEDULED_REPORTS: ScheduledReport[] = [
  { id: '1', name: 'Monthly Close Summary', formats: ['PDF', 'XLSX'], frequency: 'Monthly', nextRun: 'Nov 30, 2023', recipients: ['JD', 'MR', '+3'], status: 'Active' },
  { id: '2', name: 'Weekly Variance Check', formats: ['XLSX'], frequency: 'Weekly', nextRun: 'Nov 07, 2023', recipients: ['AR'], status: 'Active' },
  { id: '3', name: 'Daily Cash Position', formats: ['CSV'], frequency: 'Daily', nextRun: 'Nov 02, 2023', recipients: ['TR', 'JW'], status: 'Paused' },
];

// ─── Audit Logs ───────────────────────────────────────────────────────────────
export const AUDIT_LOGS: AuditLog[] = [
  {
    id: '1', timestamp: 'Oct 24, 2023', time: '14:22:10 UTC',
    user: 'Jane Doe', userInitials: 'JD', userColor: 'bg-blue-100 text-blue-600',
    category: 'Resolution', entity: '#EXC-4012',
    description: 'Resolved multi-source exception mismatch for HDFC batch',
    prevState: '{ "status": "pending", "assigned_to": null, "reconciled": false }',
    newState: '{ "status": "resolved", "assigned_to": "JD", "reconciled": true }',
  },
  {
    id: '2', timestamp: 'Oct 24, 2023', time: '12:05:44 UTC',
    user: 'System Engine', userInitials: 'SE', userColor: 'bg-gray-100 text-gray-500',
    isSystem: true, category: 'Reconciliation', entity: '#BATCH-882',
    description: 'Automated matching of 1,240 internal records',
  },
  {
    id: '3', timestamp: 'Oct 23, 2023', time: '09:15:20 UTC',
    user: 'Mike Smith', userInitials: 'MS', userColor: 'bg-purple-100 text-purple-600',
    category: 'Security', entity: '#USR-109',
    description: 'Changed API permission roles for partner integration',
    prevState: '{ "role": "viewer", "api_access": false }',
    newState: '{ "role": "editor", "api_access": true }',
  },
  {
    id: '4', timestamp: 'Oct 23, 2023', time: '08:30:11 UTC',
    user: 'Ana Lopez', userInitials: 'AL', userColor: 'bg-gray-100 text-gray-600',
    category: 'Upload', entity: '#FILE-992',
    description: "Uploaded 'Q3_Recon_Statements.xlsx' — 12,450 records processed",
  },
  {
    id: '5', timestamp: 'Oct 22, 2023', time: '16:45:00 UTC',
    user: 'Alex Rivera', userInitials: 'AR', userColor: 'bg-green-100 text-green-600',
    category: 'Resolution', entity: '#EXC-3980',
    description: 'Approved 12 high-priority exceptions for EOD closure',
    prevState: '{ "status": "pending_approval", "priority": "high" }',
    newState: '{ "status": "approved", "priority": "high", "approved_by": "AR" }',
  },
  {
    id: '6', timestamp: 'Oct 22, 2023', time: '11:22:30 UTC',
    user: 'System Engine', userInitials: 'SE', userColor: 'bg-gray-100 text-gray-500',
    isSystem: true, category: 'System', entity: '#FEED-005',
    description: 'Oracle ERP API connection re-established after 4-minute outage',
  },
  {
    id: '7', timestamp: 'Oct 21, 2023', time: '10:00:00 UTC',
    user: 'Jane Doe', userInitials: 'JD', userColor: 'bg-blue-100 text-blue-600',
    category: 'Upload', entity: '#FILE-988',
    description: "Created new template 'Booking.com OTA Feed' with 31 field mappings",
  },
  {
    id: '8', timestamp: 'Oct 20, 2023', time: '09:05:15 UTC',
    user: 'Mike Smith', userInitials: 'MS', userColor: 'bg-purple-100 text-purple-600',
    category: 'Reconciliation', entity: '#BATCH-875',
    description: 'Manually overrode 5 unmatched transactions for AMEX corporate feed',
  },
];

