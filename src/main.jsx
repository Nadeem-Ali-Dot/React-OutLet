import React from 'react'
import App from './App.jsx'
import ReactDom from "react-dom/client"
import Home from './components/Home.jsx'
import { createBrowserRouter , RouterProvider , Route  , createRoutesFromChildren} from 'react-router-dom'
import About from './components/About.jsx'
import Services from './components/Pages/Services.jsx'

const router = createBrowserRouter  (
   createRoutesFromChildren(
    <Route path='/' element={<App/>}>
      <Route path='/' element={<Home/>}/>
      <Route path='/About' element={<About/>}/>
      <Route path='/Services' element={<Services/>}/>
    </Route>
   )
)

ReactDom.createRoot(document.getElementById('root')).render(
  <RouterProvider router={router}/>
)
