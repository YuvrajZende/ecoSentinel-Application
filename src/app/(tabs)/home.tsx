import React from "react";
import { 
  Dimensions, 
  FlatList, 
  Pressable, 
  StyleSheet, 
  Text, 
  View 
} from "react-native";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

import { useReportFlowStore } from "@/store/report-flow";
import { theme } from "../../theme/theme";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

export default function HomeScreen() {
  const reports = useReportFlowStore((state) => state.reports);
  
  // Calculate synthetic stats
  const submittedCount = reports.length;
  const resolvedCount = reports.filter(r => r.status.toLowerCase() === "resolved").length;
  const pendingCount = submittedCount - resolvedCount;
  const aiSuccessRate = submittedCount > 0 ? "94%" : "0%";

  const quickActions = [
    { id: "report", title: "Report Issue", desc: "Start AI visual triage", icon: "📸", route: "/report/camera" as const },
    { id: "track", title: "Track Incident", desc: "View ServiceNow logs", icon: "📋", route: "/(tabs)/track" as const },
    { id: "emergency", title: "Quick Contact", desc: "Municipal dispatch lines", icon: "📞", route: null },
  ];

  const announcements = [
    { id: "1", title: "Park Cleanup Drive", date: "Today", text: "Join the local neighborhood green initiative starting tomorrow 8 AM." },
    { id: "2", title: "AI Model Upgraded", date: "2 days ago", text: "Visual categorization accuracy increased by 14% for road blockages." }
  ];

  return (
    <SafeAreaView style={styles.shell}>
      <FlatList
        data={[]}
        renderItem={null}
        contentContainerStyle={styles.scrollContent}
        ListHeaderComponent={
          <View style={styles.innerContainer}>
            {/* Header Greeting */}
            <View style={styles.header}>
              <View>
                <Text style={styles.greeting}>Welcome back,</Text>
                <Text style={styles.name}>Citizen Reporter</Text>
              </View>
              <Pressable 
                style={styles.avatarCircle}
                onPress={() => router.push("/notifications" as any)}
              >
                <Text style={styles.avatarText}>CR</Text>
              </Pressable>
            </View>

            {/* Statistics Row */}
            <View style={styles.statsContainer}>
              <View style={styles.statsRow}>
                <StatCard label="Submitted" value={String(submittedCount)} color={theme.colors.primary} />
                <StatCard label="Resolved" value={String(resolvedCount)} color={theme.colors.success} />
              </View>
              <View style={styles.statsRow}>
                <StatCard label="Pending" value={String(pendingCount)} color={theme.colors.warning} />
                <StatCard label="AI Match" value={aiSuccessRate} color="#06B6D4" />
              </View>
            </View>

            {/* Quick Actions */}
            <Text style={styles.sectionTitle}>Quick Actions</Text>
            <View style={styles.actionsContainer}>
              {quickActions.map(action => (
                <Pressable
                  key={action.id}
                  style={styles.actionCard}
                  onPress={() => action.route && router.push(action.route)}
                >
                  <View style={styles.actionIconContainer}>
                    <Text style={styles.actionIcon}>{action.icon}</Text>
                  </View>
                  <View style={styles.actionText}>
                    <Text style={styles.actionTitle}>{action.title}</Text>
                    <Text style={styles.actionDesc}>{action.desc}</Text>
                  </View>
                  <Text style={styles.actionChevron}>→</Text>
                </Pressable>
              ))}
            </View>

            {/* Nearby Map Area Preview */}
            <Text style={styles.sectionTitle}>Local Active Zones</Text>
            <View style={styles.mapPreviewCard}>
              <View style={styles.mapPlaceholder}>
                <Text style={styles.mapEmoji}>🗺️</Text>
                <Text style={styles.mapText}>GPS Map View</Text>
                <Text style={styles.mapSubtext}>
                  {submittedCount} active reports in your 1.5km proximity
                </Text>
              </View>
            </View>

            {/* Community Announcements */}
            <Text style={styles.sectionTitle}>Latest Activity</Text>
            <View style={styles.announcementsContainer}>
              {announcements.map(item => (
                <View key={item.id} style={styles.announcementCard}>
                  <View style={styles.announcementHeader}>
                    <Text style={styles.announcementTitle}>{item.title}</Text>
                    <Text style={styles.announcementDate}>{item.date}</Text>
                  </View>
                  <Text style={styles.announcementBody}>{item.text}</Text>
                </View>
              ))}
            </View>
          </View>
        }
      />
    </SafeAreaView>
  );
}

