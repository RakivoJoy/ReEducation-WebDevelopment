export const titles = {
  '07-css-framework-comparison': 'Workshop dashboard: Plain CSS, Bootstrap and Tailwind',
  '06-nebula-look-test': 'Nebula Drifter',
  '01-html-css': 'HTML and CSS',
  '02-javascript-basic': 'JavaScript Basic',
  '02-javascript': 'JavaScript modules',
  '03-react': 'React',
  '04-Idle-Garage-Simulator': 'Idle Garage Simulator',
}

export const exercises = {
  '01-garage-flexbox': {
    title: 'Flexbox Garage',
    description: 'Watch eight vehicles wrap into evenly spaced rows as the garage narrows.',
    html: 'övning1.html',
    assets: ['garage-flex.css'],
  },
  '02-garage-grid': {
    title: 'CSS Grid Garage',
    description: 'See how a VIP space spans two rows beside a clear central roadway.',
    html: 'övning2.html',
    assets: ['garage-grid.css'],
  },
  '03-web-quality': {
    title: 'Web Quality Garage',
    description: 'Use the keyboard to reveal the number and status of each parking space.',
    html: 'övning3.html',
    assets: ['övning3.css'],
  },
  '04-smartparking-dashboard': {
    title: 'SmartParking dashboard',
    description: 'Compare Tailwind and plain CSS while repairing a faulty charging station.',
    html: 'index.html',
    assets: [
      'plain.html',
      'parking.svg',
      'plain.css',
      'mode.css',
      'mode.mjs',
      'repair.mjs',
      'generated/tailwind.css',
      'generated/tailwind.LICENSE',
    ],
  },
}

const component =
  /^(?!con(?:\.|$)|prn(?:\.|$)|aux(?:\.|$)|nul(?:\.|$)|(?:com|lpt)\d(?:\.|$))[\p{L}\d_-][\p{L}\d_.-]*(?<!\.)$/iu

function validateExercise(name, entry, folders) {
  const invalid = () => {
    throw new Error('Invalid publish.json exercise: ' + name)
  }
  if (!/^\d+-[a-z0-9_-]+$/i.test(name) || folders.has(name.toLowerCase())) invalid()
  folders.add(name.toLowerCase())
  if (
    typeof entry?.enabled !== 'boolean' ||
    ![entry.title, entry.description].every((value) => typeof value === 'string' && value.trim()) ||
    typeof entry.html !== 'string' ||
    !entry.html.endsWith('.html') ||
    entry.html.includes('/') ||
    !Array.isArray(entry.assets)
  )
    invalid()
  const paths = new Set(entry.html === 'index.html' ? [] : ['index.html'])
  for (const file of [entry.html, ...entry.assets]) {
    if (typeof file !== 'string' || !file.split('/').every((part) => component.test(part)))
      invalid()
    const key = file.toLowerCase()
    if (
      [...paths].some(
        (other) => key === other || key.startsWith(other + '/') || other.startsWith(key + '/'),
      )
    )
      invalid()
    paths.add(key)
  }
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
    const folders = new Set()
    for (const [name, flag] of Object.entries(flags)) {
      if (section === 'exercises' && typeof flag !== 'boolean') {
        validateExercise(name, flag, folders)
        continue
      }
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
  select(config, 'exercises')
  return Object.keys(config.exercises ?? {}).filter(
    (name) => config.exercises[name] === true || config.exercises[name]?.enabled,
  )
}
