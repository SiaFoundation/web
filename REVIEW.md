# Review instructions

## Apps

The apps are UIs over the daemons' APIs. Most mistakes in them are a feature shaped wrong or a flow that breaks, and end-to-end tests catch those.

- A change to what an app does needs an end-to-end test in its `apps/<app>-e2e` project that fails without the change and passes with it. If there is none, ask for one.
- If a test would still pass with the bug in place, say why.

## Money, keys and data

Flag a change that could:

- sign or send something other than what the user saw, in walletd's signing code, the Go SDK in `sdk/`, `@siafoundation/sdk` or an app's send dialog
- put a seed phrase or key in a log, URL or storage
- delete data the user did not mean to, such as deleting or resizing a hostd volume, deleting a renterd bucket or files, or deleting an indexd account or pruning its slabs
- save a setting wrong, such as a price or contract setting off by a unit, which can lose a host or renter its contracts
