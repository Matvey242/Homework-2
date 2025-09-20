import { createBrowserRouter } from 'react-router'
import Main from '../pages/Main.jsx'

export const router = createBrowserRouter([
    { path: '/', element: <Main /> }
])