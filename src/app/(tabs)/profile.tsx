import React from "react";
import { 
  StyleSheet, 
  Text, 
  View, 
  Pressable, 
  ScrollView, 
  Dimensions 
} from "react-native";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

import { useReportFlowStore } from "@/store/report-flow";
import { theme } from "../../theme/theme";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

export default function ProfileScreen() {
  const reports = useReportFlowStore((state) => state.reports);
  
  const totalSubmitted = reports.length;
  const totalResolved = reports.filter(r => r.status.toLowerCase() === "resolved").length;
  
  // High-fidelity mockup points calculations
  const impactScore = 1250 + (totalSubmitted * 15) + (totalResolved * 50);

  const statsItems = [
    { label: "Submitted", value: String(totalSubmitted), icon: "📤" },
    { label: "Resolved", value: String(totalResolved), icon: "✅" },
    { label: "Accuracy", value: "98%", icon: "🎯" },
    { label: "Eco Points", value: String(impactScore), icon: "🍃" },
    { label: "Co-Contrib", value: "14", icon: "👥" },
    { label: "Badges", value: "6", icon: "🏆" },
  ];

  const settingsItems = [
    { id: "notifications", title: "Notification Preferences", icon: "🔔" },
    { id: "privacy", title: "Privacy & Location Settings", icon: "🔒" },
    { id: "biometrics", title: "Biometric Authentication", icon: "🧬" },
    { id: "support", title: "Help & Support Center", icon: "💬" },
    { id: "devices", title: "Connected Smart Devices", icon: "📱" },
    { id: "about", title: "About EcoSentinel AI", icon: "ℹ️" },
  ];

  const handleLogout = () => {
    router.replace("/");
  };

  return (
    <SafeAreaView style={styles.shell}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Header Profile Info Card */}
        <View style={styles.profileHeaderCard}>
          <View style={styles.avatarGradientBorder}>
            <View style={styles.avatarInner}>
              <Text style={styles.avatarTextLarge}>CR</Text>
            </View>
          </View>
          <Text style={styles.profileName}>Citizen Reporter</Text>
          <View style={styles.roleBadge}>
            <Text style={styles.roleText}>Eco Warrior</Text>
          </View>
        </View>

        {/* Animated Impact Score Widget */}
        <View style={styles.impactCard}>
          <View style={styles.impactLeft}>
            <View style={styles.leafIconContainer}>
              <Text style={styles.leafIcon}>🍁</Text>
            </View>
            <View>
              <Text style={styles.impactTitle}>Environmental Impact</Text>
              <Text style={styles.impactSubtitle}>Level 4 Green Contributor</Text>
            </View>
          </View>
          <View style={styles.scoreCircle}>
            <Text style={styles.scoreNumber}>{impactScore}</Text>
            <Text style={styles.scoreUnit}>PTS</Text>
          </View>
        </View>

        {/* Statistics circular-like cards grid */}
        <Text style={styles.sectionTitle}>Contribution Statistics</Text>
        <View style={styles.statsGrid}>
          {statsItems.map((stat, idx) => (
            <View key={idx} style={styles.statCard}>
              <View style={styles.statIconCircle}>
                <Text style={styles.statIcon}>{stat.icon}</Text>
              </View>
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel} numberOfLines={1}>{stat.label}</Text>
            </View>
          ))}
        </View>

        {/* Settings Options List */}
        <Text style={styles.sectionTitle}>Account Preferences</Text>
        <View style={styles.settingsContainer}>
          {settingsItems.map(item => (
            <Pressable key={item.id} style={styles.settingRow}>
              <View style={styles.settingIconContainer}>
                <Text style={styles.settingIcon}>{item.icon}</Text>
              </View>
              <Text style={styles.settingTitle}>{item.title}</Text>
              <Text style={styles.settingChevron}>›</Text>
            </Pressable>
          ))}
        </View>

        {/* Muted standalone Logout action */}
        <Pressable 
          style={styles.logoutCard} 
          onPress={handleLogout}
          accessibilityRole="button"
        >
          <Text style={styles.logoutText}>Log Out Account</Text>
        </Pressable>

        <Text style={styles.versionText}>EcoSentinel v1.2.0 (Build 570)</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  shell: {
    flex: 1,
    backgroundColor: theme.colors.secondaryBackground,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 110, // Margin to keep clear of floating tabbar
  },
  profileHeaderCard: {
    alignItems: "center",
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.card,
    paddingVertical: 24,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: theme.colors.divider,
    marginBottom: 20,
    ...theme.shadows.soft,
  },
  avatarGradientBorder: {
    width: 86,
    height: 86,
    borderRadius: 43,
    backgroundColor: theme.colors.primary, // Simulation of primary emerald gradient frame
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
    shadowColor: theme.colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
  },
  avatarInner: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: theme.colors.card,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarTextLarge: {
    fontSize: 22,
    fontWeight: "800",
    color: theme.colors.primary,
  },
  profileName: {
    fontSize: 20,
    fontWeight: "800",
    color: theme.colors.text,
    letterSpacing: -0.3,
    marginBottom: 6,
  },
  roleBadge: {
    backgroundColor: "rgba(15, 118, 110, 0.08)",
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(15, 118, 110, 0.15)",
  },
  roleText: {
    color: theme.colors.primary,
    fontSize: 11,
    fontWeight: "700",
    textTransform: "uppercase",
  },
  impactCard: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.card,
    borderWidth: 1,
    borderColor: theme.colors.divider,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
    ...theme.shadows.soft,
  },
  impactLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    flex: 1,
  },
  leafIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(34, 197, 94, 0.08)",
    alignItems: "center",
    justifyContent: "center",
  },
  leafIcon: {
    fontSize: 22,
  },
  impactTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: theme.colors.text,
    marginBottom: 2,
  },
  impactSubtitle: {
    fontSize: 11,
    color: theme.colors.secondaryText,
  },
  scoreCircle: {
    width: 58,
    height: 58,
    borderRadius: 29,
    borderWidth: 3,
    borderColor: theme.colors.success, // Simulated radial score progression
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(34, 197, 94, 0.04)",
  },
  scoreNumber: {
    fontSize: 14,
    fontWeight: "800",
    color: theme.colors.success,
  },
  scoreUnit: {
    fontSize: 7,
    fontWeight: "700",
    color: theme.colors.success,
    marginTop: -2,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: theme.colors.text,
    letterSpacing: -0.3,
    marginBottom: 12,
  },
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginBottom: 20,
  },
  statCard: {
    width: (SCREEN_WIDTH - 68) / 3, // Perfect 3-column spacing layout
    backgroundColor: theme.colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: theme.colors.divider,
    paddingVertical: 14,
    paddingHorizontal: 8,
    alignItems: "center",
    ...theme.shadows.soft,
  },
  statIconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "rgba(117, 117, 117, 0.04)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  statIcon: {
    fontSize: 15,
  },
  statValue: {
    fontSize: 16,
    fontWeight: "800",
    color: theme.colors.text,
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 10,
    fontWeight: "600",
    color: theme.colors.secondaryText,
    textTransform: "uppercase",
  },
  settingsContainer: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.card,
    borderWidth: 1,
    borderColor: theme.colors.divider,
    overflow: "hidden",
    marginBottom: 24,
    ...theme.shadows.soft,
  },
  settingRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.divider,
  },
  settingIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: "rgba(117, 117, 117, 0.06)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  settingIcon: {
    fontSize: 15,
  },
  settingTitle: {
    flex: 1,
    fontSize: 14,
    fontWeight: "600",
    color: theme.colors.text,
  },
  settingChevron: {
    fontSize: 18,
    color: theme.colors.secondaryText,
    fontWeight: "600",
  },
  logoutCard: {
    height: 52,
    borderRadius: theme.borderRadius.button,
    backgroundColor: "#FEF2F2",
    borderWidth: 1,
    borderColor: "#FEE2E2",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 28,
    ...theme.shadows.soft,
  },
  logoutText: {
    fontSize: 14,
    fontWeight: "700",
    color: theme.colors.critical,
  },
  versionText: {
    fontSize: 11,
    color: theme.colors.secondaryText,
    textAlign: "center",
    fontWeight: "500",
  },
});
