import { router, useLocalSearchParams } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { FlowScaffold, flowStyles } from "@/components/FlowScaffold";
import { useReportFlowStore } from "@/store/report-flow";
import { theme } from "../../theme/theme";

export default function SuccessScreen() {
  const { reportId } = useLocalSearchParams<{ reportId?: string }>();
  const report = useReportFlowStore((state) => state.reports.find((item) => item.id === reportId) ?? state.reports[0]);
  const resetDraft = useReportFlowStore((state) => state.resetDraft);

  function submitAnother() {
    resetDraft();
    router.replace("/report/camera");
  }

  function goHome() {
    resetDraft();
    router.replace("/(tabs)/home");
  }

  return (
    <FlowScaffold title="Incident Logged" subtitle="Your report has been submitted to ServiceNow." step="Step 6 of 6">
      {/* Centered success checkmark with confetti particles */}
      <View style={styles.successContainer}>
        <View style={styles.successMark}>
          <Text style={styles.successIcon}>✓</Text>
        </View>
        <Text style={[styles.confetti, { top: 15, left: 35 }]}>🎉</Text>
        <Text style={[styles.confetti, { top: 25, right: 35 }]}>✨</Text>
        <Text style={[styles.confetti, { bottom: 20, left: 40 }]}>🟢</Text>
        <Text style={[styles.confetti, { bottom: 15, right: 40 }]}>🌱</Text>
        
        <Text style={styles.headline}>Incident Created Successfully!</Text>
        <Text style={styles.subtext}>Your report is now live in the system.</Text>
      </View>

      {/* Details Card */}
      <View style={flowStyles.card}>
        <Text style={flowStyles.label}>Incident Status Summary</Text>
        
        <View style={styles.incidentIdRow}>
          <Text style={styles.incidentLabel}>Incident ID</Text>
          <Text style={styles.incidentValue}>{report?.incidentNumber ?? "INC00123456"}</Text>
        </View>

        <View style={styles.separator} />

        <Detail label="Category" value={report?.category ?? "Illegal Dumping"} />
        <Detail label="Location" value={report?.locationLabel ?? "Juhu Beach, Mumbai"} />
        <Detail label="Status" value="New" />
        <Detail label="Estimated Response" value="24–48 Hours (Triage Active)" />
      </View>

      {/* Action Buttons */}
      <View style={styles.actions}>
        <Pressable 
          style={flowStyles.primaryButton} 
          onPress={() => router.push("/(tabs)/track")} 
          accessibilityRole="button"
        >
          <Text style={flowStyles.primaryText}>Track Incident</Text>
        </Pressable>

        <Pressable 
          style={flowStyles.secondaryButton} 
          onPress={submitAnother} 
          accessibilityRole="button"
        >
          <Text style={flowStyles.secondaryText}>Submit Another</Text>
        </Pressable>

        <Pressable 
          style={styles.ghostButton} 
          onPress={goHome} 
          accessibilityRole="button"
        >
          <Text style={styles.ghostText}>Back Home</Text>
        </Pressable>
      </View>
    </FlowScaffold>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.detailRow}>
      <Text style={styles.detailLabel}>{label}</Text>
      <Text style={styles.detailValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  successContainer: {
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 12,
    position: "relative",
  },
  successMark: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: theme.colors.success,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
    ...theme.shadows.soft,
    shadowColor: theme.colors.success,
    shadowOpacity: 0.15,
  },
  successIcon: {
    color: "#ffffff",
    fontSize: 52,
    fontWeight: "900",
  },
  confetti: {
    position: "absolute",
    fontSize: 18,
    opacity: 0.8,
  },
  headline: {
    fontSize: 20,
    fontWeight: "800",
    color: theme.colors.text,
    textAlign: "center",
    letterSpacing: -0.3,
  },
  subtext: {
    fontSize: 13,
    color: theme.colors.secondaryText,
    textAlign: "center",
    marginTop: 4,
  },
  incidentIdRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 4,
  },
  incidentLabel: {
    fontSize: 13,
    fontWeight: "700",
    color: theme.colors.text,
  },
  incidentValue: {
    color: theme.colors.primary,
    fontSize: 18,
    fontWeight: "800",
  },
  separator: {
    height: 1,
    backgroundColor: theme.colors.divider,
    marginVertical: 4,
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 6,
  },
  detailLabel: {
    color: theme.colors.secondaryText,
    fontSize: 12,
    fontWeight: "600",
  },
  detailValue: {
    color: theme.colors.text,
    fontSize: 13,
    fontWeight: "700",
  },
  actions: {
    gap: 10,
    marginTop: 8,
  },
  ghostButton: {
    height: 48,
    borderRadius: theme.borderRadius.button,
    alignItems: "center",
    justifyContent: "center",
  },
  ghostText: {
    color: theme.colors.secondaryText,
    fontSize: 14,
    fontWeight: "700",
  },
});
