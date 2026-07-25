import { create } from "zustand";

import { CitizenReport, ConfirmedLocation, CapturedPhoto, IssueCategory, ReportDraft } from "@/types/ecosentinel";

type ReportFlowState = {
  draft: ReportDraft;
  reports: CitizenReport[];
  setPhoto: (photo: CapturedPhoto | null) => void;
  setAi: (ai: NonNullable<ReportDraft["ai"]>) => void;
  setCategory: (category: IssueCategory) => void;
  setLocation: (location: ConfirmedLocation) => void;
  setDescription: (description: string) => void;
  addReport: (report: CitizenReport) => void;
  resetDraft: () => void;
};

const initialReports: CitizenReport[] = [
  {
    id: "seed-1",
    incidentNumber: "INC1049821",
    serviceNowSysId: "seed-sys-id",
    status: "In Progress",
    title: "Overflowing garbage reported",
    category: "Garbage Overflow",
    description: "Bins near the park entrance are overflowing and attracting pests.",
    imageLabel: "Gallery image: park bins",
    locationLabel: "Lakeview Park entrance",
    submittedAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
    publicComment: "Assigned to sanitation response team.",
    ai: {
      title: "Overflowing garbage reported",
      category: "Garbage Overflow",
      cleanedDescription: "Bins near the park entrance are overflowing and attracting pests.",
      severity: "medium",
      confidence: 0.88,
      assignmentKey: "garbage_overflow",
      locationNotes: "Lakeview Park entrance",
      promptVersion: "incident-triage-v1.0.0",
    },
  },
];

export const useReportFlowStore = create<ReportFlowState>((set) => ({
  draft: {},
  reports: initialReports,
  setPhoto: (photo) => set((state) => ({ draft: { ...state.draft, photo: photo ?? undefined } })),
  setAi: (ai) =>
    set((state) => ({
      draft: { ...state.draft, ai, selectedCategory: state.draft.selectedCategory ?? ai.category },
    })),
  setCategory: (selectedCategory) => set((state) => ({ draft: { ...state.draft, selectedCategory } })),
  setLocation: (location) => set((state) => ({ draft: { ...state.draft, location } })),
  setDescription: (description) => set((state) => ({ draft: { ...state.draft, description } })),
  addReport: (report) => set((state) => ({ reports: [report, ...state.reports] })),
  resetDraft: () => set({ draft: {} }),
}));
