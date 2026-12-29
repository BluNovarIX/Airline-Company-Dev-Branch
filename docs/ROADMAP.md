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
- [x] Custom starting money, aircraft, routes, reputation and facilities (resource provisioning is staged with later gameplay systems).
- [x] Airline name, tagline, emblem style and brand colours.

## Phase 3 — Aircraft and fleet
- [x] Fictional manufacturers and aircraft catalogue.
- [x] Purchase and lease options.
- [x] Fleet availability, route assignment, aircraft range validation and purchase/lease costs.
- [x] Cabin classes, seat layouts, capacity editor and interior colours.
- [x] Aircraft livery colours, pattern, registration and simple 2D preview.

## Phase 4 — Airports and route management
- [x] Real-world airport data across five regions, filtered by selected region.
- [x] Interactive airport and route maps with airport details.
- [x] Route planning with distance, demand and initial operating-cost estimates.
- [x] Weekly frequency, aircraft assignment, route removal and aircraft weekly utilisation limits.

## Phase 5 — Flight and passenger simulation
- [~] Daily route operations report passenger totals, estimated load factors and route revenue; flight scheduling and aircraft position tracking remain.
- [x] Initial route-based passenger demand model using airport demand and competition settings.
- [x] Economy, Premium Economy, Business and First Class seat configuration and route selection.
- [x] Route-level pricing strategies (value, balanced and premium) with demand trade-offs.
- [x] Route-level onboard service tiers with per-passenger operating costs and reputation effects.

## Phase 6 — Finances and competition
- [x] Daily income, operating expenses, cash flow and basic financial summaries.
- [x] Rolling 90-day financial history, recent daily statements and route-level operating profit reports.
- [x] Distance-based fuel costs, airport fees, handling and lease expenses.
- [~] AI airline profiles and competitor pressure influence passenger demand; competitor route launches, fleet growth and fare responses remain.
- [~] Reputation responds to operating results; milestone progression remains to be added.

## Phase 7 — Tutorials and interface
- [x] Interactive first-game checklist and getting-started guide.
- [x] Initial in-game handbook and simulation guidance.
- [x] Contextual management guidance for fleet, routes and cash reserves.
- [x] Responsive navy-and-blue command-centre layout with selectable dark and light appearances.
- [~] Customisable dashboards and a full notification centre remain.

## Phase 8 — Testing and first release
- [ ] Mobile Safari and Chrome testing (requires hands-on device testing).
- [ ] Desktop browser testing (requires hands-on browser testing).
- [ ] Save/reload, backup and recovery tests.
- [ ] Economy balancing and regression testing.
- [~] GitHub Pages build and artifact upload pass; deployment job currently fails and requires repository Pages configuration/diagnosis.

## Explicitly deferred from first release
Cargo, charter/private aviation, player-owned airports, aviation subsidiaries, manufacturing, advanced research, multiplayer, player accounts, cloud saves and social systems are later-update features.
