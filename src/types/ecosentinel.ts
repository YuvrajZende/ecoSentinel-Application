export type IssueCategory =
  | "Garbage Overflow"
  | "Illegal Dumping"
  | "Water or Sewage Issue"
  | "Air or Smoke Pollution"
  | "Road Blockage or Debris"
  | "Damaged Public Asset";

export type ReportStatus =
  | "Draft"
  | "Ready to Submit"
  | "Submitted"
  | "In Progress"
  | "Resolved";

export type Severity = "low" | "medium" | "high" | "critical";

export type AiTriage = {
  title: string;
  category: IssueCategory;
  cleanedDescription: string;
  severity: Severity;
  confidence: number;
  assignmentKey: string;
  locationNotes: string;
  promptVersion?: string;
};

export type CitizenReport = {
  id: string;
  incidentNumber?: string;
  serviceNowSysId?: string;
  status: ReportStatus;
  title: string;
  category: IssueCategory;
  description: string;
  imageLabel: string;
  locationLabel: string;
  submittedAt?: string;
  publicComment?: string;
  ai: AiTriage;
};

export type CapturedPhoto = {
  uri: string;
  source: "camera" | "gallery" | "demo";
  width?: number;
  height?: number;
};

export type ConfirmedLocation = {
  latitude: number;
  longitude: number;
  address: string;
  source: "gps" | "manual" | "adjusted";
};

export type ReportDraft = {
  photo?: CapturedPhoto;
  ai?: AiTriage;
  selectedCategory?: IssueCategory;
  location?: ConfirmedLocation;
  description?: string;
};

export const issueCategories: IssueCategory[] = [
  "Garbage Overflow",
  "Illegal Dumping",
  "Water or Sewage Issue",
  "Air or Smoke Pollution",
  "Road Blockage or Debris",
  "Damaged Public Asset",
];
