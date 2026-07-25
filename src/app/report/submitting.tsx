import { router } from "expo-router";
import { useEffect, useState } from "react";
import { StyleSheet, Text, View, ActivityIndicator } from "react-native";

import { FlowScaffold } from "@/components/FlowScaffold";
import { createReportFromDraft } from "@/services/ecosentinel";
import { useReportFlowStore } from "@/store/report-flow";
import { theme } from "../../theme/theme";

const stages = [
  "Uploading Image",
  "Running AI Analysis",
  "Creating ServiceNow Incident",
  "Saving Metadata",
];

export default function SubmittingScreen() {
  const draft = useReportFlowStore((state) => state.draft);
  const addReport = useReportFlowStore((state) => state.addReport);
  
  // We mock a timeline progression.
  // Stage 0: Uploading Image (Completed)
  // Stage 1: Running AI Analysis (Completed)
  // Stage 2: Creating ServiceNow Incident (In Progress)
  // Stage 3: Saving Metadata (Pending)
  const [activeStage, setActiveStage] = useState(2);

  useEffect(() => {
    const timer = setTimeout(() => {
      // Complete all and proceed to success screen
      setActiveStage(4);
      const report = createReportFromDraft(draft);
      addReport(report);
      router.replace({
        pathname: "/report/success",
        params: { reportId: report.id },
      });
    }, 3000);

    return () => clearTimeout(timer);
  }, [addReport, draft]);

  return (
    <FlowScaffold 
      title="Submitting Report" 
      subtitle="Please wait while we process your report." 
      step="Step 5 of 6"
    >
      <View style={styles.contentWrapper}>
        {/* Timeline container */}
        <View style={styles.timelineCard}>
          {stages.map((stage, index) => {
            const isCompleted = index < activeStage;
            const isInProgress = index === activeStage;
            const isPending = index > activeStage;

            return (
              <View key={stage} style={styles.stageRow}>
                {/* Visual line connecting timeline indicators */}
                {index < stages.length - 1 && (
                  <View style={[styles.timelineLine, isCompleted && styles.timelineLineActive]} />
                )}

                {/* Timeline status indicator */}
                <View style={[
                  styles.statusCircle,
                  isCompleted && styles.statusCircleCompleted,
                  isInProgress && styles.statusCircleProgress,
                  isPending && styles.statusCirclePending,
                ]}>
                  {isCompleted ? (
                    <Text style={styles.checkIcon}>✓</Text>
                  ) : isInProgress ? (
                    <ActivityIndicator size="small" color="#ffffff" />
                  ) : (
                    <View style={styles.pendingDot} />
                  )}
                </View>

                {/* Stage description label */}
                <View style={styles.stageTextContainer}>
                  <Text style={[
                    styles.stageTitle,
                    isCompleted && styles.stageTitleCompleted,
                    isInProgress && styles.stageTitleProgress,
                    isPending && styles.stageTitlePending,
                  ]}>
                    {stage}
                  </Text>
                  <Text style={styles.stageStatusLabel}>
                    {isCompleted ? "Completed" : isInProgress ? "In Progress" : "Pending"}
                  </Text>
                </View>
              </View>
            );
          })}
        </View>

        {/* Eco-themed footer illustration graphic */}
        <View style={styles.illustrationWrapper}>
          <View style={styles.hillsContainer}>
            <View style={[styles.hill, styles.hillBack]} />
            <View style={[styles.hill, styles.hillFront]} />
          </View>
          
          <View style={styles.citySilhouette}>
            {/* Skyline buildings mock blocks */}
            <View style={[styles.building, { height: 60, width: 22 }]} />
            <View style={[styles.building, { height: 85, width: 30 }]} />
            <View style={[styles.building, { height: 70, width: 26 }]} />
            <View style={[styles.building, { height: 95, width: 34 }]} />
          </View>

          {/* Wind turbine mock graphics */}
          <View style={[styles.turbine, { left: "15%" }]}>
            <View style={styles.turbineMast} />
            <View style={styles.turbineBlade} />
          </View>
          <View style={[styles.turbine, { right: "20%", transform: [{ scale: 0.8 }] }]}>
            <View style={styles.turbineMast} />
            <View style={styles.turbineBlade} />
          </View>

          {/* Emojis representing trees and leaves */}
          <Text style={[styles.treeEmoji, { left: "30%" }]}>🌲</Text>
          <Text style={[styles.treeEmoji, { right: "35%" }]}>🌳</Text>
          <Text style={[styles.leafEmoji, { left: "10%" }]}>🍃</Text>
          <Text style={[styles.leafEmoji, { right: "12%" }]}>🍁</Text>
        </View>
      </View>
    </FlowScaffold>
  );
}

