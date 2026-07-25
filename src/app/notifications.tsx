import { router } from "expo-router";
import { 
  StyleSheet, 
  Text, 
  View, 
  ScrollView, 
  Pressable, 
  FlatList 
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { theme } from "../theme/theme";

type NotificationItem = {
  id: string;
  type: "resolution" | "investigation" | "warning" | "critical" | "announcement";
  title: string;
  desc: string;
  time: string;
  unread: boolean;
};

const notificationsData: { section: string; data: NotificationItem[] }[] = [
  {
    section: "Today",
    data: [
      {
        id: "n1",
        type: "resolution",
        title: "Incident INC1049821 Resolved",
        desc: "Sanitation response unit confirmed cleanup completed at Lakeview Park entrance.",
        time: "10 mins ago",
        unread: true,
      },
      {
        id: "n2",
        type: "investigation",
        title: "Field Team Dispatched",
        desc: "Department assigned team ticket for report INC0012345 at Juhu Beach.",
        time: "2 hours ago",
        unread: true,
      },
    ],
  },
  {
    section: "Yesterday",
    data: [
      {
        id: "n3",
        type: "warning",
        title: "Duplicate Incident Detection",
        desc: "A report similar to your logged issue was noticed within 120m proximity.",
        time: "1 day ago",
        unread: false,
      },
      {
        id: "n4",
        type: "announcement",
        title: "Park Cleanup Drive starting soon",
        desc: "Citizen volunteers needed for tomorrow morning neighborhood sweep.",
        time: "1 day ago",
        unread: false,
      },
    ],
  },
  {
    section: "Earlier",
    data: [
      {
        id: "n5",
        type: "critical",
        title: "Hazardous Leak Reported",
        desc: "Triage marked INC209312 as critical severity. Emergency dispatch notified.",
        time: "3 days ago",
        unread: false,
      },
    ],
  },
];

export default function NotificationsScreen() {
  return (
    <SafeAreaView style={styles.shell}>
      {/* Header bar */}
      <View style={styles.header}>
        <Pressable style={styles.headerBtn} onPress={() => router.back()}>
          <Text style={styles.headerBtnText}>‹</Text>
        </Pressable>
        <Text style={styles.title}>Notifications</Text>
        <Pressable style={styles.headerBtn}>
          <Text style={styles.settingsIcon}>⚙️</Text>
        </Pressable>
      </View>

      {/* Chronological grouped list */}
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {notificationsData.map((sectionGroup) => (
          <View key={sectionGroup.section} style={styles.sectionContainer}>
            <Text style={styles.sectionTitle}>{sectionGroup.section}</Text>
            <View style={styles.cardList}>
              {sectionGroup.data.map((item) => (
                <NotificationCard key={item.id} notification={item} />
              ))}
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

function NotificationCard({ notification }: { notification: NotificationItem }) {
  const getIconColor = (type: string) => {
    switch (type) {
      case "resolution":
        return { bg: "rgba(34, 197, 94, 0.08)", text: theme.colors.success, icon: "✅" };
      case "investigation":
        return { bg: "rgba(59, 130, 246, 0.08)", text: "#3B82F6", icon: "👮" };
      case "warning":
        return { bg: "rgba(245, 158, 11, 0.08)", text: theme.colors.warning, icon: "⚠️" };
      case "critical":
        return { bg: "rgba(220, 38, 38, 0.08)", text: theme.colors.critical, icon: "🚨" };
      default:
        return { bg: "rgba(15, 118, 110, 0.08)", text: theme.colors.primary, icon: "📢" };
    }
  };

  const itemStyle = getIconColor(notification.type);

  return (
    <View style={[styles.card, notification.unread && styles.cardUnread]}>
      {/* Colored circular badge */}
      <View style={[styles.badgeCircle, { backgroundColor: itemStyle.bg }]}>
        <Text style={[styles.badgeText, { color: itemStyle.text }]}>
          {itemStyle.icon}
        </Text>
      </View>

      {/* Content */}
      <View style={styles.content}>
        <View style={styles.cardHeaderRow}>
          <Text style={[
            styles.cardTitle,
            notification.unread && styles.cardTitleUnread
          ]}>
            {notification.title}
          </Text>
          <Text style={styles.timeLabel}>{notification.time}</Text>
        </View>

        <Text style={styles.cardDesc} numberOfLines={2}>
          {notification.desc}
        </Text>
      </View>

      {/* Unread dot accent */}
      {notification.unread && <View style={styles.unreadDot} />}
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
  settingsIcon: {
    fontSize: 16,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 40,
    gap: 24,
  },
  sectionContainer: {
    gap: 12,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: theme.colors.secondaryText,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  cardList: {
    gap: 12,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.card,
    padding: 16,
    borderWidth: 1,
    borderColor: theme.colors.divider,
    gap: 14,
    ...theme.shadows.soft,
    position: "relative",
  },
  cardUnread: {
    borderColor: "rgba(15, 118, 110, 0.15)",
  },
  badgeCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  badgeText: {
    fontSize: 18,
  },
  content: {
    flex: 1,
    justifyContent: "center",
  },
  cardHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 4,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: theme.colors.secondaryText,
    flex: 1,
    marginRight: 10,
  },
  cardTitleUnread: {
    color: theme.colors.text,
    fontWeight: "700",
  },
  timeLabel: {
    fontSize: 11,
    color: theme.colors.secondaryText,
    fontWeight: "500",
  },
  cardDesc: {
    fontSize: 13,
    color: "#64748b",
    lineHeight: 18,
  },
  unreadDot: {
    position: "absolute",
    top: 16,
    right: 16,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: theme.colors.primary,
  },
});
