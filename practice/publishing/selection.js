export const titles = {
  '01-html-css': 'HTML and CSS',
  '02-javascript-basic': 'JavaScript Basic',
  '02-javascript': 'JavaScript modules',
  '03-react': 'React',
}

export const exercises = {
  '01-garage-flexbox': {
    title: 'Flexbox Garage',
    html: 'övning1.html',
    stylesheet: 'garage-flex.css',
  },
  '02-garage-grid': {
    title: 'CSS Grid Garage',
    html: 'övning2.html',
    stylesheet: 'garage-grid.css',
  },
}

const registry = { practice: titles, exercises, apps: {} }

/** Validate the JSON boundary before using any folder name in a build path. */
function select(config, category) {
  const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value)
  if (!isObject(config)) throw new Error('Expected an object in publish.json')
  for (const [section, flags] of Object.entries(config)) {
    if (!Object.hasOwn(registry, section) || !isObject(flags)) {
      throw new Error(`Invalid publish.json section: ${section}`)
    }
    for (const [name, flag] of Object.entries(flags)) {
      if (typeof flag !== 'boolean' || (flag && !Object.hasOwn(registry[section], name))) {
        throw new Error(`Invalid publish.json entry: ${section}/${name}`)
      }
    }
  }
  return Object.keys(registry[category]).filter((name) => config[category]?.[name] === true)
}

/** Return enabled practice folders in catalogue order. */
export function selectedPages(config) {
  return select(config, 'practice')
}

/** Return enabled exercise folders in registration order. */
export function selectedExercises(config) {
  return select(config, 'exercises')
}
