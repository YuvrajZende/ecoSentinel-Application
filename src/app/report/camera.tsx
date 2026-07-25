import { CameraType, CameraView, useCameraPermissions } from "expo-camera";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";
import { useRef, useState } from "react";
import { Pressable, StyleSheet, Text, View, Dimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useReportFlowStore } from "@/store/report-flow";
import { theme } from "../../theme/theme";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

export default function CameraScreen() {
  const cameraRef = useRef<CameraView>(null);
  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState<CameraType>("back");
  const [torch, setTorch] = useState(false);
  const setPhoto = useReportFlowStore((state) => state.setPhoto);

  async function capture() {
    const photo = await cameraRef.current?.takePictureAsync({ quality: 0.72, skipProcessing: true });
    setPhoto({
      uri: photo?.uri ?? `demo-photo-${Date.now()}`,
      width: photo?.width,
      height: photo?.height,
      source: photo?.uri ? "camera" : "demo",
    });
    router.push("/report/analyzing");
  }

  async function pickFromGallery() {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      quality: 0.72,
      allowsEditing: false,
    });

    if (!result.canceled && result.assets[0]) {
      const asset = result.assets[0];
      setPhoto({ uri: asset.uri, width: asset.width, height: asset.height, source: "gallery" });
      router.push("/report/analyzing");
    }
  }

  if (!permission) {
    return <View style={styles.black} />;
  }

  if (!permission.granted) {
    return (
      <SafeAreaView style={styles.permissionShell}>
        <View style={styles.permissionCard}>
          <Text style={styles.permissionTitle}>Camera-first reporting</Text>
          <Text style={styles.permissionBody}>
            EcoSentinel uses a photo as the starting point so AI can classify the issue and reduce typing.
          </Text>
          <Pressable style={styles.permissionButton} onPress={requestPermission} accessibilityRole="button">
            <Text style={styles.permissionButtonText}>Allow camera access</Text>
          </Pressable>
          <Pressable onPress={pickFromGallery} accessibilityRole="button">
            <Text style={styles.galleryLink}>Choose from gallery instead</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <View style={styles.black}>
      <CameraView ref={cameraRef} style={styles.camera} facing={facing} enableTorch={torch} animateShutter />
      
      {/* Visual top and bottom gradient overlays to enhance control readability */}
      <View style={styles.topGradient} />
      <View style={styles.bottomGradient} />

      <SafeAreaView style={styles.overlay}>
        {/* Top bar controls */}
        <View style={styles.topControls}>
          <RoundButton label="Close camera" icon="✕" onPress={() => router.push("/track")} />
          <View style={styles.topRight}>
            <RoundButton 
              label="Toggle flash" 
              icon={torch ? "⚡️" : "🔌"} 
              active={torch}
              onPress={() => setTorch((value) => !value)} 
            />
            <RoundButton
              label="Flip camera"
              icon="🔄"
              onPress={() => setFacing((value) => (value === "back" ? "front" : "back"))}
            />
          </View>
        </View>

        {/* Hero Camera shutter & Gallery controls (Snapchat style) */}
        <View style={styles.bottomControls}>
          <Pressable 
            style={styles.galleryButton} 
            onPress={pickFromGallery} 
            accessibilityRole="button" 
            accessibilityLabel="Open gallery"
          >
            <View style={styles.galleryIconCircle}>
              <Text style={styles.galleryEmoji}>🖼️</Text>
            </View>
            <Text style={styles.controlText}>Library</Text>
          </Pressable>

          <Pressable 
            style={styles.captureOuter} 
            onPress={capture} 
            accessibilityRole="button" 
            accessibilityLabel="Capture report photo"
          >
            <View style={styles.captureInner} />
          </Pressable>

          <View style={styles.aiBadge}>
            <View style={styles.aiStatusDot} />
            <Text style={styles.aiText}>AI Ready</Text>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}

function RoundButton({ 
  label, 
  icon, 
  onPress,
  active = false
}: { 
  label: string; 
  icon: string; 
  onPress: () => void;
  active?: boolean;
}) {
  return (
    <Pressable 
      style={[styles.roundButton, active && styles.roundButtonActive]} 
      onPress={onPress} 
      accessibilityRole="button" 
      accessibilityLabel={label}
    >
      <Text style={styles.buttonIconText}>{icon}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  black: {
    flex: 1,
    backgroundColor: "#000000",
  },
  camera: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  },
  topGradient: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 140,
    backgroundColor: "rgba(0,0,0,0.35)",
  },
  bottomGradient: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 180,
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  overlay: {
    flex: 1,
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  topControls: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginTop: 10,
  },
  topRight: {
    flexDirection: "row",
    gap: 12,
  },
  roundButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "rgba(0, 0, 0, 0.45)",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.15)",
    alignItems: "center",
    justifyContent: "center",
  },
  roundButtonActive: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.success,
  },
  buttonIconText: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "600",
  },
  bottomControls: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: SCREEN_WIDTH - 40,
    paddingHorizontal: 10,
  },
  galleryButton: {
    alignItems: "center",
    justifyContent: "center",
    width: 70,
  },
  galleryIconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "rgba(0, 0, 0, 0.45)",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.15)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 6,
  },
  galleryEmoji: {
    fontSize: 20,
  },
  controlText: {
    color: "#ffffff",
    fontSize: 12,
    fontWeight: "600",
    textShadowColor: "rgba(0,0,0,0.5)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  captureOuter: {
    width: 84,
    height: 84,
    borderRadius: 42,
    borderWidth: 6,
    borderColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255, 255, 255, 0.1)",
  },
  captureInner: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: "#ffffff",
  },
  aiBadge: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(15, 118, 110, 0.8)",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.2)",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
    gap: 6,
    width: 90,
  },
  aiStatusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#22c55e",
  },
  aiText: {
    color: "#ffffff",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  permissionShell: {
    flex: 1,
    backgroundColor: "#071c18",
    justifyContent: "center",
    padding: 24,
  },
  permissionCard: {
    backgroundColor: "#f6fbf9",
    borderRadius: 28,
    padding: 24,
    gap: 18,
  },
  permissionTitle: {
    color: "#0f2f2a",
    fontSize: 30,
    fontWeight: "900",
  },
  permissionBody: {
    color: "#475569",
    fontSize: 16,
    lineHeight: 24,
  },
  permissionButton: {
    minHeight: 56,
    borderRadius: 18,
    backgroundColor: "#0f766e",
    alignItems: "center",
    justifyContent: "center",
  },
  permissionButtonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "900",
  },
  galleryLink: {
    color: "#0f766e",
    fontSize: 15,
    fontWeight: "900",
    textAlign: "center",
  },
});
