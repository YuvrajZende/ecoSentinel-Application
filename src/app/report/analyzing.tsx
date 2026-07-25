import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, View, ActivityIndicator } from "react-native";

import { FlowScaffold, flowStyles } from "@/components/FlowScaffold";
import { analyzeCapturedIssue } from "@/services/ecosentinel";
import { useReportFlowStore } from "@/store/report-flow";
import { issueCategories } from "@/types/ecosentinel";
import { theme } from "../../theme/theme";

const progressSteps = ["Reading photo", "Classifying issue", "Estimating severity", "Preparing summary"];

export default function AnalyzingScreen() {
  const draft = useReportFlowStore((state) => state.draft);
  const setAi = useReportFlowStore((state) => state.setAi);
  const setCategory = useReportFlowStore((state) => state.setCategory);
  const [isAnalyzing, setIsAnalyzing] = useState(true);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const timers = progressSteps.map((_, index) =>
      setTimeout(() => setActiveStep(index), 450 + index * 420),
    );
    const done = setTimeout(() => {
      const ai = analyzeCapturedIssue(draft);
      setAi(ai);
      setIsAnalyzing(false);
    }, 2200);

    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(done);
    };
  }, [draft, setAi]);

  if (isAnalyzing || !draft.ai) {
    return (
      <FlowScaffold title="Analyzing Photo" subtitle="AI is preparing the report details for you." step="Step 2 of 6">
        <View style={styles.loaderCard}>
          <View style={styles.spinnerContainer}>
            <ActivityIndicator size="large" color={theme.colors.primary} />
            <Text style={styles.spinnerLabel}>AI Processing</Text>
          </View>
          
          <View style={styles.progressContainer}>
            {progressSteps.map((step, index) => {
              const active = index <= activeStep;
              const current = index === activeStep;
              return (
                <View key={step} style={[styles.progressRow, active && styles.progressRowActive]}>
                  <View style={[styles.dot, active && styles.dotActive, current && styles.dotCurrent]} />
                  <Text style={[styles.progressText, active && styles.progressTextActive]}>{step}</Text>
                </View>
              );
            })}
          </View>
        </View>
      </FlowScaffold>
    );
  }

  const lowConfidence = draft.ai.confidence < 0.8;

  return (
    <FlowScaffold
      title={lowConfidence ? "Confirm Category" : "AI Detected Issue"}
      subtitle="You stay in control. Confirm or change the classification before we continue."
      step="Step 2 of 6"
      onBack={() => router.back()}
    >
      <View style={flowStyles.card}>
        <Text style={flowStyles.label}>Suggested Report</Text>
        <Text style={styles.predictionTitle}>{draft.ai.title}</Text>
        <Text style={flowStyles.body}>{draft.ai.cleanedDescription}</Text>
        
        <View style={styles.scoreRow}>
          <Badge label={draft.ai.severity.toUpperCase()} type={draft.ai.severity} />
          <Badge label={`${Math.round(draft.ai.confidence * 100)}% Confidence`} type="confidence" />
        </View>
      </View>

      <Text style={styles.gridSectionHeader}>Correct Category if different:</Text>

      <View style={styles.categoryGrid}>
        {issueCategories.map((category) => {
          const selected = (draft.selectedCategory ?? draft.ai?.category) === category;
          return (
            <Pressable
              key={category}
              style={[styles.categoryChip, selected && styles.categoryChipSelected]}
              onPress={() => setCategory(category)}
              accessibilityRole="button"
              accessibilityLabel={`Select ${category}`}
            >
              <Text style={[styles.categoryText, selected && styles.categoryTextSelected]}>{category}</Text>
            </Pressable>
          );
        })}
      </View>

      <Pressable style={flowStyles.primaryButton} onPress={() => router.push("/report/location")} accessibilityRole="button">
        <Text style={flowStyles.primaryText}>Confirm and set location</Text>
      </Pressable>
    </FlowScaffold>
  );
}

function Badge({ label, type }: { label: string; type: string }) {
  const getBadgeStyle = () => {
    switch (type.toLowerCase()) {
      case "high":
      case "critical":
        return { bg: "rgba(220, 38, 38, 0.08)", text: theme.colors.critical };
      case "medium":
      case "warning":
        return { bg: "rgba(245, 158, 11, 0.08)", text: theme.colors.warning };
      case "confidence":
        return { bg: "rgba(15, 118, 110, 0.08)", text: theme.colors.primary };
      default:
        return { bg: "rgba(34, 197, 94, 0.08)", text: theme.colors.success };
    }
  };

  const badgeStyle = getBadgeStyle();

  return (
    <View style={[styles.badge, { backgroundColor: badgeStyle.bg }]}>
      <Text style={[styles.badgeText, { color: badgeStyle.text }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  loaderCard: {
    flex: 1,
    justifyContent: "center",
    gap: 32,
    paddingBottom: 40,
  },
  spinnerContainer: {
    alignSelf: "center",
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: theme.colors.card,
    borderWidth: 1,
    borderColor: theme.colors.divider,
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    ...theme.shadows.soft,
  },
  spinnerLabel: {
    fontSize: 12,
    fontWeight: "700",
    color: theme.colors.primary,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  progressContainer: {
    gap: 12,
  },
  progressRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.button,
    padding: 16,
    borderWidth: 1,
    borderColor: theme.colors.divider,
    opacity: 0.5,
  },
  progressRowActive: {
    opacity: 1,
    ...theme.shadows.soft,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#cbd5e1",
  },
  dotActive: {
    backgroundColor: theme.colors.primary,
  },
  dotCurrent: {
    backgroundColor: theme.colors.success,
  },
  progressText: {
    color: theme.colors.secondaryText,
    fontSize: 14,
    fontWeight: "600",
  },
  progressTextActive: {
    color: theme.colors.text,
    fontWeight: "700",
  },
  predictionTitle: {
    color: theme.colors.text,
    fontSize: 22,
    fontWeight: "800",
    letterSpacing: -0.3,
  },
  scoreRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 4,
  },
  badge: {
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  gridSectionHeader: {
    fontSize: 13,
    fontWeight: "700",
    color: theme.colors.secondaryText,
    marginTop: 8,
    marginBottom: -4,
  },
  categoryGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginBottom: 8,
  },
  categoryChip: {
    minHeight: 44,
    borderRadius: 22,
    backgroundColor: theme.colors.card,
    borderColor: theme.colors.divider,
    borderWidth: 1,
    paddingHorizontal: 16,
    justifyContent: "center",
  },
  categoryChipSelected: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
    ...theme.shadows.soft,
  },
  categoryText: {
    color: "#475569",
    fontSize: 13,
    fontWeight: "600",
  },
  categoryTextSelected: {
    color: "#ffffff",
    fontWeight: "700",
  },
});
