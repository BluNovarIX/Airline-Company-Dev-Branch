# Testing

## Save-data tests

The save codec is dependency-free and can be tested with Node.js:

```sh
node --test tests/save.test.js
```

The tests cover current save round-tripping, migration of the original unversioned prototype save, malformed/unsupported save rejection, and basic value sanitisation.

## Browser smoke test

1. Open the application in Safari or Chrome.
2. Confirm the overview, fleet, routes, finances and airports navigation works.
3. Change the company name, acquire an aircraft and open a route.
4. Advance several days and confirm the cash/revenue/expense values update.
5. Reload the page and confirm the saved company, fleet and routes return.
6. Repeat at a narrow mobile viewport and confirm the bottom navigation and dialogs remain usable.

## Known prototype limitations

Aircraft catalogue entries and airport choices are still illustrative placeholders. Route scheduling and passenger calculations are simplified and are not yet a complete flight simulation. These are addressed in later phases.
