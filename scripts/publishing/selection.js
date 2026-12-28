export const practiceEntries = {
  '07-css-framework-comparison': {
    title: 'Workshop dashboard in plain CSS, Bootstrap and Tailwind',
    description:
      'Compare the same workshop layout across three stylesheets. Resize the window to see how each dashboard adapts.',
  },
  '06-nebula-look-test': {
    title: 'Nebula Drifter plasma flight',
    description:
      'Steer a strand of plasma through four regions and watch its trail change as you fly.',
  },
  '01-html-css': {
    title: 'Static course catalogue in HTML and CSS',
    description:
      'Explore three course cards and see how the layout adapts to a narrow screen without JavaScript.',
  },
  '02-javascript-basic': {
    title: 'Course search with basic JavaScript',
    description:
      'Type a course name to hide unmatched cards, then clear the field to show them all again.',
  },
  '02-javascript': {
    title: 'Course search with JavaScript modules',
    description:
      'Filter the same courses and compare how separate modules handle input and render the results.',
  },
  '03-react': {
    title: 'Course search with React',
    description:
      'Type in a controlled input and see how React updates the list from component state.',
  },
  '04-Idle-Garage-Simulator': {
    title: 'Idle Garage Simulator',
    description: 'Earn coins from passing traffic, upgrade parking bays and expand your workshop.',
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

const registry = { practice: practiceEntries, exercises: {}, apps: {} }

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
      if (section === 'exercises') {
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
  return Object.keys(config.exercises ?? {}).filter((name) => config.exercises[name]?.enabled)
}
