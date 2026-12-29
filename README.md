# Airline Company

Airline Company is a single-player airline management game built as a static web application. It is designed for mobile and desktop browsers, including Safari on iPhone and Chrome on desktop. It is not a native mobile app.

## Current development build

- New-airline setup with five geographical regions and configurable starting resources.
- Difficulty, starting year, economy, competitor count, progression, simulation speed and optional random events.
- Fictional aircraft manufacturers and six aircraft models, with purchase and lease options.
- Real-world airport directory with 37 airports across five regions.
- Interactive airport and route maps using Leaflet and OpenStreetMap tiles.
- Route planning with distance, demand estimates, fares, weekly frequency and aircraft range checks.
- Aircraft assignment, cabin seat classes and interior customisation.
- Airline identity editor with name, tagline, emblem and brand colours.
- Per-aircraft livery colours, patterns and registration, with a simple 2D preview.
- Daily passenger and financial simulation, AI competitor pressure and economy-driven fuel prices.
- Local browser saves with versioned migration.
- Management recommendations, getting-started checklist and in-game handbook.
- Manual day advancement and optional automatic simulation.

## Development branch

Active development takes place on the `dev` branch of this repository. The original `Airline-Company` repository is retained as a backup/reference.

## Play in a browser

The development branch is configured to deploy through GitHub Pages:

https://blunovarix.github.io/Airline-Company-Dev-Branch/

The first deployment requires the repository Pages source to be set to GitHub Actions. Check the Actions tab for the latest deployment workflow before treating the address as live.

## Local preview

Download or clone the repository and open index.html in a modern browser. For the most reliable local preview, serve the folder with a simple static web server so browser storage and external map tiles behave consistently.

## Testing

Automated checks run on pushes to `dev` and `main`:

- Browser JavaScript syntax checks.
- Save-schema round-trip, migration and validation tests.
- Regional airport, aircraft and competitor catalogue integrity tests.

See docs/ROADMAP.md for implementation status and docs/DEPLOYMENT.md for deployment and browser testing instructions.

## Save data

Game saves are stored locally in the browser profile using localStorage. They do not synchronise between devices or browsers. Clearing site data removes the local save. Cloud saves and accounts are intentionally outside the initial release.

## Scope

The first release focuses on passenger airline management. Cargo, charter/private aviation, player-owned airports, subsidiaries, aircraft manufacturing, advanced research, multiplayer and cloud accounts remain later-update features. Aircraft manufacturers and models in the game are fictional; airport locations are real-world references.
