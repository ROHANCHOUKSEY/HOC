import React from 'react'
import "../src/index.css";
import { NavLink } from 'react-router-dom';

const Navbar = () => {
    return (
        <>
            <div className='Navbar'>
                <ul className='Navbar-Link'>
                    <NavLink to="/"><li>CheckAuth</li></NavLink>
                    <NavLink to="/CheckAuth2"><li>CheckAuth2</li></NavLink>
                    <NavLink to="/EnhancedCounter"><li>EnhancedCounter</li></NavLink>
                    <NavLink to="/Setting"><li>Setting</li></NavLink>
                    <NavLink to="/Contact"><li>Contact</li></NavLink>
                </ul>
            </div>
        </>
    )
}

export default Navbar