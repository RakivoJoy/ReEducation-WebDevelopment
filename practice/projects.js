export const dashboardPages = ['index.html', 'plain.html', 'bootstrap.html', 'tailwind.html']

export const projects = {
  html: '01-html-css',
  basic: '02-javascript-basic',
  javascript: '02-javascript',
  react: '03-react',
  garage: '04-Idle-Garage-Simulator',
  nebula: '06-nebula-look-test',
  frameworks: '07-css-framework-comparison',
}

export const testProjects = {
  ...Object.fromEntries(
    Object.entries(projects).map(([name, folder]) => [name, `practice/${folder}`]),
  ),
  smartparking: 'exercises/04-smartparking-dashboard',
}
