// import React, { useState } from 'react'
import style from "../styles/contact.module.css"

const Contact = () => {

const handleFormSubmit =(formData) =>{
     console.log(formData.entries())

  const formInputData = Object.fromEntries(formData.entries())

  console.log(formInputData)
};




  return (
    <section className={style.section_contact}>

      
    <h2 className={style.ctnr_title}>Contect Us</h2>
      

      <form className={style.form} action={handleFormSubmit}>

        <input type='text' name="name" placeholder='Enter Name'/>
        <input type='email' name="email" placeholder='Enter Email'/>
        <textarea type='text' name="message" placeholder='Message' rows={5} cols={72}/>
        <button type='submit'>SEND</button>
      </form>


    </section>
      
  )
}

export default Contact