const styles = StyleSheet.create({
  contentWrapper: {
    flex: 1,
    justifyContent: "space-between",
  },
  timelineCard: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.card,
    borderWidth: 1,
    borderColor: theme.colors.divider,
    padding: 24,
    gap: 20,
    ...theme.shadows.soft,
  },
  stageRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    position: "relative",
  },
  timelineLine: {
    position: "absolute",
    left: 17,
    top: 36,
    width: 2,
    height: 38,
    backgroundColor: theme.colors.divider,
    zIndex: 1,
  },
  timelineLineActive: {
    backgroundColor: theme.colors.success,
  },
  statusCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 2,
  },
  statusCircleCompleted: {
    backgroundColor: theme.colors.success,
  },
  statusCircleProgress: {
    backgroundColor: theme.colors.primary,
  },
  statusCirclePending: {
    backgroundColor: "#F1F5F9",
    borderWidth: 2,
    borderColor: theme.colors.divider,
  },
  checkIcon: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "800",
  },
  pendingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#94a3b8",
  },
  stageTextContainer: {
    flex: 1,
  },
  stageTitle: {
    fontSize: 15,
    fontWeight: "700",
  },
  stageTitleCompleted: {
    color: theme.colors.text,
  },
  stageTitleProgress: {
    color: theme.colors.primary,
  },
  stageTitlePending: {
    color: theme.colors.secondaryText,
  },
  stageStatusLabel: {
    fontSize: 11,
    color: theme.colors.secondaryText,
    fontWeight: "500",
    marginTop: 2,
  },
  illustrationWrapper: {
    height: 140,
    position: "relative",
    overflow: "hidden",
    backgroundColor: "rgba(34, 197, 94, 0.03)",
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "rgba(15, 118, 110, 0.08)",
  },
  hillsContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  hill: {
    position: "absolute",
    borderRadius: 300,
  },
  hillBack: {
    bottom: -150,
    left: -100,
    width: 500,
    height: 250,
    backgroundColor: "rgba(34, 197, 94, 0.08)",
  },
  hillFront: {
    bottom: -160,
    right: -100,
    width: 450,
    height: 230,
    backgroundColor: "rgba(15, 118, 110, 0.08)",
  },
  citySilhouette: {
    flexDirection: "row",
    alignItems: "flex-end",
    position: "absolute",
    bottom: 0,
    left: 20,
    right: 20,
    justifyContent: "space-between",
    opacity: 0.12,
  },
  building: {
    backgroundColor: theme.colors.primary,
    borderTopLeftRadius: 3,
    borderTopRightRadius: 3,
  },
  turbine: {
    position: "absolute",
    bottom: 0,
    alignItems: "center",
  },
  turbineMast: {
    width: 2,
    height: 48,
    backgroundColor: "rgba(15, 118, 110, 0.25)",
  },
  turbineBlade: {
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 1.5,
    borderColor: "rgba(15, 118, 110, 0.25)",
    borderStyle: "dashed",
    position: "absolute",
    top: -7,
  },
  treeEmoji: {
    position: "absolute",
    bottom: 6,
    fontSize: 22,
    opacity: 0.8,
  },
  leafEmoji: {
    position: "absolute",
    top: 14,
    fontSize: 16,
    opacity: 0.6,
  },
});
