import "server-only";

/**
 * Illustrative admin data for design review. Replace each export with a
 * database query when the content and membership tables exist.
 */

export const STATS = {
  publishedVerses: 8,
  totalVerses: 31_098,
  inReview: 1,
  members: { free: 1_284, premiumMonthly: 212, premiumAnnual: 389, cancelling: 17, pastDue: 6 },
  lastImport: "13 December 2026, 16:42",
};

export type ImportRun = {
  id: string;
  file: string;
  uploadedBy: string;
  at: string;
  rows: number;
  created: number;
  updated: number;
  errors: number;
  status: "published" | "needs_fixes" | "validated";
};

export const IMPORTS: ImportRun[] = [
  {
    id: "imp_0007",
    file: "KnowHisWords_Master_v7.xlsx",
    uploadedBy: "Admin",
    at: "13 Dec 2026, 16:42",
    rows: 1_533,
    created: 0,
    updated: 41,
    errors: 6,
    status: "needs_fixes",
  },
  {
    id: "imp_0006",
    file: "KnowHisWords_Master_v6.xlsx",
    uploadedBy: "Admin",
    at: "2 Dec 2026, 10:15",
    rows: 1_533,
    created: 312,
    updated: 4,
    errors: 0,
    status: "published",
  },
  {
    id: "imp_0005",
    file: "KnowHisWords_Master_v5.xlsx",
    uploadedBy: "John",
    at: "21 Nov 2026, 09:03",
    rows: 1_221,
    created: 1_221,
    updated: 0,
    errors: 0,
    status: "published",
  },
];

/** Workbook column headers found in the uploaded file, with a sample value. */
export const WORKBOOK_HEADERS = [
  { header: "Book", sample: "Genesis" },
  { header: "Chap", sample: "1" },
  { header: "Vs", sample: "3" },
  { header: "WEB Text", sample: "God said, “Let there be light,” and there was light." },
  { header: "Simple Explanation", sample: "God speaks, and light appears…" },
  { header: "Kids Version", sample: "At first everything was dark…" },
  { header: "Historical / Biblical Context", sample: "Verse 2 describes the earth as formless…" },
  { header: "Life Application", sample: "Darkness is not the final word…" },
  { header: "Reviewed?", sample: "Yes" },
  { header: "Notes", sample: "Check cross-reference" },
];

export const TARGET_FIELDS = [
  { key: "book", label: "Book", required: true, suggested: "Book" },
  { key: "chapter", label: "Chapter", required: true, suggested: "Chap" },
  { key: "verse", label: "Verse", required: true, suggested: "Vs" },
  { key: "scripture", label: "Original WEB Scripture", required: true, suggested: "WEB Text" },
  { key: "simple", label: "Simple explanation", required: true, suggested: "Simple Explanation" },
  { key: "child", label: "Child-friendly explanation", required: true, suggested: "Kids Version" },
  {
    key: "context",
    label: "Historical / biblical context",
    required: true,
    suggested: "Historical / Biblical Context",
  },
  { key: "application", label: "Everyday life application", required: true, suggested: "Life Application" },
  { key: "reviewed", label: "Reviewed flag", required: false, suggested: "Reviewed?" },
];

export type ValidationIssue = {
  row: number;
  sheet: string;
  reference: string;
  kind: "duplicate" | "missing" | "invalid" | "mismatch";
  detail: string;
};

export const VALIDATION = {
  file: "KnowHisWords_Master_v7.xlsx",
  rowsRead: 1_533,
  valid: 1_527,
  willCreate: 0,
  willUpdate: 41,
  unchanged: 1_486,
  issues: [
    {
      row: 214,
      sheet: "Genesis",
      reference: "Genesis 8:22",
      kind: "duplicate",
      detail: "Same reference as row 213. Keep one row.",
    },
    { row: 388, sheet: "Genesis", reference: "Genesis 14:25", kind: "invalid", detail: "Genesis 14 has 24 verses." },
    {
      row: 902,
      sheet: "Genesis",
      reference: "Genesis 31:12",
      kind: "missing",
      detail: "Child-friendly explanation is empty.",
    },
    {
      row: 1_101,
      sheet: "Genesis",
      reference: "Genesis 37:4",
      kind: "missing",
      detail: "Everyday life application is empty.",
    },
    {
      row: 1_377,
      sheet: "Genesis",
      reference: "Genesis 45:5",
      kind: "mismatch",
      detail: "Scripture differs from the WEB source (“don’t be grieved” vs “don’t be grieved,”).",
    },
    { row: 1_490, sheet: "Genesis", reference: "Genesis 50:0", kind: "invalid", detail: "Verse numbers start at 1." },
  ] satisfies ValidationIssue[],
};

