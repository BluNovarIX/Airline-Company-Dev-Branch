# Running Airline Company in a browser

The game is a static browser application. It is designed for mobile and desktop browsers and uses local browser storage for saves.

## Development preview

The development branch is deployed to GitHub Pages by the deploy-pages workflow after each push. The expected address is:

https://blunovarix.github.io/Airline-Company/

The first deployment requires the repository Pages source to be set to **GitHub Actions**. The workflow has the pages: write and id-token: write permissions required for deployment. If the repository's Pages source is not configured for Actions, the deployment job will report that setting and must be enabled in Settings → Pages.

## Testing

- Open the deployed address in Safari, Chrome or a desktop browser.
- Create a new airline and select a region.
- Acquire or start with an aircraft, then create a route between two airports.
- Assign an aircraft with sufficient range.
- Advance days and inspect passenger totals, revenue and expenses.
- Edit the airline brand, customise an aircraft livery and cabin layout.
- Refresh the browser to verify that the local save restores the game.

Saves are stored on the device and browser where the game is played. They are not synchronised between devices. Clearing site data will remove the local save.
