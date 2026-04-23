import React, { useEffect, useState, useTransition } from 'react'
import { NavLink, useParams } from 'react-router-dom';   
import Loader from '../UI/Loader';
import { getCountryIndData } from '../../api/postApi';
import style from '../../styles/countryDetail.module.css'


const CountryDetails = () => {

   
    const param = useParams();

    // console.log(param)
   
     const [isPanding, startTransition] = useTransition();
    
     const [country, setCountry] = useState(null)
      
     //Get Country Data
     useEffect(() =>{
       startTransition(async () =>{
        const res = await getCountryIndData(param.id)
        // console.log(res)
        
        setCountry(res.data[0]);
        console.log(res.data[0])

         
        });
      
      },[param.id]);
      
      if(isPanding || !country) return <center><Loader/></center> 

        const currencyValues = country?.currencies && Object.values(country.currencies);
        const currencyName = currencyValues && currencyValues[0]?.name;
        const currencySymbol = currencyValues && currencyValues[0]?.symbol;

   return(
       <div>
               
                 <div>
                   <div className={style.main_ctnr} >

                    <img src={country.flags.png} alt='image'></img>

                   <ul>
                      <li><h1>{country.name.official}</h1></li>
                      <li><h3>Native Names:<span>{country.name.common}</span></h3></li>
                      <li><h3>Population:<span>{country.population}</span></h3></li>
                      <li><h3>Region:<span>{country.region}</span></h3></li>
                      <li><h3>Capital:<span>{country.capital}</span></h3></li>
                      <li><h3>Currencies:<span>{currencyName} - {currencySymbol}</span></h3></li>
                      <li><h3 className={style.last_span}>Language:<span >{Object.values( country.languages).join(",")}</span></h3></li>
                      <NavLink to="/country"><button>Go Back</button></NavLink> 
                   </ul>
                  </div>
          
                  </div>

                  <div style={{fontSize:"18px"}}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Debitis, assumenda illum beatae temporibus ut pariatur consequuntur omnis amet unde praesentium! Lorem ipsum dolor sit amet consectetur adipisicing elit. Aut atque voluptates tempore deleniti, doloribus quae suscipit sequi incidunt veritatis aperiam cumque earum assumenda reiciendis doloremque? Repellendus optio laudantium amet nisi praesentium incidunt quis fugiat soluta nobis accusamus, aliquam ullam sint inventore corporis corrupti eligendi pariatur in, nostrum dolorum impedit eum. Assumenda illum exercitationem dolorem soluta similique architecto consectetur! Reprehenderit itaque unde ex laudantium esse consectetur saepe asperiores similique ipsum! Quia eveniet sed qui optio molestias facere natus at earum hic, nostrum asperiores sint quae officiis eaque perferendis, reiciendis modi! Esse provident dolore ipsam enim maxime magnam. Consectetur quos maxime neque reiciendis a corporis atque accusantium! Quia nostrum asperiores modi eaque deleniti, sed, molestiae, harum soluta facere mollitia sapiente eligendi ex dolor quae unde numquam sequi facilis architecto! Et nesciunt aspernatur alias placeat beatae perspiciatis nisi tempora neque hic sed. Repudiandae tenetur reiciendis, eos at doloribus quibusdam! Culpa repellat quod assumenda dolore molestiae. Necessitatibus, voluptate? Ab dolore voluptatibus ipsum at, beatae, repellat quis hic minima possimus maxime placeat porro numquam optio, ratione cum iusto quisquam. Unde dolorem ducimus, cupiditate cum tenetur consequatur debitis quis inventore, omnis soluta mollitia. Ipsam ex doloribus perspiciatis quae quia voluptates deserunt magnam libero aliquam fuga veritatis assumenda eligendi, autem consectetur minus, consequuntur nisi tempora rerum ut. Sapiente eligendi, dicta minus modi omnis, sequi aspernatur tempora eum quae, quos repellat neque doloribus. Adipisci eius doloribus, sint iusto alias officia esse reprehenderit accusantium atque asperiores velit cum aspernatur recusandae quas laboriosam natus soluta, perspiciatis architecto dolorem saepe, magni temporibus neque maiores optio? Dignissimos, explicabo amet? Maiores nostrum distinctio repellendus et aliquid, aperiam debitis doloribus vitae mollitia eaque! Fuga labore quaerat harum nam dolorum facere consequuntur, accusantium, et recusandae repellendus repudiandae blanditiis perspiciatis consectetur fugit sequi adipisci ex quis impedit tempore vitae? Quis facilis rem expedita eius nulla officiis, dolorum tempore sit sint aspernatur provident aliquam praesentium dolore possimus vitae molestias doloribus vero excepturi nobis ex, mollitia voluptates impedit quibusdam. Aspernatur ipsa eveniet eligendi impedit autem nemo laboriosam dignissimos neque vel! Temporibus voluptate ea illo est provident id voluptas perspiciatis incidunt ut molestiae mollitia nesciunt numquam deserunt obcaecati quis minima esse libero ex sequi, et cum eos adipisci iste. Alias, voluptas nisi quos autem repudiandae illum, minima provident exercitationem reiciendis corrupti facilis earum quod! Officia molestias ipsam nostrum explicabo, blanditiis neque ad reiciendis ipsa cupiditate distinctio. Pariatur beatae labore, saepe culpa consequuntur rerum incidunt nulla ipsam cupiditate assumenda! Deserunt voluptatem provident, reiciendis, eos esse ullam nesciunt dicta sunt placeat exercitationem sequi? Itaque iusto deserunt sed corrupti officia laboriosam commodi, eaque numquam delectus aut doloremque maiores recusandae culpa, dolores nihil repudiandae reprehenderit voluptas accusantium quisquam laborum? Consequatur voluptate nemo minus vero deserunt accusantium, vitae, veniam nam, doloremque soluta ipsam molestias numquam? Odio, recusandae aut est, consectetur quae eveniet laboriosam impedit corrupti id suscipit cupiditate voluptatibus aliquam error, distinctio cumque repudiandae veritatis at ducimus fugiat laudantium. Consectetur odit quas incidunt sit ipsum ratione autem, cum corporis in quo perspiciatis, nostrum earum, inventore obcaecati molestias voluptatibus dolore eveniet vel. Velit, minima deserunt.
                  </div>
                  
          
        </div>
            
        )
      };
            
      export default CountryDetails;