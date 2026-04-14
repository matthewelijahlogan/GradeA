import React, { useEffect, useMemo, useState } from "react";
import {
  Image,
  ImageBackground,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  StatusBar,
  Text,
  View
} from "react-native";
import { ProfileCard } from "./src/components/ProfileCard";
import { StatCard } from "./src/components/StatCard";
import { TabButton } from "./src/components/TabButton";
import {
  adMessages,
  boards,
  conversationPolicy,
  liveDates,
  men,
  meetupSteps,
  proximityWomen,
  productPillars,
  publicThreads,
  rules,
  trustGates
} from "./src/data/mockData";
import { colors, radius, spacing } from "./src/theme";

const TABS = ["Discover", "Trust Gate", "Signal Board", "Live Dates"];

function SectionTitle({ eyebrow, title, body }) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.eyebrow}>{eyebrow}</Text>
      <Text style={styles.sectionTitle}>{title}</Text>
      {body ? <Text style={styles.sectionBody}>{body}</Text> : null}
    </View>
  );
}

function SignalRow({ alias, herAttention, hisAttention, status, highlight }) {
  return (
    <View style={[styles.signalRow, highlight && styles.signalRowHighlight]}>
      <Text style={[styles.signalAlias, highlight && styles.signalAliasHighlight]}>
        {alias}
      </Text>
      <Text style={styles.signalCell}>{herAttention}</Text>
      <Text style={styles.signalCell}>{hisAttention}</Text>
      <Text style={styles.signalStatus}>{status}</Text>
    </View>
  );
}

function ThreadRow({ pair, stage, status, visibility }) {
  return (
    <View style={styles.threadRow}>
      <View style={styles.threadHeader}>
        <Text style={styles.threadPair}>{pair}</Text>
        <Text style={styles.threadVisibility}>{visibility}</Text>
      </View>
      <Text style={styles.threadStage}>{stage}</Text>
      <Text style={styles.threadStatus}>{status}</Text>
    </View>
  );
}

function LiveDateRow({ pair, venue, time, status, clear }) {
  return (
    <View style={styles.liveDateRow}>
      <View style={styles.liveDateHeader}>
        <Text style={styles.liveDatePair}>{pair}</Text>
        <Text style={styles.liveDateStatus}>{status}</Text>
      </View>
      <Text style={styles.liveDateVenue}>{venue}</Text>
      <Text style={styles.liveDateTime}>{time}</Text>
      <Text style={styles.liveDateClear}>{clear}</Text>
    </View>
  );
}

function ProximityWomanCard({
  name,
  photo,
  distance,
  likelihoodToRespond,
  likelihoodToCarryConversation,
  meetupBadge,
  note
}) {
  return (
    <View style={styles.proximityCard}>
      <Image source={{ uri: photo }} style={styles.proximityPhoto} />
      <View style={styles.proximityContent}>
        <View style={styles.liveDateHeader}>
          <Text style={styles.liveDatePair}>{name}</Text>
          <Text style={styles.liveDateStatus}>{distance}</Text>
        </View>
        <Text style={styles.liveDateVenue}>
          Likelihood to respond: {likelihoodToRespond}
        </Text>
        <Text style={styles.liveDateTime}>
          Likelihood to carry conversation: {likelihoodToCarryConversation}
        </Text>
        <Text style={styles.liveDateClear}>Meetup badge: {meetupBadge}</Text>
        <Text style={styles.threadStatus}>{note}</Text>
      </View>
    </View>
  );
}

function ratingPassesThreshold(value) {
  return value === "A" || (typeof value === "number" && value >= rules.notificationThreshold);
}

function isPriorityRating(value) {
  return value === "A" || (typeof value === "number" && value >= 8);
}

function formatRating(value) {
  if (!value) {
    return "--";
  }

  return value === "A" ? "Grade A vote" : `${value}`;
}

