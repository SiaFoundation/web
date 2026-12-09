import { describe, expect, test } from 'bun:test'
import { changelogSection, parseRemoteTags } from './reconcile'

const changelog = `# @siafoundation/react-icons

## 0.6.0

### Minor Changes

- 06399c8: Added BanIcon.

## 0.5.0

### Minor Changes

- 1a2b3c4: Added CopyIcon.
`

describe('changelogSection', () => {
  test('returns the lines between the version heading and the next one', () => {
    expect(changelogSection(changelog, '0.6.0')).toBe(
      '### Minor Changes\n\n- 06399c8: Added BanIcon.',
    )
  })

  test('returns the last section through the end of the file', () => {
    expect(changelogSection(changelog, '0.5.0')).toBe(
      '### Minor Changes\n\n- 1a2b3c4: Added CopyIcon.',
    )
  })

  test('returns nothing for a version with no heading', () => {
    expect(changelogSection(changelog, '0.4.0')).toBe('')
  })

  test('does not match a version that only starts the same', () => {
    expect(changelogSection('## 0.6.10\n\n- later\n', '0.6.1')).toBe('')
  })
})

describe('parseRemoteTags', () => {
  test('folds annotated tags and their peeled entries into one name', () => {
    const output = [
      'aaa\trefs/tags/hostd@0.69.0',
      'bbb\trefs/tags/@siafoundation/indexd-types@0.16.0',
      'ccc\trefs/tags/@siafoundation/indexd-types@0.16.0^{}',
      '',
    ].join('\n')
    expect([...parseRemoteTags(output)]).toEqual([
      'hostd@0.69.0',
      '@siafoundation/indexd-types@0.16.0',
    ])
  })
})
