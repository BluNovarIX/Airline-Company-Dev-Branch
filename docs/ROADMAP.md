# Airline Company — developer implementation roadmap

**Audience:** developers and contributors. This document tracks implementation scope, technical work, verification and release readiness.

This is the engineering checklist for the first playable release. Player-facing progress is summarised in [Player Roadmap](PLAYER-ROADMAP.md). Post-launch engineering work is tracked in [Developer Future Features Roadmap](FUTURE-ROADMAP.md), with a player-friendly summary in [Player Future Updates](PLAYER-FUTURE-ROADMAP.md).

## Phase 1 — Project foundations
- [x] Inspect the existing browser prototype and repository.
- [x] Preserve the pre-development version on a dedicated backup branch.
- [x] Create a development branch so work can be reviewed before release.
- [x] Separate HTML, CSS and JavaScript into maintainable files.
- [x] Add versioned save data, validation and migration tests.
- [x] Add a lightweight test harness, automated syntax/save tests and deployment documentation.

## Phase 2 — New game and airline creation
- [x] New-game flow with region selection and browser-based first launch.
- [~] Initial settings controls cover difficulty, starting year, economy, competitors, progression, speed and optional random events; further gameplay-rule controls remain.
- [x] Custom starting money, aircraft, routes, reputation and facilities, with equal facility starts for AI competitors.
- [x] Airline name, tagline, emblem style and brand colours.

## Phase 3 — Aircraft and fleet
- [x] Fictional manufacturers and aircraft catalogue.
- [x] Purchase, lease, aircraft resale and lease-return options.\n- [x] Aircraft models unlock by fictional introduction year as the historical game calendar advances.
- [x] Fleet availability, route assignment, aircraft range validation and purchase/lease costs.
- [x] Cabin classes, seat layouts, capacity editor and interior colours.
- [x] Aircraft livery colours, pattern, registration and simple 2D preview.

## Phase 4 — Airports and route management
- [x] Real-world airport data across five regions, filtered by selected region.
- [x] Interactive airport and route maps with airport details.
- [x] Route planning with distance, demand and initial operating-cost estimates.
- [x] Weekly frequency, aircraft assignment, route removal and aircraft weekly utilisation limits.

## Phase 5 — Flight and passenger simulation
- [x] Scheduled weekly frequencies are distributed across actual operating days; daily route reports include passengers, load factors, revenue and profit, with a rolling flight log.\n- [~] Aircraft positioning between route origins is still abstracted.
- [x] Aircraft condition deteriorates with use, affects reliability and can be restored through paid maintenance.
- [x] Airline operations offices, maintenance bases and passenger lounges can be built at airports, with recurring upkeep and gameplay effects.
- [x] Seasonal demand variation and automatic generalised staffing costs.
- [x] Initial route-based passenger demand model using airport demand and competition settings.
- [x] Economy, Premium Economy, Business and First Class seat configuration and route selection.
- [x] Route-level pricing strategies (value, balanced and premium) with demand trade-offs.
- [x] Route-level onboard service tiers with per-passenger operating costs and reputation effects.
- [x] In-game route management for changing weekly frequency, base fares, pricing strategy and onboard service.

## Phase 6 — Finances and competition
- [x] Daily income, operating expenses, cash flow and basic financial summaries.
- [x] Rolling 90-day financial history, recent daily statements and route-level operating profit reports.
- [x] Distance-based fuel costs, airport fees, handling and lease expenses.
- [x] AI airlines start with the same cash, starting aircraft, starting route count and reputation as the player; starting resources are derived from the selected new-game settings.
- [x] AI airlines start fairly, lease or purchase and upgrade aircraft as historical models unlock, launch routes, adjust fares to demand and competition, invest in facilities and simulate operating income/costs.\n- [~] Deeper network optimisation and strategic response to long-term player expansion remain.
- [x] Reputation responds to operating results.
- [x] One-off progression milestones award cash bonuses for fleet, route, passenger and revenue achievements.
- [x] Business loans with daily repayments, early settlement and saved balances.
- [x] Optional bankruptcy rules and a one-time private investment rescue offer.

## Phase 7 — Tutorials and interface
- [x] Interactive first-game checklist and getting-started guide.
- [x] Initial in-game handbook and simulation guidance.
- [x] Contextual management guidance for fleet, routes and cash reserves.
- [x] Responsive navy-and-blue command-centre layout with selectable dark and light appearances.
- [~] Customisable dashboards and a full notification centre remain.

## Phase 8 — Testing and first release
- [ ] Mobile Safari and Chrome testing (requires hands-on device testing).
- [ ] Desktop browser testing (requires hands-on browser testing).
- [x] Automated save/reload, migration, aircraft condition, facility, loan, flight-log, milestone and financial-rule persistence tests.
- [x] Player save export and import for portable backups.
- [ ] Further manual save/reload and recovery tests.
- [ ] Economy balancing and regression testing.
- [x] GitHub Pages deployment from the `dev` branch succeeds; build, automated checks and publish job complete.

## Explicitly deferred from first release
Cargo, charter/private aviation, player-owned airports, aviation subsidiaries, manufacturing, advanced research, multiplayer, player accounts, cloud saves and social systems are later-update features.

- [x] Development-only admin panel in Settings for adding credits, setting reputation, unlocking all aircraft, completing milestones without rewards and advancing the game year.

- [x] New-game difficulty presets now determine starting cash and reputation; every new airline receives one selected starter aircraft automatically.
- [x] Expanded the fictional aircraft catalogue with six additional historically dated models.
