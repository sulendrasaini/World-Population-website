import React, { useContext } from 'react'
import style from '../../styles/header.module.css'
import { NavLink } from 'react-router-dom'
import { IoEarthSharp, IoHome } from 'react-icons/io5'
import { FcAbout } from 'react-icons/fc'
import { IoMdContact } from 'react-icons/io'
import { DarkLight, ThemeContext } from '../../context/DarkMode'

const Header = () => {

 const {theme} = useContext(ThemeContext);

  return (
    
    <div className={theme == "dark" ? `${style.light}` : `${style.dark}`}>
  
    <header className={style.main_container} >

        <div className={style.sub_container}>
          
         <div className={style.heading} >
          <NavLink  className={style.navLink} > <h1>World Factbook</h1> </NavLink>
        </div>
        
        <nav >
          <ul className={style.nav_services}>
            <li ><NavLink className={style.navLink} to="/"><IoHome/><p>Home</p> </NavLink></li>
            <li><NavLink className={style.navLink} to="/about"><FcAbout /><p>About</p></NavLink></li>
            <li><NavLink className={style.navLink} to="/country"><IoEarthSharp className={style.country} /><p>Country</p> </NavLink></li>
            <li><NavLink className={style.navLink} to="/contact"><IoMdContact /> <p>Contact</p></NavLink></li>
            <DarkLight/>
          </ul>
        </nav>

          

        </div>
      
      </header>
   
        </div>
  )
}

export default Header