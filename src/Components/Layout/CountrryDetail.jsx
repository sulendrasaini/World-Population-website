// import React, { useEffect, useState, useTransition } from 'react'
// import { NavLink, useParams } from 'react-router-dom';   
// import Loader from '../UI/Loader';
// import { getCountryIndData } from '../../api/postApi';
// import style from '../../styles/countryDetail.module.css'


// const CountryDetails = () => {

   
//     const param = useParams();

//     // console.log(param)
   
//      const [isPanding, startTransition] = useTransition();
    
//      const [country, setCountry] = useState([])
      
//      //Get Country Data
//      useEffect(() =>{
//        startTransition(async () =>{
//         const res = await getCountryIndData(param.id)
//         // console.log(res)
        
//         // console.log(res.data)
//          setCountry(res.data);

         
//         });
      
//       },[]);
      
//       if(isPanding) return <center><Loader/></center> 

//    return(
//        <div>

//             {country.map((c, index) =>{
                
//                 // console.log(c)
//              return(
                 
//                  <div>
//                    <div className={style.main_ctnr} key={index}>

//                     <img src={c.flags.png} alt='image'></img>

//                    <ul>
//                       <li><h1>{c.name.official}</h1></li>
//                       <li><h3>Native Names:<span>{c.name.common}</span></h3></li>
//                       <li><h3>Population:<span>{c.population}</span></h3></li>
//                       <li><h3>Region:<span>{c.region}</span></h3></li>
//                       <li><h3>Capital:<span>{c.capital}</span></h3></li>
//                       <li><h3>Currencies:<span>{c.cyrrency}</span></h3></li>
//                       <li><h3 className={style.last_span}>Language:<span >{c.language}</span></h3></li>
//                       <NavLink to="/country"><button>Go Back</button></NavLink> 
//                    </ul>
//                   </div>

//                   <div className={style.info}>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Excepturi, unde. Exercitationem voluptas neque perspiciatis est, assumenda dignissimos odit. Quam quo officiis dolorum vitae soluta molestias sed odio, pariatur aut ullam voluptatibus vero in, fugiat a aspernatur ducimus consectetur numquam ut laboriosam rem! Error repellendus sapiente tempore labore asperiores iure laboriosam? Lorem ipsum dolor sit amet consectetur adipisicing elit. Blanditiis ratione suscipit, eum iure autem accusantium quam tempore saepe provident modi id aperiam inventore asperiores incidunt doloremque esse exercitationem culpa? Quis magni tempora, maxime repellendus, animi iste aperiam assumenda minus, vero necessitatibus distinctio. At magnam vitae molestiae incidunt consequatur, porro temporibus quas hic minima maxime ratione quis velit aliquam corrupti aut voluptatibus odio aperiam et dignissimos nisi excepturi harum? Architecto necessitatibus eveniet minus fuga officiis dolorum culpa quia nisi minima libero a praesentium illum odit magnam, similique nostrum quasi quae. Fugit, error aspernatur deserunt veritatis quibusdam accusantium nulla numquam earum laudantium?</div>
          
//                   </div>
//                       )
//                      })}
          
//         </div>
            
//         )
//       };
            
//       export default CountryDetails;
        
