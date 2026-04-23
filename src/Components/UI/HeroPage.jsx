import React from 'react'
import style from '../../styles/home.module.css'
import { FaArrowRight } from 'react-icons/fa'
import { NavLink } from 'react-router-dom'

const HeroPage = () => {
  return (
    <div>
        <main className={style.container}>
     <div className={`${style.text_ctnr} ${style.hero_content}`}>
       <h1>Explore the World One Country at a Time.</h1>
       <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Exercitationem tempore dolorum et itaque ut, autem id magni aliquam laborum suscipit.</p>
       <NavLink to="/country" style={{textDecoration:"none"}}><button >Start Showing <FaArrowRight /></button></NavLink> 
     </div>

     <img className={`${style.img} ${style.banner_img}`} src="./earth_1.png" alt='image' ></img>
    </main>

    </div>
  )
}

export default HeroPage;