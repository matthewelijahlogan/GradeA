# GradeA

Black-and-gold dating app concept repo with:

- A standalone React Native JavaScript client in `mobile/`
- A Render-ready mock API in `server/`
- Product and architecture docs in `docs/`

This scaffold keeps the core of your idea:

- Women rate men on a `1-10` scale plus rare `Grade A` votes
- Men are alerted when a woman gives them `5+`
- Real-world follow-through matters more than endless chatting
- Contact capacity stays limited until verified meetups happen
- Women surface in proximity search through engagement signals instead of male beauty scores

It also makes one deliberate product adjustment for trust and privacy:

- The "competition" layer is modeled as an anonymized contender board, not a raw feed of named women and private message behavior

That preserves the strategic dynamic you want without turning the app into a privacy or harassment trap.

## Repo Layout

```text
.
|-- docs/
|   |-- architecture.md
|   `-- product-spec.md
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
|-- .env.example
|-- package.json
`-- render.yaml
```

## Local Development

Install backend dependencies:

```bash
npm --prefix server install
```

Install mobile dependencies:

```bash
npm --prefix mobile install
```

Run the API:

```bash
npm run dev:api
```

Run the React Native app:

```bash
npm run start:mobile
```

You can also open platform targets:

```bash
npm run android
npm run ios
```

## Render

Render can host the backend and database. The React Native app itself is not hosted on Render as a native binary; it runs as a standalone native app and talks to the Render API.

This repo includes `render.yaml` to create:

- `gradea-api` Node web service
- `gradea-db` PostgreSQL database

## Current Scope

What is implemented today:

- Black-and-gold mobile concept UI
- Women-led rating flow prototype
- Grade A consensus-tier prototype
- Contender board prototype
- Trust gate, conversation-cap, and proximity-search prototype
- Public talking graph and live-date queue prototype
- Verified meetup rules and reward loop prototype
- Periodic bottom-banner ad prototype
- Mock JSON API for the app contract

What comes next:

- Real auth and onboarding
- Persistent PostgreSQL data model
- Image upload and moderation
- Messaging, ranking, and scheduling flows
- Opt-in proximity verification using native location permissions plus an in-person confirmation handshake
