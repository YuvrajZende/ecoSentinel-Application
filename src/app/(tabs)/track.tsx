import { router } from "expo-router";
import { useState } from "react";
import { 
  FlatList, 
  Pressable, 
  StyleSheet, 
  Text, 
  TextInput, 
  View, 
  ScrollView 
} from "react-native";
import { Image } from "expo-image";
import { SafeAreaView } from "react-native-safe-area-context";

import { useReportFlowStore } from "@/store/report-flow";
import { CitizenReport } from "@/types/ecosentinel";
import { theme } from "../../theme/theme";

export default function TrackScreen() {
  const reports = useReportFlowStore((state) => state.reports);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("All");

  const filters = ["All", "Pending", "In Progress", "Resolved"];

  const filteredReports = reports.filter((report) => {
    // Filter by tab choice
    const matchesFilter =
      selectedFilter === "All" ||
      (selectedFilter === "Pending" && report.status.toLowerCase() === "submitted") ||
      (selectedFilter === "In Progress" && report.status.toLowerCase() === "in progress") ||
      (selectedFilter === "Resolved" && report.status.toLowerCase() === "resolved");

    // Filter by search text query
    const matchesSearch =
      report.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      report.incidentNumber?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      report.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      report.locationLabel.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  return (
    <SafeAreaView style={styles.shell}>
      {/* Title Header with search action */}
      <View style={styles.header}>
        <Text style={styles.title}>My Reports</Text>
        <Pressable style={styles.headerIconContainer}>
          <Text style={styles.headerIcon}>🔍</Text>
        </Pressable>
      </View>

      {/* Rounded search bar */}
      <View style={styles.searchBarContainer}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search reports..."
          placeholderTextColor={theme.colors.secondaryText}
          style={styles.searchInput}
          accessibilityLabel="Search reports"
        />
      </View>

      {/* Horizontally scrollable row of filter chips */}
      <View style={styles.filterOuter}>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false} 
          contentContainerStyle={styles.filterScroll}
        >
          {filters.map((filter) => {
            const isSelected = selectedFilter === filter;
            return (
              <Pressable
                key={filter}
                style={[styles.filterChip, isSelected && styles.filterChipActive]}
                onPress={() => setSelectedFilter(filter)}
              >
                <Text style={[styles.filterText, isSelected && styles.filterTextActive]}>
                  {filter}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      {/* Incident List */}
      <FlatList
        data={filteredReports}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => <ReportCard report={item} />}
        ListEmptyComponent={
          <View style={styles.emptyCard}>
            <Text style={styles.emptyIcon}>📂</Text>
            <Text style={styles.emptyTitle}>No matching reports</Text>
            <Text style={styles.emptyBody}>
              Try refining your search terms or choosing a different filter category.
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

function ReportCard({ report }: { report: CitizenReport }) {
  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "submitted":
      case "pending":
        return { bg: "rgba(15, 118, 110, 0.08)", text: theme.colors.primary };
      case "in progress":
      case "in_progress":
        return { bg: "rgba(245, 158, 11, 0.08)", text: theme.colors.warning };
      case "resolved":
        return { bg: "rgba(34, 197, 150, 0.08)", text: theme.colors.success };
      default:
        return { bg: "rgba(117, 117, 117, 0.08)", text: theme.colors.secondaryText };
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity.toLowerCase()) {
      case "high":
      case "critical":
        return { bg: "rgba(220, 38, 38, 0.08)", text: theme.colors.critical };
      case "medium":
        return { bg: "rgba(245, 158, 11, 0.08)", text: theme.colors.warning };
      default:
        return { bg: "rgba(34, 197, 94, 0.08)", text: theme.colors.success };
    }
  };

  const statusStyle = getStatusColor(report.status);
  const severityValue = report.ai?.severity ?? "medium";
  const severityStyle = getSeverityColor(severityValue);

  // Parse submit date
  const submitDate = report.submittedAt 
    ? new Date(report.submittedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })
    : "Just now";

  return (
    <Pressable 
      style={styles.card}
      onPress={() => router.push(`/report/${report.id}` as any)}
      accessibilityRole="button"
      accessibilityLabel={`View details for ${report.incidentNumber}`}
    >
      {/* Thumbnail */}
      <View style={styles.thumbnailContainer}>
        {report.imageLabel.includes("http") || report.imageLabel.includes("file://") ? (
          <Image 
            source={{ uri: report.imageLabel }} 
            style={styles.thumbnail}
            contentFit="cover"
          />
        ) : (
          <View style={styles.thumbnailFallback}>
            <Text style={styles.fallbackEmoji}>🌱</Text>
          </View>
        )}
      </View>

      {/* Meta Text */}
      <View style={styles.cardRight}>
        <View style={styles.cardHeader}>
          <Text style={styles.incidentId}>{report.incidentNumber ?? "INC Pending"}</Text>
          <Text style={styles.dateLabel}>{submitDate}</Text>
        </View>

        <Text style={styles.cardTitle}>{report.title}</Text>
        <Text style={styles.locationLabel} numberOfLines={1}>📍 {report.locationLabel}</Text>

        <View style={styles.badgeRow}>
          <View style={[styles.badge, { backgroundColor: severityStyle.bg }]}>
            <Text style={[styles.badgeText, { color: severityStyle.text }]}>
              {severityValue}
            </Text>
          </View>

          <View style={[styles.badge, { backgroundColor: statusStyle.bg }]}>
            <Text style={[styles.badgeText, { color: statusStyle.text }]}>
              {report.status}
            </Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  shell: {
    flex: 1,
    backgroundColor: theme.colors.secondaryBackground,
  },
  header: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: {
    color: theme.colors.text,
    fontSize: 28,
    fontWeight: "800",
    letterSpacing: -0.5,
  },
  headerIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.card,
    borderWidth: 1,
    borderColor: theme.colors.divider,
    alignItems: "center",
    justifyContent: "center",
  },
  headerIcon: {
    fontSize: 16,
  },
  searchBarContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.input,
    borderWidth: 1,
    borderColor: theme.colors.divider,
    marginHorizontal: 24,
    paddingHorizontal: 16,
    height: 48,
    marginBottom: 16,
    ...theme.shadows.soft,
  },
  searchIcon: {
    marginRight: 10,
    fontSize: 16,
    color: theme.colors.secondaryText,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: theme.colors.text,
  },
  filterOuter: {
    marginBottom: 16,
  },
  filterScroll: {
    paddingHorizontal: 24,
    gap: 8,
  },
  filterChip: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 18,
    backgroundColor: theme.colors.card,
    borderWidth: 1,
    borderColor: theme.colors.divider,
  },
  filterChipActive: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
    ...theme.shadows.soft,
  },
  filterText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#475569",
  },
  filterTextActive: {
    color: "#ffffff",
    fontWeight: "700",
  },
  list: {
    paddingHorizontal: 24,
    paddingBottom: 110, // Margin to keep clear of floating tabbar
    gap: 16,
  },
  card: {
    flexDirection: "row",
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.card,
    padding: 16,
    borderWidth: 1,
    borderColor: theme.colors.divider,
    gap: 16,
    ...theme.shadows.soft,
  },
  thumbnailContainer: {
    width: 90,
    height: 90,
    borderRadius: 16,
    backgroundColor: "#F1F5F9",
    overflow: "hidden",
  },
  thumbnail: {
    width: "100%",
    height: "100%",
  },
  thumbnailFallback: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  fallbackEmoji: {
    fontSize: 32,
  },
  cardRight: {
    flex: 1,
    justifyContent: "space-between",
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  incidentId: {
    fontSize: 12,
    fontWeight: "700",
    color: theme.colors.primary,
    textTransform: "uppercase",
  },
  dateLabel: {
    fontSize: 11,
    color: theme.colors.secondaryText,
    fontWeight: "500",
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: theme.colors.text,
    letterSpacing: -0.3,
    marginTop: 2,
  },
  locationLabel: {
    fontSize: 12,
    color: theme.colors.secondaryText,
    fontWeight: "500",
    marginTop: 2,
  },
  badgeRow: {
    flexDirection: "row",
    gap: 8,
    marginTop: 6,
  },
  badge: {
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  emptyCard: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.card,
    padding: 32,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: theme.colors.divider,
    marginTop: 40,
    ...theme.shadows.soft,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: theme.colors.text,
    marginBottom: 8,
  },
  emptyBody: {
    fontSize: 13,
    color: theme.colors.secondaryText,
    textAlign: "center",
    lineHeight: 18,
  },
});
