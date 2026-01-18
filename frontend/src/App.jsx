import {
  createBrowserRouter,
  Route,
  RouterProvider,
} from 'react-router-dom'

import './App.css'
import HomePage from './pages/HomePage'
import DictionaryPage from './pages/DictionaryPage'
import ContributePage from './pages/ContributePage'
import Layout from './Layout'
import PageNotFound from './pages/PageNotFound'
import AboutPage from './pages/AboutPage'
import LoginPage from './pages/LoginPage'
import ModifyDictionary from './pages/ModifyDictionary'

const routes = [{
  path: "/",
  element: <Layout/>,
  errorElement: <PageNotFound/>,
  children: [
  {
    path: "/",
    element: <HomePage/>
  },
  {
    path: "/dictionary",
    element: <DictionaryPage/>
  },
  {
    path: "/about",
    element: <AboutPage/>
  },
  {
    path: "/contribute",
    element: <ContributePage/>
  },
  {
    path: "/login",
    element: <LoginPage/>
  },
  {
    path: "/modify",
    element: <ModifyDictionary/>
  }
  ]
}]

const router = createBrowserRouter(routes);

function App() {
  return (
    <RouterProvider router={router}/>
  )
}

export default App;