export type ContentRow = {
  reference: string;
  href: string;
  status: "published" | "in_review" | "draft" | "incomplete";
  missing?: string;
  updated: string;
  reviewer?: string;
};

export const CONTENT_ROWS: ContentRow[] = [
  {
    reference: "Genesis 1:1",
    href: "/bible/genesis/1/1",
    status: "published",
    updated: "2 Dec 2026",
    reviewer: "John",
  },
  { reference: "Genesis 1:2", href: "/bible/genesis/1/2", status: "in_review", updated: "13 Dec 2026" },
  {
    reference: "Genesis 1:3",
    href: "/bible/genesis/1/3",
    status: "published",
    updated: "2 Dec 2026",
    reviewer: "John",
  },
  { reference: "Genesis 1:4", href: "/bible/genesis/1/4", status: "draft", updated: "13 Dec 2026" },
  {
    reference: "Genesis 1:5",
    href: "/bible/genesis/1/5",
    status: "incomplete",
    missing: "Context, application",
    updated: "13 Dec 2026",
  },
  {
    reference: "Psalm 23:1",
    href: "/bible/psalms/23/1",
    status: "published",
    updated: "21 Nov 2026",
    reviewer: "John",
  },
  {
    reference: "Proverbs 3:5",
    href: "/bible/proverbs/3/5",
    status: "published",
    updated: "21 Nov 2026",
    reviewer: "John",
  },
  {
    reference: "Isaiah 40:31",
    href: "/bible/isaiah/40/31",
    status: "published",
    updated: "21 Nov 2026",
    reviewer: "John",
  },
  { reference: "John 1:1", href: "/bible/john/1/1", status: "in_review", updated: "13 Dec 2026" },
  { reference: "John 3:16", href: "/bible/john/3/16", status: "published", updated: "21 Nov 2026", reviewer: "John" },
  {
    reference: "Romans 8:28",
    href: "/bible/romans/8/28",
    status: "published",
    updated: "21 Nov 2026",
    reviewer: "John",
  },
  {
    reference: "Philippians 4:13",
    href: "/bible/philippians/4/13",
    status: "published",
    updated: "21 Nov 2026",
    reviewer: "John",
  },
];

export type MemberRow = {
  name: string;
  email: string;
  plan: "Free" | "Premium monthly" | "Premium annual";
  status: "active" | "cancelled" | "past_due" | "free";
  periodEnd?: string;
  joined: string;
};

export const MEMBERS: MemberRow[] = [
  {
    name: "Grace Okafor",
    email: "grace.o@example.com",
    plan: "Premium annual",
    status: "active",
    periodEnd: "3 Nov 2027",
    joined: "3 Nov 2026",
  },
  {
    name: "Daniel Price",
    email: "dan.price@example.com",
    plan: "Premium monthly",
    status: "past_due",
    periodEnd: "17 Dec 2026",
    joined: "17 Oct 2026",
  },
  { name: "Hannah Lewis", email: "hannah.l@example.com", plan: "Free", status: "free", joined: "12 Dec 2026" },
  {
    name: "Samuel Reid",
    email: "sam.reid@example.com",
    plan: "Premium monthly",
    status: "cancelled",
    periodEnd: "28 Dec 2026",
    joined: "28 Aug 2026",
  },
  {
    name: "Ruth Mensah",
    email: "ruth.m@example.com",
    plan: "Premium annual",
    status: "active",
    periodEnd: "21 Nov 2027",
    joined: "21 Nov 2026",
  },
  { name: "Peter Walsh", email: "p.walsh@example.com", plan: "Free", status: "free", joined: "9 Dec 2026" },
  {
    name: "Esther Kim",
    email: "esther.kim@example.com",
    plan: "Premium monthly",
    status: "active",
    periodEnd: "6 Jan 2027",
    joined: "6 Sep 2026",
  },
  { name: "Joseph Adeyemi", email: "joe.a@example.com", plan: "Free", status: "free", joined: "1 Dec 2026" },
];
