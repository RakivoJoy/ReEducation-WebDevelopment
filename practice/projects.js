export const dashboardPages = ['index.html', 'plain.html', 'bootstrap.html', 'tailwind.html']
export const benchmarkPages = ['index.html', 'local.html']

export const practiceEntries = {
  '08-monorepo-effiency': {
    alias: 'monorepo-efficiency',
    title: 'Monorepo efficiency benchmark',
    description: 'Compare Codex workflow measurements before and after the repository changes.',
  },
  '07-css-framework-comparison': {
    alias: 'frameworks',
    title: 'Workshop dashboard in plain CSS, Bootstrap and Tailwind',
    description:
      'Compare the same workshop layout across three stylesheets. Resize the window to see how each dashboard adapts.',
  },
  '06-nebula-look-test': {
    alias: 'nebula',
    title: 'Nebula Drifter plasma flight',
    description:
      'Steer a strand of plasma through four regions and watch its trail change as you fly.',
  },
  '01-html-css': {
    alias: 'html',
    title: 'Static course catalogue in HTML and CSS',
    description:
      'Explore three course cards and see how the layout adapts to a narrow screen without JavaScript.',
  },
  '02-javascript-basic': {
    alias: 'basic',
    title: 'Course search with basic JavaScript',
    description:
      'Type a course name to hide unmatched cards, then clear the field to show them all again.',
  },
  '02-javascript': {
    alias: 'javascript',
    title: 'Course search with JavaScript modules',
    description:
      'Filter the same courses and compare how separate modules handle input and render the results.',
  },
  '03-react': {
    alias: 'react',
    title: 'Course search with React',
    description:
      'Type in a controlled input and see how React updates the list from component state.',
  },
  '04-Idle-Garage-Simulator': {
    alias: 'garage',
    title: 'Idle Garage Simulator',
    description: 'Earn coins from passing traffic, upgrade parking bays and expand your workshop.',
  },
}

export const projects = Object.fromEntries(
  Object.entries(practiceEntries).map(([folder, { alias }]) => [alias, folder]),
)

export const testProjects = {
  ...Object.fromEntries(
    Object.entries(projects).map(([name, folder]) => [name, `practice/${folder}`]),
  ),
  smartparking: 'exercises/04-smartparking-dashboard',
}
