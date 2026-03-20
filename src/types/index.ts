// ─── Navigation ────────────────────────────────────────────────────────────
export interface NavItem {
  label: string;
  href: string;
  icon: string;
  badge?: number;
}

// ─── User ───────────────────────────────────────────────────────────────────
export interface User {
  name: string;
  role: string;
  avatar?: string;
  initials: string;
}

// ─── Dashboard ──────────────────────────────────────────────────────────────
export interface KPIStat {
  label: string;
  value: string;
  delta?: string;
  deltaType?: 'positive' | 'negative' | 'neutral';
  icon: string;
  iconBg: string;
}

export interface BatchItem {
  id: string;
  name: string;
  type: string;
  status: 'processing' | 'completed' | 'failed' | 'pending';
  progress: number;
  records: number;
  timestamp: string;
}

export interface ExceptionItem {
  id: string;
  type: string;
  count: number;
  timestamp: string;
  icon: string;
  iconBg: string;
  iconColor: string;
}

export interface SystemFeed {
  name: string;
  status: 'online' | 'warning' | 'offline';
  syncedAt: string;
}

// ─── Reconciliation ─────────────────────────────────────────────────────────
export type MatchStatus = 'Matched' | 'Partial' | 'Unmatched';
export type ReconType = 'bank' | 'credit' | 'ota';

export interface ReconTransaction {
  id: string;
  date: string;
  txRef: string;
  counterparty: string;
  bookAmount: number;
  bankAmount: number;
  variance: number;
  status: MatchStatus;
  confidence: number;
  currency?: string;
}

export type ReconRow = {
  id: string;
  bankDate: string;
  glDate: string;
  bankDescription: string;
  glDescription: string;
  bankAmount: number;
  glAmount: number;
  variance: number;
  status: MatchStatus;
  confidence: number;
};

export interface ReconStats {
  totalRecords: number;
  matched: number;
  partial: number;
  unmatched: number;
  totalVariance: number;
}

// ─── Upload ──────────────────────────────────────────────────────────────────
export type DataType = 'Bank Statement' | 'GL Ledger' | 'Credit Card Statement' | 'OTA Report';
export type UploadStatus = 'pending' | 'processing' | 'success' | 'error';

export interface UploadRecord {
  id: string;
  date: string;
  ref: string;
  counterparty: string;
  amount: number;
  type: 'debit' | 'credit';
  flag: 'new' | 'duplicate';
  currency?: string;
}

export interface UploadFile {
  name: string;
  size: number;
  type: string;
  status: UploadStatus;
  progress?: number;
}

// ─── Templates ───────────────────────────────────────────────────────────────
export interface FieldMapping {
  systemField: string;
  sourceField: string;
  rule?: string;
}

export interface Template {
  id: string;
  name: string;
  description: string;
  icon: string;
  type: 'System' | 'Custom';
  fieldsCount: number;
  usageCount: number;
  lastUsed: string;
  fieldMappings?: FieldMapping[];
}

// ─── Reports ─────────────────────────────────────────────────────────────────
export type ReportFormat = 'PDF' | 'XLSX' | 'CSV';
export type ScheduleFrequency = 'Daily' | 'Weekly' | 'Monthly';
export type ScheduleStatus = 'Active' | 'Paused';

export interface ScheduledReport {
  id: string;
  name: string;
  formats: ReportFormat[];
  frequency: ScheduleFrequency;
  nextRun: string;
  recipients: string[];
  status: ScheduleStatus;
}

export interface ReportCategory {
  id: string;
  title: string;
  description: string;
  icon: string;
  iconBg: string;
  iconColor: string;
}

// ─── Audit Log ───────────────────────────────────────────────────────────────
export type AuditCategory = 'Resolution' | 'Reconciliation' | 'Security' | 'Upload' | 'System';

export interface AuditLog {
  id: string;
  timestamp: string;
  time: string;
  user: string;
  userInitials: string;
  userColor: string;
  isSystem?: boolean;
  category: AuditCategory;
  entity: string;
  description: string;
  prevState?: string;
  newState?: string;
}

// ─── Pagination ──────────────────────────────────────────────────────────────
export interface PaginationState {
  page: number;
  pageSize: number;
  total: number;
}

// ─── Filter ──────────────────────────────────────────────────────────────────
export interface FilterOption {
  label: string;
  value: string;
}
