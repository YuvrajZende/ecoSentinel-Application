import { ReactNode } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { theme } from "../theme/theme";

type FlowScaffoldProps = {
  title: string;
  subtitle?: string;
  step?: string;
  onBack?: () => void;
  children: ReactNode;
};

export function FlowScaffold({ title, subtitle, step, onBack, children }: FlowScaffoldProps) {
  return (
    <SafeAreaView style={styles.shell}>
      <View style={styles.topBar}>
        {onBack ? (
          <Pressable accessibilityRole="button" accessibilityLabel="Go back" style={styles.backButton} onPress={onBack}>
            <Text style={styles.backText}>‹</Text>
          </Pressable>
        ) : (
          <View style={styles.backButton} />
        )}
        {step ? <Text style={styles.step}>{step}</Text> : <View />}
      </View>
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>
      <View style={styles.content}>{children}</View>
    </SafeAreaView>
  );
}

export const flowStyles = StyleSheet.create({
  primaryButton: {
    minHeight: 56,
    borderRadius: theme.borderRadius.button,
    backgroundColor: theme.colors.primary,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
    ...theme.shadows.soft,
  },
  primaryText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "700",
  },
  secondaryButton: {
    minHeight: 52,
    borderRadius: theme.borderRadius.button,
    backgroundColor: "rgba(15, 118, 110, 0.05)",
    borderColor: "rgba(15, 118, 110, 0.15)",
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 18,
  },
  secondaryText: {
    color: theme.colors.primary,
    fontSize: 15,
    fontWeight: "700",
  },
  card: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.card,
    padding: 20,
    borderColor: theme.colors.divider,
    borderWidth: 1,
    gap: 12,
    ...theme.shadows.soft,
  },
  label: {
    color: theme.colors.secondaryText,
    fontSize: 11,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },
  body: {
    color: theme.colors.text,
    fontSize: 15,
    lineHeight: 22,
  },
});

const styles = StyleSheet.create({
  shell: {
    flex: 1,
    backgroundColor: theme.colors.secondaryBackground,
  },
  topBar: {
    minHeight: 56,
    paddingHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 6,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.colors.card,
    borderWidth: 1,
    borderColor: theme.colors.divider,
  },
  backText: {
    color: theme.colors.text,
    fontSize: 28,
    lineHeight: 28,
    top: -2,
  },
  step: {
    color: theme.colors.secondaryText,
    fontSize: 12,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  header: {
    paddingHorizontal: 24,
    paddingBottom: 16,
    gap: 6,
    marginTop: 8,
  },
  title: {
    color: theme.colors.text,
    fontSize: 28,
    fontWeight: "800",
    letterSpacing: -0.5,
  },
  subtitle: {
    color: theme.colors.secondaryText,
    fontSize: 15,
    lineHeight: 22,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingBottom: 24,
    gap: 16,
  },
});
