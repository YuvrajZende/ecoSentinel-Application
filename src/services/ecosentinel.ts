import {
  AiTriage,
  CitizenReport,
  ConfirmedLocation,
  IssueCategory,
  ReportDraft,
} from "@/types/ecosentinel";

const defaultLocation = "Current GPS pin adjusted on map";

export type DraftInput = {
  imageLabel: string;
  locationLabel: string;
  description: string;
};

const categorySignals: Array<{ category: IssueCategory; words: string[] }> = [
  { category: "Garbage Overflow", words: ["trash", "garbage", "bin", "waste"] },
  { category: "Illegal Dumping", words: ["dump", "debris", "construction"] },
  { category: "Water or Sewage Issue", words: ["water", "sewage", "drain", "leak"] },
  { category: "Air or Smoke Pollution", words: ["smoke", "air", "burn", "odor"] },
  { category: "Road Blockage or Debris", words: ["road", "blocked", "branch", "traffic"] },
  { category: "Damaged Public Asset", words: ["broken", "light", "bench", "sign"] },
];

export function analyzeReportDraft(input: DraftInput): AiTriage {
  const text = `${input.imageLabel} ${input.description}`.toLowerCase();
  const match = categorySignals.find((signal) =>
    signal.words.some((word) => text.includes(word)),
  );
  const category = match?.category ?? "Garbage Overflow";
  const confidence = match ? 0.86 : 0.58;
  const severity = text.includes("danger") || text.includes("sewage") ? "high" : "medium";

  return {
    title: buildTitle(category),
    category,
    cleanedDescription:
      input.description.trim() ||
      `Citizen submitted visual evidence for ${category.toLowerCase()}.`,
    severity,
    confidence,
    assignmentKey: category.toLowerCase().replaceAll(" ", "_").replaceAll("or", "and"),
    locationNotes: input.locationLabel || defaultLocation,
    promptVersion: "incident-triage-v1.0.0",
  };
}

export function analyzeCapturedIssue(draft: ReportDraft): AiTriage {
  return analyzeReportDraft({
    imageLabel: draft.photo?.uri ?? "captured environmental issue",
    locationLabel: draft.location?.address ?? "",
    description: draft.description ?? "",
  });
}

export function generateSuggestedDescription(draft: ReportDraft): string {
  const category = draft.selectedCategory ?? draft.ai?.category ?? "Garbage Overflow";
  const address = draft.location?.address ?? "the confirmed location";

  return `A citizen reported ${category.toLowerCase()} at ${address}. Photo evidence was captured and AI triage marked the issue as ${draft.ai?.severity ?? "medium"} severity.`;
}

export function createReportFromDraft(draft: ReportDraft): CitizenReport {
  const ai = draft.ai ?? analyzeCapturedIssue(draft);
  const location: ConfirmedLocation = draft.location ?? {
    latitude: 0,
    longitude: 0,
    address: defaultLocation,
    source: "manual",
  };

  return createLocalReport(
    {
      imageLabel: draft.photo?.uri ?? "Captured report photo",
      locationLabel: location.address,
      description: draft.description ?? ai.cleanedDescription,
    },
    {
      ...ai,
      category: draft.selectedCategory ?? ai.category,
      cleanedDescription: draft.description ?? ai.cleanedDescription,
      locationNotes: location.address,
    },
  );
}

export function createLocalReport(input: DraftInput, ai: AiTriage): CitizenReport {
  const id = `eco-${Date.now()}`;

  return {
    id,
    incidentNumber: `INC${String(Date.now()).slice(-7)}`,
    serviceNowSysId: `mock-${id}`,
    status: "Submitted",
    title: ai.title,
    category: ai.category,
    description: ai.cleanedDescription,
    imageLabel: input.imageLabel,
    locationLabel: input.locationLabel || defaultLocation,
    submittedAt: new Date().toISOString(),
    publicComment: "Received by ServiceNow. Awaiting municipal triage.",
    ai,
  };
}

function buildTitle(category: IssueCategory) {
  switch (category) {
    case "Garbage Overflow":
      return "Overflowing garbage reported";
    case "Illegal Dumping":
      return "Possible illegal dumping reported";
    case "Water or Sewage Issue":
      return "Water or sewage issue reported";
    case "Air or Smoke Pollution":
      return "Air or smoke pollution reported";
    case "Road Blockage or Debris":
      return "Road debris or blockage reported";
    case "Damaged Public Asset":
      return "Damaged public asset reported";
  }
}
