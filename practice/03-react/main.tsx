import { createRoot } from 'react-dom/client'
import { CoursePage } from './CoursePage'
import { courses } from './courses'

// Check the real DOM boundary before handing this subtree to React.
const root = document.getElementById('root')
if (!root) throw new Error('Missing catalogue root')
createRoot(root).render(<CoursePage courses={courses} />)
