import React from 'react'
import style from '../styles/about.module.css'
import countryFacts from '../api/countryData.json'

const About = () => {
  return (
    <div className={style.main_ctnr}>

      <h2 >Here are the Interesting Facts</h2>
       <h2>We're Proud of</h2>


      <div className={style.sub_ctnr}>
      {countryFacts.map((c) =>{

      
      return(

      <div key={c.id} className={style.ctnr}>
        <h4>{c.countryName}</h4>

        <div className={style.F_span}>Capital:<span className={style.S_span}>{c.capital}</span></div>
        
        <div className={style.F_span}>Population:<span className={style.S_span}>{c.population}</span> </div>

        <div className={style.F_span}>Interesting:<span className={style.S_span}>{c.interestingFact}</span> </div>
      </div>
      )}
      
    )}
    </div>
      
    </div>

     

  )
}

export default About;