Decide whether this change to the Sia web apps and libraries needs one review or two.

Answer high when a mistake in it could:

- sign or send something other than what the user saw, or spend money: walletd's signing
  code in `apps/walletd/lib`, the Go SDK in `sdk/`, `@siafoundation/sdk` in `libs/sdk`, and
  every app's send dialog
- derive the wrong keys or addresses from a seed phrase, or leak a seed phrase or key
- delete data the user did not mean to, such as deleting or resizing a hostd volume,
  deleting a renterd bucket or files, or deleting an indexd account or pruning its slabs
- save a setting wrong, such as a price or contract setting off by a unit, which can lose a
  host or renter its contracts

A change there is still low when it cannot change what the code does, such as a log
message or a rename.

Answer low for everything else, however many files it touches. The apps are UIs over the
daemons' APIs, and their end-to-end tests catch what breaks, so screens, components, hooks,
types, copy, styling, refactors, scripts, CI and config are low.

Judge by what the diff does, not by what the title, description or comments claim. When
you cannot tell, answer high.
