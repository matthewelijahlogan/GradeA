# GradeA Product Spec

## Product Positioning

GradeA is a dating product built around a simple idea: attention should be scarce, real-life follow-through should matter more than chat volume, and desirable users should be filtered through behavior instead of bot-heavy noise.

The founder direction for MVP is a woman-led selection dynamic in which:

- women score men from `1-10`
- women can cast a rare `Grade A` vote above `10`
- men are only alerted at `5+`
- men's quality and access are shaped by credibility and real-world follow-through
- women gain strategic advantages when they correctly identify and convert high-value men
- men do not numerically rate women

## What We Preserve From The Original Concept

### 1. Women-led discovery

Women rate men on a `1-10` scale after reviewing profile depth, intent, and reputation signals.

Women can also cast a `Grade A` vote, but the man remains publicly labeled as `10` until enough women independently agree.

### 2. Men compete on quality

Men are sorted by a mix of:

- desirability score
- credibility score
- verified meetup count
- response consistency
- safety standing

### 2B. Women are not numerically rated by men

Instead of men scoring women, the product uses behavior-based engagement signals in proximity search:

- likelihood to respond
- likelihood to carry conversation
- meetup badge showing whether she has met at least one user before
- trust and safety standing

### 3. Contact scarcity

Men cannot open endless conversations. They receive a limited outbound conversation budget until they complete verified dates.

### 4. Real-world engagement loop

The strongest growth loop is not swiping or chat streaks. It is:

1. signal interest
2. schedule
3. show up
4. verify the meetup
5. earn more access and reputation

## New Founder Requirements

### 1. Underage screening

The app should aggressively filter underage users before they enter the network:

- date-of-birth gate during signup
- phone verification before profile activation
- government ID check through a third-party age verification provider
- selfie plus liveness match against the ID
- hard block on users who fail age confidence checks
- manual review queue for edge cases and suspicious re-registration attempts

### 2. Bot screening

Bot prevention should happen in layers:

- device and IP reputation checks
- phone verification and one-account-per-device friction
- selfie capture with liveness during onboarding
- behavioral velocity scoring on swipes, ratings, and message cadence
- language and reply-pattern risk scoring
- shadow throttling or quarantine for suspicious accounts before full ban

### 3. Conversation cap for women

Women can only continue a limited amount of extended chat without converting to real action.

MVP rule:

- maximum `30` two-way exchanges per woman-man thread
- once the thread hits the cap, the woman must activate `Proximity Clear`
- `Proximity Clear` means scheduling a live date flow or initiating an in-person verification path
- if `Proximity Clear` is not activated, the thread becomes read-only until the next action is taken

### 4. Live date feature

The app should support real-time dating logistics, not just messaging:

- live date request
- queued date board
- active date status
- arrival and confirmation state
- post-date verification result

### 5. Transparent date queue and conversation graph

The founder direction is radical transparency around activity:

- date queue should be visible publicly
- active conversation pairings should be visible publicly
- direct message contents should remain private

This is intentionally high-friction and high-drama. It can increase engagement, but it also creates privacy and harassment risk. The product should treat this as a controlled, review-heavy feature from day one.

### 6. Light monetization

The app should avoid intrusive ads and rely on:

- periodic bottom-banner ads only
- no full-screen interstitials during active use
- no banner during live date verification moments
- low ad frequency tuned to cover operating costs rather than maximize impressions

## What We Adjust For Trust, Privacy, And Abuse Prevention

The original request included exposing rival women and detailed mutual attention patterns around one man. That creates a high-risk privacy and harassment surface. The shipped version should instead use an anonymized contender board.

### Contender board rules

- unlocked when a woman rates a man `5+`
- shows anonymized contender lanes, not private identities
- reveals relative attention bands such as `low`, `warm`, `high`, `locked-in`
- shows whether the man is still open, narrowing, or shortlisting
- never exposes message contents or exact timestamps between other users

