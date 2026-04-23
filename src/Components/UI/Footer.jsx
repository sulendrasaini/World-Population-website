import React, { useContext } from 'react'
import style from '../../styles/footer.module.css'
// import 'bootstrap/dist/css/bootstrap.min.css'
import { Link } from 'react-router-dom';
import { ThemeContext } from '../../context/DarkMode';

const Footer = () => {

  const {theme} = useContext(ThemeContext) 

  return (
    <footer className={style.footer_section} style={{
       background : theme === "dark" ? "#0f172a" : "#e6ffef",
       color: theme === "dark" ? "#fff" : "#111"
   }}>
    
  <div className={style.footer_content}>

    <div className={style.footer_first_info}>
    <div className={style.footer_logo_info}>
    <h1>World Altes</h1>
    <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ea, similique. Earum aspernatur quibusdam minus veniam?</p>
    </div>

    <div className={style.footer_link}>
      <h3>Links</h3>
      <ul>
        <li ><Link style={{textDecoration:"none",color:"gray"}}  to="/contact">About Us</Link></li>

        <li><Link style={{textDecoration:"none",color:"gray" }}  to="/contact" >Privacy</Link></li>

        <li><Link style={{textDecoration:"none",color:"gray" }}  to="/contact">Disclaimer</Link></li>

      </ul>

      <ul>
        <li><Link style={{textDecoration:"none",color:"gray" }}  to="/contact">Contact</Link></li>

        <li><Link style={{textDecoration:"none",color:"gray" }}  to="/contact">Services</Link></li>
      </ul>
      </div>
    </div>

      <div className={style.img_ctnr}>
        <Link className={style.link_bg} to="http://www.facebook.in" target='blank' ><img  src='./black-facebook.png' alt='facebook'></img></Link>
        <Link className={style.link_bg} to="http://instagram.in" target='blank' ><img  src='./insta2.png' alt='facebook'></img></Link>
        <Link className={style.link_bg} to="http://linkedin.in" target='blank' ><img  src='./blackk linkedin.png' alt='facebook'></img></Link>
        <Link className={style.link_bg} to="http://discord.in" target='blank' ><img  src='./black discord.png' alt='facebook'></img></Link>
        <Link className={style.link_bg} to="http://discord.in" target='blank' ><img  src='./whatsapp2.png' alt='facebook'></img></Link>
      </div>
         
      <hr/>

      <div className={style.copyRight}>&copy; 2025 World Altes, All rights reserved</div>





    
    {/* yaha tum logo, links, icons etc rakh sakte ho */}
  </div>
</footer>
  )
}

export default Footer;