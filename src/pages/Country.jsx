import React, { useEffect, useState, useTransition } from 'react'
import { getCountryData } from '../api/postApi';
import Loader from '../Components/UI/Loader';
import style from "../styles/country.module.css"
import { FaArrowRight } from 'react-icons/fa';
import { NavLink } from 'react-router-dom';


const Country = () => {

 const [isPanding, startTransition] = useTransition();

 const [countries, setCountries] = useState([])

 const [searchText, setSearchText] = useState("")
  
 //Get Country Data
 useEffect(() =>{
   startTransition(async () =>{
    const res = await getCountryData()
    // console.log(res)
    
     setCountries(res.data);
     
    });
  
  },[]);
  
  if(isPanding) return <center><Loader/></center> 

  
//Get Country Data
  // useEffect(async() =>{
  //   const res = await fetch("https://restcountries.com/v3.1/all?fields=name,population,region,capital,flags");

  //   const data = res.json();
  //   SetData(data);
  // });

  const filteredCountries = countries.filter((country) =>{
    return country.name.common.toLowerCase().includes(searchText.toLowerCase());
  });
 
    // console.log(filteredCountries)
  return (
     <section className={style.main_container}>

      <div className={style.search_tab}>
        <input onChange={(e)=>setSearchText(e.target.value)} type='search' placeholder='Search'></input>
        
        <button>Asc</button>
        <button>Desc</button>
        <select>
          <option>all</option>
          <option>all</option>
          <option>all</option>
          <option>all</option>
        </select> 
      </div>


      <div className={style.outer_div}>
    {filteredCountries.map((c, index) =>{
      
      //  console.log(c)
      return(

    <div className={style.ctnr} key={index}>
      <div className={style.sub_ctnr}>
        <ul>
        <center><img className={style.img} src={c.flags.svg} alt='flag_Image'></img></center> 
        <h2 className={style.city_name}>{c.name.common.length > 10 ? c.name.common.slice(0,15) + "..." : c.name.common}</h2>
        <li>Population:<span>{c.population}</span></li>
        <li>Region:<span>{c.region}</span></li>
        <li>Capital:<span>{c.capital}</span></li>
        </ul>
         <NavLink to={`/country/${c.name.official}`} /*onClick={()=>console.log(c.cca3)} */ style={{textDecoration:"none"}}><button>Read More <FaArrowRight/></button></NavLink> 
      </div>
    </div>

    

      )},
    )}
      
      
    </div>
       

    

      
     </section>
    
  )
}

export default Country;