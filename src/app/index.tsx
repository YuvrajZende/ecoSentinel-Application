import React, { useEffect, useState } from "react";
import { Dimensions, Pressable, StyleSheet, Text, View } from "react-native";
import { Image } from "expo-image";
import { router } from "expo-router";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";

import { theme } from "../theme/theme";

const { height: SCREEN_HEIGHT } = Dimensions.get("window");

export default function WelcomeScreen() {
  const [showContent, setShowContent] = useState(false);

  // Animation values
  const logoScale = useSharedValue(1);
  const logoTranslateY = useSharedValue(0);
  const contentOpacity = useSharedValue(0);
  const contentTranslateY = useSharedValue(20);

  useEffect(() => {
    // 1.5 seconds splash screen transition
    const timer = setTimeout(() => {
      setShowContent(true);
      
      // Move logo up slightly and scale down
      logoScale.value = withTiming(0.85, { duration: 800 });
      logoTranslateY.value = withTiming(-SCREEN_HEIGHT * 0.18, { duration: 800 });
      
      // Fade in the welcome content
      contentOpacity.value = withDelay(200, withTiming(1, { duration: 800 }));
      contentTranslateY.value = withDelay(200, withTiming(0, { duration: 800 }));
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const logoAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { translateY: logoTranslateY.value },
        { scale: logoScale.value },
      ],
    };
  });

  const contentAnimatedStyle = useAnimatedStyle(() => {
    return {
      opacity: contentOpacity.value,
      transform: [{ translateY: contentTranslateY.value }],
    };
  });

  const handleGuestContinue = () => {
    router.replace("/(tabs)/home");
  };

  return (
    <View style={styles.container}>
      {/* Background Graphic/Glow */}
      <View style={styles.glowContainer}>
        <View style={styles.glowGreen} />
        <View style={styles.glowEmerald} />
      </View>

      <SafeAreaView style={styles.safeArea}>
        {/* Splash Logo / Header Logo */}
        <Animated.View style={[styles.logoContainer, logoAnimatedStyle]}>
          <View style={styles.logoCircle}>
            <Text style={styles.logoIcon}>🛡️</Text>
          </View>
          <Text style={styles.appName}>EcoSentinel AI</Text>
          <Text style={styles.appTagline}>Civic & Environmental Triage</Text>
        </Animated.View>

        {/* Welcome UI Elements */}
        {showContent && (
          <Animated.View style={[styles.contentContainer, contentAnimatedStyle]}>
            <View style={styles.textGroup}>
              <Text style={styles.headline}>Protect your city together.</Text>
              <Text style={styles.subheadline}>
                AI-powered environmental reporting in seconds. Capture visual proof and report directly to ServiceNow.
              </Text>
            </View>

            <View style={styles.buttonGroup}>
              <Pressable 
                style={[styles.button, styles.googleButton]} 
                onPress={handleGuestContinue}
                accessibilityRole="button"
                accessibilityLabel="Continue with Google"
              >
                <Text style={styles.googleIcon}>G</Text>
                <Text style={styles.googleButtonText}>Continue with Google</Text>
              </Pressable>

              <Pressable 
                style={[styles.button, styles.appleButton]} 
                onPress={handleGuestContinue}
                accessibilityRole="button"
                accessibilityLabel="Continue with Apple"
              >
                <Text style={styles.appleIcon}></Text>
                <Text style={styles.appleButtonText}>Continue with Apple</Text>
              </Pressable>

              <Pressable 
                style={[styles.button, styles.guestButton]} 
                onPress={handleGuestContinue}
                accessibilityRole="button"
                accessibilityLabel="Continue as Guest"
              >
                <Text style={styles.guestButtonText}>Continue as Guest</Text>
              </Pressable>
            </View>

            <Text style={styles.privacyText}>
              By continuing, you agree to our Terms of Service and Privacy Policy. Environmental reports are logged with municipal partners.
            </Text>
          </Animated.View>
        )}
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  glowContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    overflow: "hidden",
    zIndex: 0,
  },
  glowGreen: {
    position: "absolute",
    top: -150,
    left: -100,
    width: 350,
    height: 350,
    borderRadius: 175,
    backgroundColor: "rgba(34, 197, 94, 0.05)",
  },
  glowEmerald: {
    position: "absolute",
    bottom: -100,
    right: -100,
    width: 400,
    height: 400,
    borderRadius: 200,
    backgroundColor: "rgba(15, 118, 110, 0.04)",
  },
  safeArea: {
    flex: 1,
    zIndex: 1,
  },
  logoContainer: {
    position: "absolute",
    left: 0,
    right: 0,
    top: SCREEN_HEIGHT / 2 - 80,
    alignItems: "center",
    justifyContent: "center",
  },
  logoCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "rgba(15, 118, 110, 0.08)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "rgba(15, 118, 110, 0.15)",
  },
  logoIcon: {
    fontSize: 36,
  },
  appName: {
    fontSize: 28,
    fontWeight: "800",
    color: theme.colors.primary,
    letterSpacing: -0.5,
  },
  appTagline: {
    fontSize: 13,
    fontWeight: "600",
    color: theme.colors.secondaryText,
    marginTop: 4,
    textTransform: "uppercase",
    letterSpacing: 1.5,
  },
  contentContainer: {
    flex: 1,
    justifyContent: "flex-end",
    paddingHorizontal: 24,
    paddingBottom: 28,
  },
  textGroup: {
    marginBottom: 32,
  },
  headline: {
    fontSize: 34,
    fontWeight: "800",
    color: theme.colors.text,
    lineHeight: 42,
    letterSpacing: -0.5,
    marginBottom: 12,
  },
  subheadline: {
    fontSize: 15,
    fontWeight: "400",
    color: theme.colors.secondaryText,
    lineHeight: 22,
  },
  buttonGroup: {
    gap: 12,
    marginBottom: 24,
  },
  button: {
    height: 56,
    borderRadius: theme.borderRadius.button,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
    ...theme.shadows.soft,
  },
  googleButton: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: theme.colors.divider,
  },
  googleIcon: {
    fontSize: 18,
    fontWeight: "700",
    color: "#EA4335",
    marginRight: 10,
  },
  googleButtonText: {
    fontSize: 15,
    fontWeight: "600",
    color: theme.colors.text,
  },
  appleButton: {
    backgroundColor: "#000000",
  },
  appleIcon: {
    fontSize: 18,
    color: "#FFFFFF",
    marginRight: 8,
    top: -1,
  },
  appleButtonText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  guestButton: {
    backgroundColor: "transparent",
  },
  guestButtonText: {
    fontSize: 15,
    fontWeight: "600",
    color: theme.colors.primary,
  },
  privacyText: {
    fontSize: 11,
    color: theme.colors.secondaryText,
    textAlign: "center",
    lineHeight: 16,
    paddingHorizontal: 8,
  },
});
