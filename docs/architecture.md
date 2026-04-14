# GradeA Architecture

## Important Hosting Note

Render can host the API, database, and an optional admin or landing site.

The React Native app itself is not "hosted on Render" as a mobile binary. It runs as a standalone native app and uses Render only for the backend.

## Repo Structure

```text
.
|-- docs/
|-- mobile/
|   |-- App.js
|   |-- app.json
|   |-- babel.config.js
|   |-- package.json
|   `-- src/
|       |-- components/
|       |-- data/
|       `-- theme.js
|-- server/
|   |-- package.json
|   `-- src/
|       |-- data/
|       `-- server.js
|-- package.json
`-- render.yaml
```

## Mobile App

Stack:

- React Native
- JavaScript only
- standalone native Android/iOS project structure
- local mock data for fast prototyping

Current app prototype includes:

- a black-and-gold visual system
- manual tab navigation
- discovery cards for men
- `1-10` plus `Grade A` women-only rating controls
- trust-gate and screening sections
- contender board view
- live date queue concepts
- proximity search concepts for women engagement signals
- public pair-visibility concepts
- meetup proof and reward loop view
- periodic bottom-banner ad concept

## Backend

Current backend is a lightweight Node service with mock JSON endpoints so the contract is easy to iterate before adding real persistence.

Planned production backend:

- Node API layer
- PostgreSQL on Render
- Redis or queue-backed jobs for notifications
- object storage for images
- moderation and risk services
- third-party age and liveness verification
- trust scoring and bot-risk pipelines

## Mock API Surface

- `GET /api/health`
- `GET /api/summary`
- `GET /api/discover/men`
- `GET /api/discover/men/:id`
- `GET /api/boards/:id`
- `GET /api/rules`
- `GET /api/trust/screening`
- `GET /api/activity/public-threads`
- `GET /api/live-dates`
- `GET /api/proximity-search/women`
- `GET /api/ads/banner`
- `GET /api/meetups/verification`

## Recommended Production Data Model

### `users`

- auth identity
- role
- status
- verification state

### `profiles`

- bio
- photos
- intent
- city
- attributes

### `age_checks`

- user id
- dob assertion
- vendor verification result
- liveness result
- review state

### `bot_risk_events`

- user id
- event type
- risk score
- action taken

### `interest_signals`

- source user
- target user
- score `1-10` or `Grade A`
- threshold passed flag
- created at

### `grade_a_votes`

- source woman id
- target man id
- vote state
- created at

### `contender_boards`

- target man id
- board status
- open slots
- anonymized contender count

### `shortlists`

- man id
- woman id
- rank
- state

### `date_plans`

- pair id
- venue
- start time
- status

### `date_queue_entries`

- pair id
- queue position
- public visibility flag
- venue area label
- live status

### `meetup_verifications`

- plan id
- dual opt-in state
- proximity confirmation state
- check-in code state
- confidence score

### `reputation_events`

- user id
- event type
- weight
- source

### `public_connections`

- pair id
- visible state
- conversation exchange count
- last stage

### `proximity_profiles`

- user id
- likelihood to respond
- likelihood to carry conversation
- meetup badge state
- trust visibility state

### `ad_impressions`

- user id
- banner campaign id
- placement
- impression time

## Proximity Verification Strategy

The cleanest MVP path is:

1. mutual scheduling
2. opt-in location permission request near the meetup window
3. geofence or distance check around venue
4. in-person confirmation code or QR exchange
5. verification result written to `meetup_verifications`

This avoids relying on always-on background tracking, which is both fragile and invasive.

For the standalone app, the likely client-side path is a native location module plus `react-native-maps` for venue and check-in UI.

## Screening Strategy

### Underage

- DOB gate on first screen
- phone verification before profile creation
- third-party ID plus liveness verification before full activation
- manual review fallback for uncertain matches

### Bot

- device, IP, and phone reputation
- selfie liveness
- signup velocity and behavior heuristics
- quarantine mode before permanent ban

## Public Transparency Strategy

The founder direction calls for public visibility into who is talking to whom and where pairs sit in the live date queue.

To ship that safely, production should:

- store pair visibility separately from private messages
- allow moderation overrides at the account, thread, and date level
- avoid exact venue coordinates on public surfaces
- suppress visibility for blocked, reported, or under-review users

## Rating Strategy

- only women numerically rate men
- men can shortlist or pursue, but they do not assign public numeric scores to women
- `Grade A` is modeled as a consensus tier above `10`
- a man remains publicly displayed as `10` until he crosses the configured Grade A threshold
- women in proximity search are surfaced through algorithmic engagement metrics instead of beauty scoring

## Monetization Strategy

Ads should stay intentionally restrained:

- bottom banner only
- periodic display, not persistent takeover
- no interruption during onboarding, verification, or live date steps
- frequency caps backed by server config

## Render Blueprint

`render.yaml` provisions:

- a Node web service rooted in `server/`
- a PostgreSQL database named `gradea-db`
- `DATABASE_URL` automatically injected into the API service

## Suggested Build Sequence

### Phase 1

- finalize onboarding and profile schema
- wire React Native app to live API
- persist ratings, boards, and schedules in PostgreSQL
- implement underage and bot screening flows
- implement public pair-visibility data model

### Phase 2

- implement auth
- implement messaging and shortlist logic
- add moderation and abuse tooling
- implement conversation-cap enforcement
- implement live date queue and public transparency controls

### Phase 3

- add meetup verification
- add notifications
- add analytics and admin tooling
- add paid banner management and ad frequency controls
