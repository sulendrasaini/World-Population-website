import axios from "axios"

const  api = axios.create({

  baseURL:"https://restcountries.com/v3.1",

});

// HTTP GET METHOD

export const getCountryData = () =>{
    return api.get("/all?fields=name,population,name,region,capital,flags,languages,currencies,maps")
  }
  
  
  // HTTP GET METHOD for the individual country.
  
  export const getCountryIndData = (name)=>{
    
    return api.get(`/name/${name}?fields=name,population,name,region,capital,flags,languages,currencies,maps`)
};