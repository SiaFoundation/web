# @siafoundation/indexd-react

## 0.12.0

### Minor Changes

- 06399c8: Added the object blocklist and object accounts APIs.

### Patch Changes

- Updated dependencies [06399c8]
- Updated dependencies [a44bcd1]
- Updated dependencies [fbcb025]
- Updated dependencies [9235602]
  - @siafoundation/indexd-types@0.18.0

## 0.11.0

### Minor Changes

- e0c2415: Aligned the account API with indexd. App metadata is now nested under app, connectKey, quotaMaxPinnedData, connectKeyPinnedData, pinnedSize, and ready were added, and accountAdd and accountRotateKey were removed as indexd has no such routes.
- 7d45402: Added host import API.
- 123bfab: Added hosts scan API.
- 795b29d: Fixed the syncer connect payload, which is the peer address string rather than an object.

### Patch Changes

- Updated dependencies [d8d2e10]
- Updated dependencies [e0c2415]
- Updated dependencies [7d45402]
- Updated dependencies [123bfab]
- Updated dependencies [ac4dd20]
- Updated dependencies [795b29d]
- Updated dependencies [3caeca9]
  - @siafoundation/react-core@8.3.0
  - @siafoundation/indexd-types@0.17.0

## 0.10.0

### Minor Changes

- b9fbb89: Added account update API.
- 6c275d1: Added contract delete API.

### Patch Changes

- Updated dependencies [b9fbb89]
- Updated dependencies [6c275d1]
- Updated dependencies [a49074d]
- Updated dependencies [51c4840]
- Updated dependencies [aa56baa]
  - @siafoundation/indexd-types@0.16.0

## 0.9.0

### Minor Changes

- f52a06a: Fixed dismissed alerts not disappearing from the list until browser refresh. Closes https://github.com/SiaFoundation/indexd/issues/726
- 7d8c765: Added reset lost sectors API.
- 91ce574: Added account slabs prune API.
- 4c3d1df: Added stats/hosts API.
- ffdd92d: Added connect key stats API.

### Patch Changes

- Updated dependencies [8dfbe56]
- Updated dependencies [7d8c765]
- Updated dependencies [91ce574]
- Updated dependencies [4c3d1df]
- Updated dependencies [ffdd92d]
  - @siafoundation/indexd-types@0.15.0

## 0.8.2

### Patch Changes

- Updated dependencies [76ee23f]
  - @siafoundation/indexd-types@0.14.0

## 0.8.1

### Patch Changes

- Updated dependencies [6e67e45]
- Updated dependencies [fd8b617]
- Updated dependencies [cc7a716]
  - @siafoundation/react-core@8.2.1
  - @siafoundation/indexd-types@0.13.0

## 0.8.0

### Minor Changes

- 9567a4e: Added quota types and updated connect key payloads to reference quotas.

### Patch Changes

- Updated dependencies [9567a4e]
  - @siafoundation/indexd-types@0.12.0

## 0.7.0

### Minor Changes

- da46c3e: Added consensus APIs.

### Patch Changes

- Updated dependencies [28b27ce]
- Updated dependencies [da46c3e]
  - @siafoundation/units@3.9.0
  - @siafoundation/indexd-types@0.11.0

## 0.6.1

### Patch Changes

- Updated dependencies [26c718f]
- Updated dependencies [8701eee]
- Updated dependencies [a213105]
- Updated dependencies [a213105]
- Updated dependencies [ec8973f]
- Updated dependencies [15f073b]
  - @siafoundation/indexd-types@0.10.0
  - @siafoundation/units@3.8.0
  - @siafoundation/react-core@8.1.1

## 0.6.0

### Minor Changes

- 543df1d: Added contract stats API.

### Patch Changes

- Updated dependencies [543df1d]
- Updated dependencies [543df1d]
  - @siafoundation/indexd-types@0.9.0

## 0.5.0

### Minor Changes

- 094ac33: Added new sector and account stats APIs.
- 8d67d8e: Added account and alert by ID APIs.

### Patch Changes

- Updated dependencies [094ac33]
- Updated dependencies [8d67d8e]
  - @siafoundation/indexd-types@0.8.0

## 0.4.0

### Minor Changes

- 19650c8: Added connect key API.

### Patch Changes

- Updated dependencies [19650c8]
  - @siafoundation/indexd-types@0.7.0

## 0.3.2

### Patch Changes

- Updated dependencies [86c8e35]
  - @siafoundation/indexd-types@0.6.0

## 0.3.1

### Patch Changes

- Updated dependencies [d2d4a81]
  - @siafoundation/indexd-types@0.5.0

## 0.3.0

### Minor Changes

- 174f989: Added stats sector API.
- feb07e3: Added connect key APIs.
- baa83d1: Add alerts APIs.

### Patch Changes

- Updated dependencies [3b0183d]
- Updated dependencies [174f989]
- Updated dependencies [476f23f]
- Updated dependencies [feb07e3]
- Updated dependencies [baa83d1]
  - @siafoundation/indexd-types@0.4.0
  - @siafoundation/react-core@8.1.0

## 0.2.0

### Minor Changes

- 4982f21: Added all app APIs.

### Patch Changes

- Updated dependencies [4982f21]
  - @siafoundation/indexd-types@0.3.0

## 0.1.2

### Patch Changes

- Updated dependencies [bd61c9e]
- Updated dependencies [7654811]
  - @siafoundation/indexd-types@0.2.0
  - @siafoundation/units@3.7.0
  - @siafoundation/react-core@8.0.0

## 0.1.1

### Patch Changes

- Updated dependencies [0217a18]
- Updated dependencies [0217a18]
  - @siafoundation/units@3.6.0

## 0.1.0

### Minor Changes

- ab9214e: Added admin APIs and types.

### Patch Changes

- e399659: Updated dependencies.
- Updated dependencies [ac3b587]
- Updated dependencies [e399659]
- Updated dependencies [ab9214e]
  - @siafoundation/react-core@7.0.0
  - @siafoundation/indexd-types@0.1.0
  - @siafoundation/units@3.5.2
