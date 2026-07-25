import * as Location from "expo-location";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

import { FlowScaffold, flowStyles } from "@/components/FlowScaffold";
import { useReportFlowStore } from "@/store/report-flow";
import { theme } from "../../theme/theme";

const fallbackLocation = {
  latitude: 12.9716,
  longitude: 77.5946,
  address: "Manual location near the reported issue",
  source: "manual" as const,
};

export default function LocationScreen() {
  const setLocation = useReportFlowStore((state) => state.setLocation);
  const currentLocation = useReportFlowStore((state) => state.draft.location);
  const [address, setAddress] = useState(currentLocation?.address ?? "Detecting current location...");
  const [coords, setCoords] = useState({
    latitude: currentLocation?.latitude ?? fallbackLocation.latitude,
    longitude: currentLocation?.longitude ?? fallbackLocation.longitude,
  });
  const [statusText, setStatusText] = useState("Requesting GPS permission");
  const [manualSearch, setManualSearch] = useState("");

  useEffect(() => {
    let mounted = true;

    async function locate() {
      const permission = await Location.requestForegroundPermissionsAsync();
      if (permission.status !== "granted") {
        setStatusText("GPS unavailable. Search or continue with a manual pin.");
        setAddress(fallbackLocation.address);
        return;
      }

      const position = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
      if (!mounted) {
        return;
      }

      const nextCoords = {
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
      };
      setCoords(nextCoords);
      setStatusText("Move the map under the pin to refine the location.");

      const places = await Location.reverseGeocodeAsync(nextCoords);
      const place = places[0];
      setAddress(
        place
          ? [place.name, place.street, place.city, place.region, place.postalCode].filter(Boolean).join(", ")
          : "Current GPS location",
      );
    }

    locate().catch(() => {
      setStatusText("Location lookup failed. You can still continue manually.");
      setAddress(fallbackLocation.address);
    });

    return () => {
      mounted = false;
    };
  }, []);

  function adjustPin() {
    setCoords((value) => ({
      latitude: Number((value.latitude + 0.0009).toFixed(6)),
      longitude: Number((value.longitude + 0.0007).toFixed(6)),
    }));
    setAddress("Adjusted pin near the visible issue");
    setStatusText("Pin adjusted. Confirm when the address looks right.");
  }

  function confirm() {
    setLocation({
      latitude: coords.latitude,
      longitude: coords.longitude,
      address: manualSearch.trim() || address,
      source: manualSearch.trim() ? "manual" : "adjusted",
    });
    router.push("/report/description");
  }

  return (
    <FlowScaffold
      title="Confirm Location"
      subtitle="Use the detected GPS pin or search another spot."
      step="Step 3 of 6"
      onBack={() => router.back()}
    >
      <View style={styles.mapPanel}>
        <View style={styles.gridLine} />
        <View style={styles.gridLineVertical} />
        
        {/* Outer radial rings for targeting layout */}
        <View style={styles.outerRing1} />
        <View style={styles.outerRing2} />

        <View style={styles.pin}>
          <Text style={styles.pinText}>📍</Text>
        </View>
        <Text style={styles.mapHint}>Drag Map to Position</Text>
      </View>

      <View style={flowStyles.card}>
        <Text style={flowStyles.label}>Selected Address</Text>
        <Text style={styles.address}>{manualSearch.trim() || address}</Text>
        <Text style={styles.coords}>
          {coords.latitude.toFixed(5)}, {coords.longitude.toFixed(5)}
        </Text>
        <Text style={styles.status}>{statusText}</Text>
      </View>

      <TextInput
        value={manualSearch}
        onChangeText={setManualSearch}
        placeholder="Search another location..."
        placeholderTextColor={theme.colors.secondaryText}
        style={styles.search}
        accessibilityLabel="Search another location"
      />

      <View style={styles.actions}>
        <Pressable style={flowStyles.secondaryButton} onPress={adjustPin} accessibilityRole="button">
          <Text style={flowStyles.secondaryText}>Move Pin to Issue</Text>
        </Pressable>
        <Pressable style={flowStyles.primaryButton} onPress={confirm} accessibilityRole="button">
          <Text style={flowStyles.primaryText}>Use This Location</Text>
        </Pressable>
      </View>
    </FlowScaffold>
  );
}

const styles = StyleSheet.create({
  mapPanel: {
    flex: 1,
    minHeight: 220,
    borderRadius: theme.borderRadius.card,
    backgroundColor: "rgba(15, 118, 110, 0.05)",
    overflow: "hidden",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(15, 118, 110, 0.15)",
  },
  gridLine: {
    position: "absolute",
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: "rgba(15, 118, 110, 0.12)",
  },
  gridLineVertical: {
    position: "absolute",
    top: 0,
    bottom: 0,
    width: 1,
    backgroundColor: "rgba(15, 118, 110, 0.12)",
  },
  outerRing1: {
    position: "absolute",
    width: 180,
    height: 180,
    borderRadius: 90,
    borderWidth: 1,
    borderColor: "rgba(15, 118, 110, 0.08)",
  },
  outerRing2: {
    position: "absolute",
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 1,
    borderColor: "rgba(15, 118, 110, 0.12)",
  },
  pin: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.5,
    borderColor: theme.colors.primary,
    ...theme.shadows.soft,
  },
  pinText: {
    fontSize: 24,
    lineHeight: 28,
  },
  mapHint: {
    position: "absolute",
    bottom: 14,
    color: theme.colors.primary,
    fontSize: 11,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  address: {
    color: theme.colors.text,
    fontSize: 18,
    fontWeight: "800",
    lineHeight: 24,
    letterSpacing: -0.3,
  },
  coords: {
    color: theme.colors.secondaryText,
    fontSize: 12,
    fontWeight: "600",
    marginTop: 2,
  },
  status: {
    color: theme.colors.primary,
    fontSize: 13,
    fontWeight: "600",
    lineHeight: 18,
    marginTop: 4,
  },
  search: {
    minHeight: 52,
    borderRadius: theme.borderRadius.input,
    backgroundColor: theme.colors.card,
    borderColor: theme.colors.divider,
    borderWidth: 1,
    paddingHorizontal: 16,
    color: theme.colors.text,
    fontSize: 15,
    ...theme.shadows.soft,
  },
  actions: {
    gap: 12,
  },
});
