import { lazy, StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router-dom"
import CheckAuth from '../Component/UserAuth.jsx'
import CheckAuth2 from '../Component/UserAuth2.jsx'
import EnhancedCounter from '../Component/Counter.jsx'
const Setting = lazy(() => import('../Component/Setting.jsx')) 
const Contact = lazy(() => import('../Component/Contact.jsx')) 

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<App />}>
      <Route path='/' element={<CheckAuth name={"Rohan"} age={23} />} />
      <Route path='CheckAuth2' element={<CheckAuth2 />} />
      <Route path='EnhancedCounter' element={<EnhancedCounter />} />
      <Route path='Setting' element={<Suspense fallback={<p>Setting Component Is Loading....</p>}><Setting /></Suspense>} />
      <Route path='Contact' element={<Suspense fallback={<p>Contact Component Is Loading</p>}><Contact /></Suspense>} />
    </Route>
  )
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
)
