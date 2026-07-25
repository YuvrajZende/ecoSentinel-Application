import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { 
  StyleSheet, 
  Text, 
  View, 
  ScrollView, 
  Pressable, 
  Dimensions, 
  ActivityIndicator 
} from "react-native";
import { Image } from "expo-image";
import { SafeAreaView } from "react-native-safe-area-context";

import { useReportFlowStore } from "@/store/report-flow";
import { theme } from "../../theme/theme";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

export default function IncidentDetailsScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const report = useReportFlowStore((state) => state.reports.find((item) => item.id === id) ?? state.reports[0]);

  const [activeImageIndex, setActiveImageIndex] = useState(0);

  if (!report) {
    return (
      <SafeAreaView style={styles.errorShell}>
        <Text style={styles.errorText}>Report not found</Text>
        <Pressable style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backBtnText}>Go Back</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  // Parse images. If the report has a valid photo uri, use it. Otherwise, use a default array
  const imageSources = report.imageLabel.includes("http") || report.imageLabel.includes("file://")
    ? [report.imageLabel]
    : ["https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?w=600&auto=format&fit=crop"];

  const timelineStages = [
    { title: "Incident Created", desc: "Report logged in ServiceNow database", status: "completed", time: "10:12 AM" },
    { title: "Under Review", desc: "AI triage classification verified by supervisor", status: "completed", time: "10:14 AM" },
    { title: "Assigned to Field Team", desc: "Sent dispatch ticket to Sanitation Division", status: "completed", time: "10:20 AM" },
    { title: "In Progress", desc: "Response unit dispatched to Juhu Beach site", status: "active", time: "10:45 AM" },
    { title: "Resolved", desc: "Citizen verification sign-off logged", status: "pending", time: "" },
  ];

  const handleScroll = (event: any) => {
    const slide = Math.round(event.nativeEvent.contentOffset.x / SCREEN_WIDTH);
    if (slide !== activeImageIndex) {
      setActiveImageIndex(slide);
    }
  };

  return (
    <SafeAreaView style={styles.shell}>
      {/* Top Header */}
      <View style={styles.header}>
        <Pressable style={styles.headerBtn} onPress={() => router.back()}>
          <Text style={styles.headerBtnText}>‹</Text>
        </Pressable>
        <Text style={styles.title}>Incident Details</Text>
        <Pressable style={styles.headerBtn}>
          <Text style={styles.moreIcon}>•••</Text>
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Incident Name and Status Tag */}
        <View style={styles.incidentOverview}>
          <Text style={styles.incidentId}>{report.incidentNumber ?? "INC00123456"}</Text>
          <View style={styles.statusPill}>
            <Text style={styles.statusText}>{report.status}</Text>
          </View>
        </View>

        {/* Carousel Image Evidence Gallery */}
        <View style={styles.carouselContainer}>
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onScroll={handleScroll}
            scrollEventThrottle={16}
            style={styles.carouselScroll}
          >
            {imageSources.map((uri, idx) => (
              <Image 
                key={idx} 
                source={{ uri }} 
                style={styles.carouselImage} 
                contentFit="cover"
              />
            ))}
          </ScrollView>

          {/* Dots Indicator */}
          {imageSources.length > 1 && (
            <View style={styles.dotsRow}>
              {imageSources.map((_, idx) => (
                <View 
                  key={idx} 
                  style={[styles.dot, activeImageIndex === idx && styles.dotActive]} 
                />
              ))}
            </View>
          )}
        </View>

        {/* Dynamic Timeline tracker */}
        <Text style={styles.sectionHeader}>Activity Timeline</Text>
        <View style={styles.card}>
          {timelineStages.map((stage, index) => {
            const isCompleted = stage.status === "completed";
            const isActive = stage.status === "active";
            const isPending = stage.status === "pending";

            return (
              <View key={stage.title} style={styles.timelineRow}>
                {index < timelineStages.length - 1 && (
                  <View style={[styles.timelineLine, isCompleted && styles.timelineLineActive]} />
                )}

                <View style={[
                  styles.timelineDot,
                  isCompleted && styles.timelineDotCompleted,
                  isActive && styles.timelineDotActive,
                  isPending && styles.timelineDotPending
                ]}>
                  {isCompleted ? (
                    <Text style={styles.checkIcon}>✓</Text>
                  ) : isActive ? (
                    <ActivityIndicator size="small" color="#ffffff" />
                  ) : (
                    <View style={styles.pendingIndicatorDot} />
                  )}
                </View>

                <View style={styles.timelineTextGroup}>
                  <View style={styles.timelineHeaderRow}>
                    <Text style={[styles.timelineTitle, isActive && styles.timelineTitleActive]}>
                      {stage.title}
                    </Text>
                    {stage.time ? <Text style={styles.timelineTime}>{stage.time}</Text> : null}
                  </View>
                  <Text style={styles.timelineDesc}>{stage.desc}</Text>
                </View>
              </View>
            );
          })}
        </View>

        {/* AI Analytics Metadata Card */}
        <Text style={styles.sectionHeader}>AI Incident Analytics</Text>
        <View style={styles.card}>
          <DetailRow label="Issue Category" value={report.category} />
          <DetailRow label="Assigned Department" value="Sanitation & Waste Response" />
          <DetailRow label="Severity Level" value={report.ai?.severity?.toUpperCase() ?? "MEDIUM"} />
          <DetailRow label="AI Confidence Score" value={`${Math.round((report.ai?.confidence ?? 0.86) * 100)}%`} />
          <DetailRow label="Location Coordinate" value={`${report.ai?.locationNotes ?? "Juhu Beach, Mumbai"}`} />
          <DetailRow label="Estimated Resolution" value="24 - 48 Hours" />
        </View>

        {/* View on Map Sticky Button */}
        <Pressable 
          style={styles.mapButton}
          onPress={() => router.push("/report/location")}
        >
          <Text style={styles.mapButtonText}>🗺️ View on Map</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.detailRow}>
      <Text style={styles.detailLabel}>{label}</Text>
      <Text style={styles.detailValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  shell: {
    flex: 1,
    backgroundColor: theme.colors.secondaryBackground,
  },
  header: {
    height: 56,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    marginTop: 6,
  },
  headerBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.card,
    borderWidth: 1,
    borderColor: theme.colors.divider,
    alignItems: "center",
    justifyContent: "center",
  },
  headerBtnText: {
    fontSize: 28,
    color: theme.colors.text,
    lineHeight: 28,
    top: -2,
  },
  title: {
    fontSize: 18,
    fontWeight: "800",
    color: theme.colors.text,
    letterSpacing: -0.3,
  },
  moreIcon: {
    fontSize: 12,
    color: theme.colors.text,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 40,
    gap: 20,
  },
  incidentOverview: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: -4,
  },
  incidentId: {
    fontSize: 22,
    fontWeight: "800",
    color: theme.colors.text,
    letterSpacing: -0.5,
  },
  statusPill: {
    backgroundColor: "rgba(245, 158, 11, 0.08)",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
  },
  statusText: {
    color: theme.colors.warning,
    fontSize: 11,
    fontWeight: "700",
    textTransform: "uppercase",
  },
  carouselContainer: {
    height: 200,
    borderRadius: theme.borderRadius.image,
    overflow: "hidden",
    backgroundColor: theme.colors.card,
    borderWidth: 1,
    borderColor: theme.colors.divider,
    ...theme.shadows.soft,
    position: "relative",
  },
  carouselScroll: {
    flex: 1,
  },
  carouselImage: {
    width: SCREEN_WIDTH - 50,
    height: 200,
  },
  dotsRow: {
    position: "absolute",
    bottom: 12,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "center",
    gap: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "rgba(255,255,255,0.4)",
  },
  dotActive: {
    backgroundColor: "#ffffff",
    width: 12,
  },
  sectionHeader: {
    fontSize: 13,
    fontWeight: "700",
    color: theme.colors.secondaryText,
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: -8,
  },
  card: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.card,
    borderWidth: 1,
    borderColor: theme.colors.divider,
    padding: 20,
    gap: 16,
    ...theme.shadows.soft,
  },
  timelineRow: {
    flexDirection: "row",
    gap: 16,
    position: "relative",
  },
  timelineLine: {
    position: "absolute",
    left: 15,
    top: 32,
    width: 2,
    height: 38,
    backgroundColor: theme.colors.divider,
    zIndex: 1,
  },
  timelineLineActive: {
    backgroundColor: theme.colors.success,
  },
  timelineDot: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 2,
  },
  timelineDotCompleted: {
    backgroundColor: theme.colors.success,
  },
  timelineDotActive: {
    backgroundColor: theme.colors.primary,
  },
  timelineDotPending: {
    backgroundColor: "#F1F5F9",
    borderWidth: 1.5,
    borderColor: theme.colors.divider,
  },
  checkIcon: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "800",
  },
  pendingIndicatorDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#cbd5e1",
  },
  timelineTextGroup: {
    flex: 1,
    justifyContent: "center",
  },
  timelineHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  timelineTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: theme.colors.text,
  },
  timelineTitleActive: {
    color: theme.colors.primary,
  },
  timelineTime: {
    fontSize: 11,
    color: theme.colors.secondaryText,
    fontWeight: "500",
  },
  timelineDesc: {
    fontSize: 12,
    color: theme.colors.secondaryText,
    marginTop: 2,
    lineHeight: 16,
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "rgba(229, 231, 235, 0.5)",
    paddingVertical: 10,
  },
  detailLabel: {
    color: theme.colors.secondaryText,
    fontSize: 13,
    fontWeight: "500",
  },
  detailValue: {
    color: theme.colors.text,
    fontSize: 13,
    fontWeight: "700",
  },
  mapButton: {
    height: 52,
    backgroundColor: theme.colors.primary,
    borderRadius: theme.borderRadius.button,
    alignItems: "center",
    justifyContent: "center",
    ...theme.shadows.soft,
  },
  mapButtonText: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "700",
  },
  errorShell: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.colors.secondaryBackground,
    gap: 16,
  },
  errorText: {
    fontSize: 16,
    fontWeight: "700",
    color: theme.colors.text,
  },
  backBtn: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: theme.colors.primary,
    borderRadius: 20,
  },
  backBtnText: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "700",
  },
});