function StatCard({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <View style={styles.statCard}>
      <Text style={[styles.statValue, { color }]}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  shell: {
    flex: 1,
    backgroundColor: theme.colors.secondaryBackground,
  },
  scrollContent: {
    paddingBottom: 110, // Padding to avoid overlay on navbar
  },
  innerContainer: {
    paddingHorizontal: 24,
    paddingTop: 16,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 28,
  },
  greeting: {
    fontSize: 15,
    fontWeight: "500",
    color: theme.colors.secondaryText,
  },
  name: {
    fontSize: 26,
    fontWeight: "800",
    color: theme.colors.text,
    letterSpacing: -0.5,
  },
  avatarCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "rgba(15, 118, 110, 0.08)",
    borderWidth: 1.5,
    borderColor: "rgba(15, 118, 110, 0.2)",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    fontSize: 14,
    fontWeight: "700",
    color: theme.colors.primary,
  },
  statsContainer: {
    gap: 12,
    marginBottom: 28,
  },
  statsRow: {
    flexDirection: "row",
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.card - 4,
    padding: 16,
    borderWidth: 1,
    borderColor: theme.colors.divider,
    ...theme.shadows.soft,
  },
  statValue: {
    fontSize: 24,
    fontWeight: "800",
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: theme.colors.secondaryText,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: theme.colors.text,
    letterSpacing: -0.3,
    marginBottom: 16,
    marginTop: 8,
  },
  actionsContainer: {
    gap: 12,
    marginBottom: 28,
  },
  actionCard: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.card,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: theme.colors.divider,
    ...theme.shadows.soft,
  },
  actionIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: "rgba(15, 118, 110, 0.06)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 16,
  },
  actionIcon: {
    fontSize: 20,
  },
  actionText: {
    flex: 1,
  },
  actionTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: theme.colors.text,
    marginBottom: 2,
  },
  actionDesc: {
    fontSize: 12,
    color: theme.colors.secondaryText,
  },
  actionChevron: {
    fontSize: 18,
    color: theme.colors.secondaryText,
    fontWeight: "600",
  },
  mapPreviewCard: {
    height: 160,
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.card,
    borderWidth: 1,
    borderColor: theme.colors.divider,
    overflow: "hidden",
    marginBottom: 28,
    ...theme.shadows.soft,
  },
  mapPlaceholder: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F1F5F9",
  },
  mapEmoji: {
    fontSize: 32,
    marginBottom: 6,
  },
  mapText: {
    fontSize: 14,
    fontWeight: "700",
    color: theme.colors.text,
  },
  mapSubtext: {
    fontSize: 11,
    color: theme.colors.secondaryText,
    marginTop: 2,
  },
  announcementsContainer: {
    gap: 12,
  },
  announcementCard: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.card - 4,
    padding: 16,
    borderWidth: 1,
    borderColor: theme.colors.divider,
    ...theme.shadows.soft,
  },
  announcementHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 8,
  },
  announcementTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: theme.colors.text,
    flex: 1,
    marginRight: 10,
  },
  announcementDate: {
    fontSize: 11,
    color: theme.colors.secondaryText,
    fontWeight: "500",
  },
  announcementBody: {
    fontSize: 13,
    color: "#475569",
    lineHeight: 18,
  },
});
