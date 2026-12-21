export const titles = {
  '01-html-css': 'HTML and CSS',
  '02-javascript-basic': 'JavaScript Basic',
  '02-javascript': 'JavaScript modules',
  '03-react': 'React',
}

/** Validate the JSON boundary before using any folder name in a build path. */
export function selectedPages(config) {
  const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value)
  if (!isObject(config)) throw new Error('Expected an object in publish.json')
  for (const [section, flags] of Object.entries(config)) {
    if (!['practice', 'apps', 'exercises'].includes(section) || !isObject(flags)) {
      throw new Error(`Invalid publish.json section: ${section}`)
    }
    for (const [name, flag] of Object.entries(flags)) {
      if (
        typeof flag !== 'boolean' ||
        (flag && (section !== 'practice' || !Object.hasOwn(titles, name)))
      ) {
        throw new Error(`Invalid publish.json entry: ${section}/${name}`)
      }
    }
  }
  return Object.keys(titles).filter((name) => config.practice?.[name] === true)
}