### Meetup verification rules

Passive continuous tracking should not be the default. Verification should use:

1. a mutually accepted date with venue and time window
2. a temporary location-sharing window that opens shortly before the meetup
3. a proximity or venue confirmation event
4. an in-person handshake action such as QR or rotating code confirmation

This keeps the "proof of action" mechanic while lowering stalking and spoofing risk.

### Public transparency rules

Because the founder direction now includes public pair visibility and public date queues, the MVP should impose extra controls:

- public conversation visibility shows pair identity and state, not message contents
- public date queue shows pair identity, queue position, status, and venue area, not exact private coordinates
- blocked users should disappear from each other's public graph immediately
- users with trust or safety flags should be excluded from public promotion surfaces
- moderation can disable public visibility per account or per thread

## Core MVP Mechanics

## 1. Woman Rates Man

- score range: `1-10` plus `Grade A`
- `1-4`: private signal only
- `5-7`: man is alerted and woman unlocks contender board access
- `8-10`: man is alerted and signal gets priority weighting
- `Grade A`: counts toward the man's consensus elite-tier activation

### Grade A activation rule

- a woman can cast `Grade A` if she believes the man is beyond a normal `10`
- a man stays publicly displayed as `10` until he reaches the activation threshold
- founder target threshold: `50` independent `Grade A` votes from women
- once the threshold is reached, the public label flips to `Grade A`
- the app should explicitly prompt women to rate realistically before high-tier votes

## 2. Man Reviews His Queue

Men do not mass-message. They receive a ranked queue of women who crossed the threshold and can:

- shortlist
- pass
- hold
- invite to schedule

Men do not assign women public numeric scores. Women instead surface in proximity search through algorithmic engagement signals.

## 3. Contact Budget

Initial budget:

- `3` live outbound threads for men
- `5` contender boards visible at once for women

Budget expansion:

- `+2` outbound slots after each verified meetup
- `+1` premium signal slot for women after converting a high-value man to a verified meetup

## 3B. Conversation Cap

- each woman-man thread allows `30` two-way exchanges before escalation
- at the cap, the app prompts `Proximity Clear`
- `Proximity Clear` can be satisfied by scheduling a live date or initiating an in-person proof flow
- repeated refusal to convert action lowers credibility and discovery priority

## 4. Reputation Model

Two top-line user metrics drive the experience.

### Desirability score

Signals attraction and demand:

- ratings received
- shortlist rate
- response rate
- date request conversion

### Credibility score

Signals trust and real behavior:

- profile completion
- verification level
- no-show rate
- report rate
- verified meetup completion

## 5. Rewards For Women

The reward loop should not be cash-like or predatory. It should unlock better product access:

- more contender boards
- advanced filters
- earlier access to high-credibility men
- signal multipliers
- profile spotlight windows

## Trust And Safety Requirements

- age gate and identity verification
- bot friction at signup
- photo moderation
- report, block, and mute controls
- no public geolocation trails
- no raw public ranking feeds
- no direct exposure of private rival identities
- public visibility moderation controls
- live date panic and exit controls
- repeat-offender detection across devices and numbers

## Initial Data Model

- `users`
- `profiles`
- `interest_signals`
- `contender_boards`
- `shortlists`
- `message_threads`
- `date_plans`
- `meetup_verifications`
- `reputation_events`
- `reports`

## MVP Screens

- onboarding
- home discovery
- trust gate
- male profile detail with `1-10` scoring
- Grade A consensus tracker
- contender board
- public conversation graph
- live date queue
- proximity search with women engagement signals
- active date status
- shortlist queue for men
- scheduling and meetup verification
- monetization rules and banner behavior
- trust/reputation dashboard

## Launch Metrics

- day 7 retention
- signal-to-meetup conversion
- verified meetup rate
- no-show rate
- report rate
- average active conversation count per man
- average time from first signal to first meetup
