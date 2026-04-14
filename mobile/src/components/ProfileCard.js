import React from "react";
import {
  Image,
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  View
} from "react-native";
import { colors, radius, spacing } from "../theme";

const RATING_VALUES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, "A"];

export function ProfileCard({
  profile,
  selected,
  selectedRating,
  onSelect,
  onRate
}) {
  return (
    <Pressable
      onPress={onSelect}
      style={[styles.card, selected && styles.cardSelected]}
    >
      <ImageBackground
        source={{ uri: profile.photo }}
        imageStyle={styles.photo}
        style={styles.photoWrap}
      >
        <View style={styles.photoOverlay}>
          <View style={styles.topBadges}>
            <View style={styles.photoBadge}>
              <Text style={styles.photoBadgeText}>{profile.publicTier}</Text>
            </View>
            <View style={styles.photoBadgeMuted}>
              <Text style={styles.photoBadgeMutedText}>
                {profile.gradeAVotes}/{profile.gradeAThreshold} Grade A
              </Text>
            </View>
          </View>

          <View style={styles.photoFooter}>
            <View>
              <Text style={styles.name}>
                {profile.name}, {profile.age}
              </Text>
              <Text style={styles.city}>{profile.city}</Text>
            </View>
            <View style={styles.scoreBlock}>
              <Text style={styles.scoreValue}>{profile.desirabilityScore}</Text>
              <Text style={styles.scoreLabel}>desire</Text>
            </View>
          </View>
        </View>
      </ImageBackground>

      <View style={styles.galleryRow}>
        {profile.gallery.map((photo, index) => (
          <Image
            key={`${profile.id}-${index}`}
            source={{ uri: photo }}
            style={styles.galleryImage}
          />
        ))}
      </View>

      <Text style={styles.headline}>{profile.headline}</Text>
      <Text style={styles.bio}>{profile.bio}</Text>

      <View style={styles.metaRow}>
        <View style={styles.metaChip}>
          <Text style={styles.metaText}>{profile.credibilityScore} credibility</Text>
        </View>
        <View style={styles.metaChip}>
          <Text style={styles.metaText}>{profile.verifiedMeetups} verified dates</Text>
        </View>
        <View style={styles.metaChip}>
          <Text style={styles.metaText}>
            Grade A votes {profile.gradeAVotes}/{profile.gradeAThreshold}
          </Text>
        </View>
      </View>

      <View style={styles.tagRow}>
        {profile.tags.map((tag) => (
          <View key={tag} style={styles.tagChip}>
            <Text style={styles.tagText}>{tag}</Text>
          </View>
        ))}
      </View>

      <Text style={styles.rateTitle}>Women-only rating: 1-10 or Grade A</Text>
      <Text style={styles.promptText}>{profile.realisticPrompt}</Text>
      <View style={styles.ratingRow}>
        {RATING_VALUES.map((value) => {
          const active = selectedRating === value;
          const label = value === "A" ? "A" : value;

          return (
            <Pressable
              key={value}
              onPress={() => onRate(value)}
              style={[
                value === "A" ? styles.ratingPillWide : styles.ratingPill,
                active && styles.ratingPillActive
              ]}
            >
              <Text style={[styles.ratingText, active && styles.ratingTextActive]}>
                {label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <Text style={styles.focusText}>{profile.focus}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.panel,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    gap: spacing.sm
  },
  cardSelected: {
    borderColor: colors.goldBright,
    shadowColor: colors.gold,
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 6
  },
  photoWrap: {
    height: 360,
    borderRadius: radius.md,
    overflow: "hidden",
    backgroundColor: colors.panelAlt
  },
  photo: {
    borderRadius: radius.md
  },
  photoOverlay: {
    flex: 1,
    justifyContent: "space-between",
    padding: spacing.md,
    backgroundColor: "rgba(0, 0, 0, 0.28)"
  },
  topBadges: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: spacing.sm
  },
  photoBadge: {
    backgroundColor: colors.gold,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs
  },
  photoBadgeText: {
    color: colors.background,
    fontSize: 12,
    fontWeight: "900",
    textTransform: "uppercase",
    letterSpacing: 0.9
  },
  photoBadgeMuted: {
    backgroundColor: "rgba(17, 17, 17, 0.88)",
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderWidth: 1,
    borderColor: colors.goldMuted
  },
  photoBadgeMutedText: {
    color: colors.text,
    fontSize: 11,
    fontWeight: "800"
  },
  photoFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    gap: spacing.md
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: spacing.md
  },
  name: {
    color: colors.text,
    fontSize: 22,
    fontWeight: "800"
  },
  city: {
    marginTop: spacing.xs,
    color: colors.textSoft,
    fontSize: 13,
    textTransform: "uppercase",
    letterSpacing: 1
  },
  scoreBlock: {
    alignItems: "flex-end"
  },
  scoreValue: {
    color: colors.goldBright,
    fontSize: 24,
    fontWeight: "800"
  },
  scoreLabel: {
    color: colors.textSoft,
    fontSize: 11,
    textTransform: "uppercase",
    letterSpacing: 1
  },
  galleryRow: {
    flexDirection: "row",
    gap: spacing.sm
  },
  galleryImage: {
    flex: 1,
    height: 92,
    borderRadius: radius.sm,
    backgroundColor: colors.panelAlt
  },
  headline: {
    color: colors.textSoft,
    fontSize: 15,
    fontWeight: "700",
    lineHeight: 22
  },
  bio: {
    color: colors.textMuted,
    fontSize: 14,
    lineHeight: 21
  },
  metaRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm
  },
  metaChip: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
    backgroundColor: colors.panelAlt
  },
  metaText: {
    color: colors.textSoft,
    fontSize: 12,
    fontWeight: "700"
  },
  tagRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm
  },
  tagChip: {
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.goldMuted,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs
  },
  tagText: {
    color: colors.goldBright,
    fontSize: 11,
    textTransform: "uppercase",
    letterSpacing: 0.6
  },
  rateTitle: {
    marginTop: spacing.sm,
    color: colors.text,
    fontSize: 14,
    fontWeight: "800",
    textTransform: "uppercase",
    letterSpacing: 0.8
  },
  ratingRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.xs
  },
  ratingPill: {
    width: 34,
    height: 34,
    borderRadius: radius.pill,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.panelAlt,
    borderWidth: 1,
    borderColor: colors.border
  },
  ratingPillWide: {
    minWidth: 58,
    height: 34,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.pill,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.panelAlt,
    borderWidth: 1,
    borderColor: colors.border
  },
  ratingPillActive: {
    backgroundColor: colors.gold,
    borderColor: colors.goldBright
  },
  ratingText: {
    color: colors.textSoft,
    fontWeight: "800"
  },
  ratingTextActive: {
    color: colors.background
  },
  promptText: {
    color: colors.textMuted,
    fontSize: 12,
    lineHeight: 18
  },
  focusText: {
    color: colors.goldBright,
    fontSize: 12,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.8
  }
});