export default function App() {
  const [activeTab, setActiveTab] = useState("Discover");
  const [selectedManId, setSelectedManId] = useState(men[0].id);
  const [ratings, setRatings] = useState({});
  const [adIndex, setAdIndex] = useState(0);
  const [showBanner, setShowBanner] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setShowBanner((current) => {
        const next = !current;

        if (next) {
          setAdIndex((index) => (index + 1) % adMessages.length);
        }

        return next;
      });
    }, 7000);

    return () => clearInterval(interval);
  }, []);

  const selectedMan = useMemo(
    () => men.find((profile) => profile.id === selectedManId) || men[0],
    [selectedManId]
  );

  const selectedBoard = boards[selectedMan.id];
  const selectedRating = ratings[selectedMan.id];
  const boardUnlocked = ratingPassesThreshold(selectedRating);

  const yourLane = {
    alias: "You",
    herAttention: isPriorityRating(selectedRating)
      ? "Aggressive"
      : boardUnlocked
        ? "Steady"
        : "Private",
    hisAttention: isPriorityRating(selectedRating)
      ? "High"
      : boardUnlocked
        ? "Warm"
        : "None",
    status: isPriorityRating(selectedRating)
      ? "Priority"
      : boardUnlocked
        ? "Open"
        : "Locked"
  };

  const handleRate = (manId, value) => {
    setSelectedManId(manId);
    setRatings((current) => ({
      ...current,
      [manId]: value
    }));

    if (ratingPassesThreshold(value)) {
      setActiveTab("Signal Board");
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.hero}>
          <ImageBackground
            source={{ uri: selectedMan.photo }}
            style={styles.heroPhoto}
            imageStyle={styles.heroPhotoImage}
          >
            <View style={styles.heroPhotoOverlay}>
              <Image
                source={require("./assets/logo.png")}
                style={styles.heroLogo}
                resizeMode="contain"
              />
              <View style={styles.heroChipRow}>
                <View style={styles.heroChip}>
                  <Text style={styles.heroChipText}>{selectedMan.publicTier}</Text>
                </View>
                <View style={styles.heroChipMuted}>
                  <Text style={styles.heroChipMutedText}>
                    {selectedMan.gradeAVotes}/{selectedMan.gradeAThreshold} women agree
                  </Text>
                </View>
              </View>
              <Text style={styles.heroTitle}>Women rate men. Reality decides the rank.</Text>
              <Text style={styles.heroBody}>
                Men stay publicly labeled as 10 until enough women independently agree they
                deserve the Grade A badge. Women are prompted to rate realistically, and men
                do not numerically rate women back. In proximity search, women are surfaced
                through engagement signals instead.
              </Text>
            </View>
          </ImageBackground>
        </View>

        <View style={styles.tabRow}>
          {TABS.map((tab) => (
            <TabButton
              key={tab}
              label={tab}
              active={tab === activeTab}
              onPress={() => setActiveTab(tab)}
            />
          ))}
        </View>

        {activeTab === "Discover" ? (
          <>
            <View style={styles.statsRow}>
              <StatCard
                label="Alert Threshold"
                value="5+"
                detail="Men only see signals once a woman rates them five or higher."
              />
              <StatCard
                label="Grade A Unlock"
                value="50"
                detail="A man must earn fifty independent Grade A votes before the public badge activates."
              />
              <StatCard
                label="Thread Cap"
                value={`${rules.maxTwoWayExchanges}`}
                detail="Women get thirty two-way exchanges before Proximity Clear is required."
              />
              <StatCard
                label="Meetup Reward"
                value={`+${rules.meetupRewardSlots}`}
                detail="Verified dates expand access and strengthen the account's reputation."
              />
            </View>

            <SectionTitle
              eyebrow="Core Loop"
              title="Strict scoring creates the premium feel."
              body="The product leans on realism instead of inflation. Women control the public male rating, and the Grade A badge only appears after consensus."
            />

            <View style={styles.featuredCard}>
              <View style={styles.featuredHeader}>
                <Text style={styles.featuredEyebrow}>Featured tonight</Text>
                <Text style={styles.featuredMeta}>{selectedMan.city}</Text>
              </View>
              <Text style={styles.featuredTitle}>{selectedMan.name} is the current draw.</Text>
              <Text style={styles.featuredBody}>
                {selectedMan.publicTier} tier, {selectedMan.gradeAVotes} women already voting
                top-tier, and {selectedMan.verifiedMeetups} verified dates driving the heat.
              </Text>
            </View>

            <View style={styles.pillarGrid}>
              {productPillars.map((pillar) => (
                <View key={pillar.title} style={styles.pillarCard}>
                  <Text style={styles.pillarTitle}>{pillar.title}</Text>
                  <Text style={styles.pillarBody}>{pillar.body}</Text>
                </View>
              ))}
            </View>

            <View style={styles.realismCard}>
              <Text style={styles.realismTitle}>Realism Prompt</Text>
              <Text style={styles.realismBody}>
                Women are prompted to rate honestly before every score. A 10 means rare.
                Grade A means elite and should be used sparingly. Men can shortlist and
                pursue, but they do not score women numerically. Women are represented by
                algorithmic engagement signals in proximity search.
              </Text>
            </View>

            <SectionTitle
              eyebrow="Discovery"
              title="Only women score men."
              body="Tap a card, rate him realistically, and use Grade A only if he truly deserves the highest tier."
            />

            <View style={styles.profileList}>
              {men.map((profile) => (
                <ProfileCard
                  key={profile.id}
                  profile={profile}
                  selected={profile.id === selectedMan.id}
                  selectedRating={ratings[profile.id]}
                  onSelect={() => setSelectedManId(profile.id)}
                  onRate={(value) => handleRate(profile.id, value)}
                />
              ))}
            </View>
          </>
        ) : null}

        {activeTab === "Trust Gate" ? (
          <>
            <SectionTitle
              eyebrow="Trust Gate"
              title="Underage filtering and bot suppression are product-critical."
              body="The app should feel hard to fake. These systems are first-class, not afterthoughts."
            />

            <View style={styles.pillarGrid}>
              {trustGates.map((gate) => (
                <View key={gate.title} style={styles.pillarCard}>
                  <Text style={styles.pillarTitle}>{gate.title}</Text>
                  <Text style={styles.metricText}>{gate.metric}</Text>
                  <Text style={styles.pillarBody}>{gate.body}</Text>
                </View>
              ))}
            </View>

            <View style={styles.policyCard}>
              <Text style={styles.policyTitle}>{conversationPolicy.title}</Text>
              <Text style={styles.policyBody}>{conversationPolicy.body}</Text>
              <View style={styles.policyBullets}>
                {conversationPolicy.bullets.map((bullet) => (
                  <Text key={bullet} style={styles.policyBullet}>
                    {`- ${bullet}`}
                  </Text>
                ))}
              </View>
            </View>
          </>
        ) : null}

        {activeTab === "Signal Board" ? (
          <>
            <SectionTitle
              eyebrow="Signal Board"
              title={`${selectedMan.name} opens at ${rules.notificationThreshold}+.`}
              body="The contender board is strategic, but not fully invasive. DM contents stay private while public pair visibility drives heat around the app."
            />

            <View style={styles.boardCard}>
              <Text style={styles.boardName}>{selectedMan.name}</Text>
              <Text style={styles.boardSummary}>{selectedBoard.strategy}</Text>

              <View style={styles.boardStatsRow}>
                <View style={styles.boardStat}>
                  <Text style={styles.boardStatValue}>{formatRating(selectedRating)}</Text>
                  <Text style={styles.boardStatLabel}>your score</Text>
                </View>
                <View style={styles.boardStat}>
                  <Text style={styles.boardStatValue}>{selectedMan.publicTier}</Text>
                  <Text style={styles.boardStatLabel}>public tier</Text>
                </View>
                <View style={styles.boardStat}>
                  <Text style={styles.boardStatValue}>
                    {selectedMan.gradeAVotes}/{selectedMan.gradeAThreshold}
                  </Text>
                  <Text style={styles.boardStatLabel}>Grade A votes</Text>
                </View>
              </View>

              {boardUnlocked ? (
                <>
                  <View style={styles.tableHeader}>
                    <Text style={styles.tableHeaderText}>Lane</Text>
                    <Text style={styles.tableHeaderText}>Her attention</Text>
                    <Text style={styles.tableHeaderText}>His attention</Text>
                    <Text style={styles.tableHeaderText}>Status</Text>
                  </View>

                  <SignalRow {...yourLane} highlight />

                  {selectedBoard.rivals.map((rival) => (
                    <SignalRow key={rival.alias} {...rival} />
                  ))}

                  <View style={styles.rewardCard}>
                    <Text style={styles.rewardTitle}>Reward Loop</Text>
                    <Text style={styles.rewardBody}>{selectedBoard.reward}</Text>
                  </View>
                </>
              ) : (
                <View style={styles.lockedCard}>
                  <Text style={styles.lockedTitle}>Board locked</Text>
                  <Text style={styles.lockedBody}>
                    Rate {selectedMan.name.split(" ")[0]} at {rules.notificationThreshold} or
                    higher to alert him and open this board.
                  </Text>
                </View>
              )}
            </View>

            <SectionTitle
              eyebrow="Public Pair Visibility"
              title="Everyone can see who is talking to who."
              body="The public graph shows the pair and the heat level, but not the private messages themselves."
            />

            <View style={styles.threadList}>
              {publicThreads.map((thread) => (
                <ThreadRow key={thread.pair} {...thread} />
              ))}
            </View>
          </>
        ) : null}

        {activeTab === "Live Dates" ? (
          <>
            <SectionTitle
              eyebrow="Live Dates"
              title="Queue the dates in public, prove them in person."
              body="This screen combines the live-date queue, proximity-clear state, and the final verification sequence."
            />

            <View style={styles.threadList}>
              {liveDates.map((date) => (
                <LiveDateRow key={`${date.pair}-${date.time}`} {...date} />
              ))}
            </View>

            <SectionTitle
              eyebrow="Proximity Search"
              title="Women are ranked here by engagement realism, not by men scoring them."
              body="The algorithm showcases whether she tends to respond, carry a conversation, and whether she has ever actually met someone."
            />

            <View style={styles.threadList}>
              {proximityWomen.map((woman) => (
                <ProximityWomanCard key={woman.name} {...woman} />
              ))}
            </View>

            <View style={styles.meetupCard}>
              <Text style={styles.meetupHeading}>Verification flow</Text>

              {meetupSteps.map((step, index) => (
                <View key={step} style={styles.stepRow}>
                  <View style={styles.stepIndex}>
                    <Text style={styles.stepIndexText}>{index + 1}</Text>
                  </View>
                  <Text style={styles.stepText}>{step}</Text>
                </View>
              ))}
            </View>

            <View style={styles.rewardGrid}>
              <View style={styles.rewardGridCard}>
                <Text style={styles.rewardGridLabel}>For men</Text>
                <Text style={styles.rewardGridValue}>
                  +{rules.meetupRewardSlots} live outreach slots
                </Text>
                <Text style={styles.rewardGridBody}>
                  The system rewards real dates, not endless text stamina.
                </Text>
              </View>

              <View style={styles.rewardGridCard}>
                <Text style={styles.rewardGridLabel}>For women</Text>
                <Text style={styles.rewardGridValue}>Proximity Clear resets the thread cap</Text>
                <Text style={styles.rewardGridBody}>
                  Converting strong chemistry into real meetings keeps the thread alive and
                  strengthens her strategic access.
                </Text>
              </View>
            </View>
          </>
        ) : null}
      </ScrollView>

      {showBanner ? (
        <View style={styles.banner}>
          <View style={styles.bannerBadge}>
            <Text style={styles.bannerBadgeText}>Sponsor</Text>
          </View>
          <Text style={styles.bannerText}>{adMessages[adIndex]}</Text>
        </View>
      ) : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background
  },
  scroll: {
    flex: 1
  },
  content: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: 132,
    gap: spacing.xl
  },
  hero: {
    overflow: "hidden",
    backgroundColor: colors.panel,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "flex-start"
  },
  heroPhoto: {
    width: "100%",
    minHeight: 420
  },
  heroPhotoImage: {
    borderRadius: radius.lg
  },
  heroPhotoOverlay: {
    minHeight: 420,
    justifyContent: "space-between",
    padding: spacing.xl,
    backgroundColor: "rgba(0, 0, 0, 0.4)"
  },
  heroLogo: {
    width: 220,
    height: 84,
    marginBottom: spacing.lg
  },
  heroChipRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm
  },
  heroChip: {
    backgroundColor: colors.gold,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs
  },
  heroChipText: {
    color: colors.background,
    fontSize: 12,
    fontWeight: "900",
    textTransform: "uppercase",
    letterSpacing: 0.9
  },
  heroChipMuted: {
    backgroundColor: "rgba(17, 17, 17, 0.82)",
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.goldMuted,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs
  },
  heroChipMutedText: {
    color: colors.text,
    fontSize: 11,
    fontWeight: "800"
  },
  heroTitle: {
    marginTop: spacing.sm,
    color: colors.text,
    fontSize: 34,
    lineHeight: 40,
    fontWeight: "900"
  },
  heroBody: {
    marginTop: spacing.md,
    color: colors.textSoft,
    fontSize: 16,
    lineHeight: 24
  },
  tabRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm
  },
  statsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.md
  },
  sectionHeader: {
    gap: spacing.xs
  },
  eyebrow: {
    color: colors.goldBright,
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 1.4,
    textTransform: "uppercase"
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 28,
    lineHeight: 34,
    fontWeight: "900"
  },
  sectionBody: {
    color: colors.textMuted,
    fontSize: 15,
    lineHeight: 22
  },
  featuredCard: {
    backgroundColor: colors.panel,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg
  },
  featuredHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: spacing.md
  },
  featuredEyebrow: {
    color: colors.goldBright,
    fontSize: 12,
    fontWeight: "900",
    textTransform: "uppercase",
    letterSpacing: 1
  },
  featuredMeta: {
    color: colors.textMuted,
    fontSize: 12,
    textTransform: "uppercase",
    letterSpacing: 0.8
  },
  featuredTitle: {
    marginTop: spacing.sm,
    color: colors.text,
    fontSize: 24,
    fontWeight: "900"
  },
  featuredBody: {
    marginTop: spacing.sm,
    color: colors.textSoft,
    fontSize: 14,
    lineHeight: 22
  },
  pillarGrid: {
    gap: spacing.md
  },
  pillarCard: {
    backgroundColor: colors.panelAlt,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg
  },
  pillarTitle: {
    color: colors.goldBright,
    fontSize: 17,
    fontWeight: "800"
  },
  metricText: {
    marginTop: spacing.xs,
    color: colors.text,
    fontSize: 12,
    fontWeight: "800",
    textTransform: "uppercase",
    letterSpacing: 0.8
  },
  pillarBody: {
    marginTop: spacing.sm,
    color: colors.textSoft,
    fontSize: 14,
    lineHeight: 22
  },
  realismCard: {
    backgroundColor: "#1b1407",
    borderRadius: radius.md,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.goldMuted
  },
  realismTitle: {
    color: colors.goldBright,
    fontSize: 14,
    fontWeight: "800",
    textTransform: "uppercase",
    letterSpacing: 0.8
  },
  realismBody: {
    marginTop: spacing.sm,
    color: colors.textSoft,
    fontSize: 14,
    lineHeight: 22
  },
  profileList: {
    gap: spacing.lg
  },
  policyCard: {
    backgroundColor: colors.panel,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg
  },
  policyTitle: {
    color: colors.goldBright,
    fontSize: 20,
    fontWeight: "900"
  },
  policyBody: {
    marginTop: spacing.sm,
    color: colors.textSoft,
    fontSize: 15,
    lineHeight: 22
  },
  policyBullets: {
    marginTop: spacing.md,
    gap: spacing.xs
  },
  policyBullet: {
    color: colors.textMuted,
    fontSize: 14,
    lineHeight: 22
  },
  boardCard: {
    backgroundColor: colors.panel,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    gap: spacing.md
  },
  boardName: {
    color: colors.text,
    fontSize: 30,
    fontWeight: "900"
  },
  boardSummary: {
    color: colors.textSoft,
    fontSize: 15,
    lineHeight: 22
  },
  boardStatsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.md
  },
  boardStat: {
    flex: 1,
    minWidth: 100,
    backgroundColor: colors.panelAlt,
    borderRadius: radius.md,
    padding: spacing.md
  },
  boardStatValue: {
    color: colors.goldBright,
    fontSize: 24,
    fontWeight: "800"
  },
  boardStatLabel: {
    color: colors.textMuted,
    fontSize: 12,
    textTransform: "uppercase",
    letterSpacing: 0.8
  },
  tableHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: spacing.sm,
    paddingBottom: spacing.xs,
    borderBottomWidth: 1,
    borderBottomColor: colors.border
  },
  tableHeaderText: {
    flex: 1,
    color: colors.textMuted,
    fontSize: 11,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.8
  },
  signalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: spacing.sm,
    backgroundColor: colors.panelAlt,
    borderRadius: radius.md,
    padding: spacing.md
  },
  signalRowHighlight: {
    borderWidth: 1,
    borderColor: colors.goldBright
  },
  signalAlias: {
    flex: 1,
    color: colors.text,
    fontSize: 13,
    fontWeight: "700"
  },
  signalAliasHighlight: {
    color: colors.goldBright
  },
  signalCell: {
    flex: 1,
    color: colors.textSoft,
    fontSize: 13
  },
  signalStatus: {
    flex: 1,
    color: colors.goldBright,
    fontSize: 13,
    fontWeight: "700"
  },
  rewardCard: {
    backgroundColor: "#1b1407",
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.goldMuted
  },
  rewardTitle: {
    color: colors.goldBright,
    fontSize: 14,
    fontWeight: "800",
    textTransform: "uppercase",
    letterSpacing: 0.8
  },
  rewardBody: {
    marginTop: spacing.xs,
    color: colors.textSoft,
    fontSize: 14,
    lineHeight: 21
  },
  lockedCard: {
    backgroundColor: colors.panelAlt,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg
  },
  lockedTitle: {
    color: colors.goldBright,
    fontSize: 18,
    fontWeight: "800"
  },
  lockedBody: {
    marginTop: spacing.sm,
    color: colors.textSoft,
    fontSize: 14,
    lineHeight: 22
  },
  threadList: {
    gap: spacing.md
  },
  threadRow: {
    backgroundColor: colors.panel,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg
  },
  threadHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: spacing.md
  },
  threadPair: {
    color: colors.text,
    fontSize: 18,
    fontWeight: "800"
  },
  threadVisibility: {
    color: colors.goldBright,
    fontSize: 11,
    fontWeight: "800",
    textTransform: "uppercase",
    letterSpacing: 0.8
  },
  threadStage: {
    marginTop: spacing.sm,
    color: colors.textSoft,
    fontSize: 14,
    fontWeight: "700"
  },
  threadStatus: {
    marginTop: spacing.xs,
    color: colors.textMuted,
    fontSize: 13,
    lineHeight: 20
  },
  liveDateRow: {
    backgroundColor: colors.panel,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg
  },
  proximityCard: {
    backgroundColor: colors.panel,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: "hidden"
  },
  proximityPhoto: {
    width: "100%",
    height: 240,
    backgroundColor: colors.panelAlt
  },
  proximityContent: {
    padding: spacing.lg
  },
  liveDateHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: spacing.md
  },
  liveDatePair: {
    color: colors.text,
    fontSize: 18,
    fontWeight: "800"
  },
  liveDateStatus: {
    color: colors.goldBright,
    fontSize: 12,
    fontWeight: "900",
    textTransform: "uppercase",
    letterSpacing: 0.8
  },
  liveDateVenue: {
    marginTop: spacing.sm,
    color: colors.textSoft,
    fontSize: 14,
    lineHeight: 20
  },
  liveDateTime: {
    marginTop: spacing.xs,
    color: colors.text,
    fontSize: 13,
    fontWeight: "700"
  },
  liveDateClear: {
    marginTop: spacing.xs,
    color: colors.textMuted,
    fontSize: 13,
    lineHeight: 20
  },
  meetupCard: {
    backgroundColor: colors.panel,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    gap: spacing.md
  },
  meetupHeading: {
    color: colors.text,
    fontSize: 24,
    fontWeight: "900"
  },
  stepRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: spacing.md
  },
  stepIndex: {
    width: 32,
    height: 32,
    borderRadius: radius.pill,
    backgroundColor: colors.gold,
    alignItems: "center",
    justifyContent: "center"
  },
  stepIndexText: {
    color: colors.background,
    fontWeight: "900"
  },
  stepText: {
    flex: 1,
    color: colors.textSoft,
    fontSize: 14,
    lineHeight: 22
  },
  rewardGrid: {
    gap: spacing.md
  },
  rewardGridCard: {
    backgroundColor: colors.panelAlt,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg
  },
  rewardGridLabel: {
    color: colors.goldBright,
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 1,
    textTransform: "uppercase"
  },
  rewardGridValue: {
    marginTop: spacing.xs,
    color: colors.text,
    fontSize: 22,
    fontWeight: "900"
  },
  rewardGridBody: {
    marginTop: spacing.sm,
    color: colors.textMuted,
    fontSize: 14,
    lineHeight: 22
  },
  banner: {
    position: "absolute",
    left: spacing.md,
    right: spacing.md,
    bottom: spacing.md,
    backgroundColor: "#171007",
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.goldMuted,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm
  },
  bannerBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
    backgroundColor: colors.gold
  },
  bannerBadgeText: {
    color: colors.background,
    fontSize: 10,
    fontWeight: "900",
    textTransform: "uppercase",
    letterSpacing: 0.8
  },
  bannerText: {
    flex: 1,
    color: colors.textSoft,
    fontSize: 12,
    lineHeight: 18
  }
});
