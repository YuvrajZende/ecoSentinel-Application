import { Tabs, router } from "expo-router";
import { 
  Platform, 
  Pressable, 
  StyleSheet, 
  Text, 
  View 
} from "react-native";
import { theme } from "../../theme/theme";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: true,
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.secondaryText,
        tabBarLabelStyle: styles.tabLabel,
        tabBarStyle: styles.tabBar,
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",
          tabBarIcon: ({ color, focused }) => (
            <Text style={[styles.tabIcon, { color, opacity: focused ? 1 : 0.6 }]}>🏠</Text>
          ),
        }}
      />

      <Tabs.Screen
        name="report-gate"
        listeners={{
          tabPress: (e) => {
            // Intercept tab press and push the reporting camera directly
            e.preventDefault();
            router.push("/report/camera");
          },
        }}
        options={{
          title: "Report",
          tabBarButton: (props) => (
            <Pressable
              onPress={props.onPress}
              style={styles.largeReportButton}
              accessibilityRole="button"
              accessibilityLabel="Launch AI Incident Camera"
            >
              <View style={styles.largeReportInner}>
                <Text style={styles.largeReportText}>📸</Text>
              </View>
              <Text style={styles.reportLabel}>Report</Text>
            </Pressable>
          ),
        }}
      />

      <Tabs.Screen
        name="track"
        options={{
          title: "Reports",
          tabBarIcon: ({ color, focused }) => (
            <Text style={[styles.tabIcon, { color, opacity: focused ? 1 : 0.6 }]}>📋</Text>
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color, focused }) => (
            <Text style={[styles.tabIcon, { color, opacity: focused ? 1 : 0.6 }]}>👤</Text>
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    position: "absolute",
    bottom: 24,
    left: 20,
    right: 20,
    height: 72,
    backgroundColor: "#ffffff",
    borderRadius: 24,
    borderWidth: 1,
    borderColor: theme.colors.divider,
    paddingBottom: Platform.OS === "ios" ? 14 : 10,
    paddingTop: 10,
    // Soft premium shadow
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 8,
  },
  tabLabel: {
    fontSize: 10,
    fontWeight: "700",
    marginTop: 2,
  },
  tabIcon: {
    fontSize: 20,
    lineHeight: 22,
  },
  largeReportButton: {
    top: -16,
    justifyContent: "center",
    alignItems: "center",
    width: 68,
    height: 78,
  },
  largeReportInner: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: theme.colors.primary,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: theme.colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.28,
    shadowRadius: 10,
    elevation: 6,
  },
  largeReportText: {
    fontSize: 22,
    color: "#ffffff",
  },
  reportLabel: {
    fontSize: 10,
    fontWeight: "800",
    color: theme.colors.primary,
    marginTop: 4,
  },
});
