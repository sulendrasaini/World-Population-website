import { createContext, useContext, useEffect, useState } from "react";
import '../App.css'
// import { FaMoon } from "react-icons/fa";

import { LuSunMoon } from "react-icons/lu";
import { BsMoonStarsFill } from "react-icons/bs";
import style from '../styles/toggle.module.css'




export const ThemeContext = createContext()

const ThemeProvider = ({children}) =>{
    
    const [theme, setTheme] = useState("dark");

    const handlerSwitch = () =>{
        setTheme(( preveTheme ) =>preveTheme === "dark" ? "light" : "dark")
    }

     // yaha theme change hote hi body pe class set hogi
    useEffect(()=>{
        document.body.className = theme;
    },[theme])

    return(

        <ThemeContext.Provider value={{theme, setTheme, handlerSwitch}} >
           
           {children}
        
        </ThemeContext.Provider>
    )
}

export default ThemeProvider;



export const DarkLight = () =>{

   const {theme, handlerSwitch} = useContext(ThemeContext);


   return (

   <div className={style.toggle_switch} onClick={handlerSwitch}>
         <div className={`${style.circle} ${theme === 'dark' ? `${style.move_right}` : ''}`}>
           {theme === "dark" ? <LuSunMoon style={{color:"black", cursor:"pointer"}}/>: <BsMoonStarsFill style={{cursor:"pointer"}} />
}
         </div>
      </div>


   )

};




