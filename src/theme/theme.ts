export const theme = {
  colors: {
    background: "#FFFFFF",
    secondaryBackground: "#FAFAFA",
    card: "#FFFFFF",
    text: "#111111",
    secondaryText: "#757575",
    divider: "#ECECEC",
    primary: "#0F766E", // Deep Emerald
    secondary: "#16A34A", // Forest Green
    warning: "#F59E0B",
    critical: "#DC2626",
    success: "#22C55E",
  },
  typography: {
    display: {
      fontSize: 40,
      fontWeight: "700" as const,
      lineHeight: 48,
    },
    heading: {
      fontSize: 32,
      fontWeight: "700" as const,
      lineHeight: 40,
    },
    section: {
      fontSize: 24,
      fontWeight: "600" as const,
      lineHeight: 30,
    },
    cardTitle: {
      fontSize: 18,
      fontWeight: "600" as const,
      lineHeight: 24,
    },
    body: {
      fontSize: 16,
      fontWeight: "400" as const,
      lineHeight: 22,
    },
    caption: {
      fontSize: 13,
      fontWeight: "400" as const,
      lineHeight: 18,
    },
  },
  borderRadius: {
    card: 20,
    button: 16,
    bottomSheet: 32,
    input: 16,
    image: 22,
  },
  shadows: {
    soft: {
      shadowColor: "#000000",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.05,
      shadowRadius: 12,
      elevation: 2,
    },
  },
};
