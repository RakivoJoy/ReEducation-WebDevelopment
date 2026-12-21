// Shared examples describe outcomes independently of either renderer.
export const cases = [
  ['', ['HTML', 'CSS', 'React']],
  ['   ', ['HTML', 'CSS', 'React']],
  [' Re ', ['React']],
  ['CSS', ['CSS']],
  ['c', ['CSS', 'React']],
  ['xyz', []],
  ['layout', []],
  ['AI', []],
  ['re act', []],
]
