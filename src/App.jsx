import React from 'react'
// import UserAuth from '../Component/UserAuth';
// import WithAuth from '../Utils/withAuth';
import CheckAuth from "../Component/UserAuth"
import CheckAuth2 from '../Component/UserAuth2'
import EnhancedCounter from '../Component/Counter'
import Navbar from '../Component/Navbar'
import { Outlet } from 'react-router-dom'

const App = () => {
  return (
    <>
      <Navbar/>
      <Outlet/>
    </>
  ) 
}

export default App