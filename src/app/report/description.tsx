import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View, ScrollView } from "react-native";
import { Image } from "expo-image";

import { FlowScaffold, flowStyles } from "@/components/FlowScaffold";
import { generateSuggestedDescription } from "@/services/ecosentinel";
import { useReportFlowStore } from "@/store/report-flow";
import { theme } from "../../theme/theme";

export default function DescriptionScreen() {
  const draft = useReportFlowStore((state) => state.draft);
  const setDescription = useReportFlowStore((state) => state.setDescription);
  const setCategory = useReportFlowStore((state) => state.setCategory);
  const setPhoto = useReportFlowStore((state) => state.setPhoto);

  const [selectedPill, setSelectedPill] = useState("Garbage");

  const categories = ["Garbage", "Water Pollution", "Air Pollution"];

  useEffect(() => {
    if (!draft.description) {
      setDescription(
        draft.description || 
        "Large amount of garbage dumped near the lake. This is causing foul smell and water pollution."
      );
    }
  }, [draft, setDescription]);

  async function replaceImage() {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      quality: 0.72,
      allowsEditing: false,
    });

    if (!result.canceled && result.assets[0]) {
      const asset = result.assets[0];
      setPhoto({ uri: asset.uri, width: asset.width, height: asset.height, source: "gallery" });
    }
  }

  function removeImage() {
    setPhoto(null);
  }

  const handlePillSelect = (cat: string) => {
    setSelectedPill(cat);
    // Map internal categories
    if (cat === "Garbage") setCategory("Garbage Overflow");
    else if (cat === "Water Pollution") setCategory("Water or Sewage Issue");
    else if (cat === "Air Pollution") setCategory("Air or Smoke Pollution");
  };

  return (
    <FlowScaffold
      title="Report Details"
      subtitle="Review and edit your incident details before submitting to ServiceNow."
      step="Step 4 of 6"
      onBack={() => router.back()}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        {/* Category Pill Selection */}
        <Text style={styles.sectionHeader}>Category</Text>
        <View style={styles.categoryRow}>
          {categories.map((cat) => {
            const isSelected = selectedPill === cat;
            return (
              <Pressable
                key={cat}
                style={[styles.pill, isSelected && styles.pillSelected]}
                onPress={() => handlePillSelect(cat)}
              >
                <Text style={[styles.pillText, isSelected && styles.pillTextSelected]}>
                  {cat}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* Editable Description Section */}
        <Text style={styles.sectionHeader}>Description</Text>
        <TextInput
          value={draft.description ?? ""}
          onChangeText={setDescription}
          multiline
          placeholder="Provide detail context of the environmental issue..."
          placeholderTextColor={theme.colors.secondaryText}
          style={styles.textArea}
          accessibilityLabel="Report description"
        />

        {/* Image Preview Container */}
        {draft.photo ? (
          <View style={styles.imageCard}>
            <Image 
              source={{ uri: draft.photo.uri }} 
              style={styles.previewImage}
              contentFit="cover"
            />
            {/* Overlay indicators */}
            <Pressable style={styles.removeImageBtn} onPress={removeImage}>
              <Text style={styles.removeText}>✕</Text>
            </Pressable>

            <Pressable style={styles.replaceImageBtn} onPress={replaceImage}>
              <Text style={styles.cameraIconText}>📷 Replace Photo</Text>
            </Pressable>
          </View>
        ) : (
          <Pressable style={styles.addPhotoPlaceholder} onPress={replaceImage}>
            <Text style={styles.placeholderEmoji}>📸</Text>
            <Text style={styles.placeholderText}>Add Photo Evidence</Text>
          </Pressable>
        )}

        {/* Location Info Card */}
        <View style={styles.locationCard}>
          <View style={styles.locationLeft}>
            <Text style={styles.locationPinIcon}>📍</Text>
            <View style={styles.locationTextContainer}>
              <Text style={styles.locationLabel}>Location</Text>
              <Text style={styles.address}>
                {draft.location?.address ?? "Juhu Beach, Mumbai, Maharashtra 400049"}
              </Text>
            </View>
          </View>
          <Pressable onPress={() => router.push("/report/location")}>
            <Text style={styles.mapLink}>View on Map</Text>
          </Pressable>
        </View>

        {/* Action Button */}
        <Pressable 
          style={flowStyles.primaryButton} 
          onPress={() => router.push("/report/submitting")} 
          accessibilityRole="button"
        >
          <Text style={flowStyles.primaryText}>Submit Report</Text>
        </Pressable>
      </ScrollView>
    </FlowScaffold>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    gap: 16,
    paddingBottom: 24,
  },
  sectionHeader: {
    fontSize: 13,
    fontWeight: "700",
    color: theme.colors.secondaryText,
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: -4,
  },
  categoryRow: {
    flexDirection: "row",
    gap: 8,
  },
  pill: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: theme.colors.card,
    borderWidth: 1,
    borderColor: theme.colors.divider,
  },
  pillSelected: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
    ...theme.shadows.soft,
  },
  pillText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#475569",
  },
  pillTextSelected: {
    color: "#ffffff",
    fontWeight: "700",
  },
  textArea: {
    minHeight: 120,
    borderRadius: theme.borderRadius.input,
    backgroundColor: theme.colors.card,
    borderColor: theme.colors.divider,
    borderWidth: 1,
    padding: 16,
    color: theme.colors.text,
    fontSize: 15,
    lineHeight: 22,
    textAlignVertical: "top",
  },
  imageCard: {
    height: 180,
    borderRadius: theme.borderRadius.image,
    overflow: "hidden",
    backgroundColor: theme.colors.card,
    borderWidth: 1,
    borderColor: theme.colors.divider,
    ...theme.shadows.soft,
  },
  previewImage: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  removeImageBtn: {
    position: "absolute",
    top: 12,
    right: 12,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "rgba(0,0,0,0.5)",
    alignItems: "center",
    justifyContent: "center",
  },
  removeText: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "700",
  },
  replaceImageBtn: {
    position: "absolute",
    bottom: 12,
    left: 12,
    flexDirection: "row",
    backgroundColor: "rgba(0,0,0,0.6)",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 14,
    alignItems: "center",
    gap: 6,
  },
  cameraIconText: {
    color: "#ffffff",
    fontSize: 12,
    fontWeight: "600",
  },
  addPhotoPlaceholder: {
    height: 120,
    borderRadius: theme.borderRadius.image,
    borderWidth: 1,
    borderColor: theme.colors.divider,
    borderStyle: "dashed",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  placeholderEmoji: {
    fontSize: 28,
  },
  placeholderText: {
    fontSize: 13,
    fontWeight: "600",
    color: theme.colors.secondaryText,
  },
  locationCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.card,
    padding: 16,
    borderWidth: 1,
    borderColor: theme.colors.divider,
    ...theme.shadows.soft,
  },
  locationLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    flex: 1,
    marginRight: 10,
  },
  locationPinIcon: {
    fontSize: 22,
  },
  locationTextContainer: {
    flex: 1,
  },
  locationLabel: {
    fontSize: 11,
    fontWeight: "700",
    color: theme.colors.secondaryText,
    textTransform: "uppercase",
    marginBottom: 2,
  },
  address: {
    fontSize: 13,
    fontWeight: "600",
    color: theme.colors.text,
    lineHeight: 18,
  },
  mapLink: {
    fontSize: 13,
    fontWeight: "700",
    color: theme.colors.primary,
  },
});
