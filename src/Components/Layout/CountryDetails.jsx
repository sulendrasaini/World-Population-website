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

                  <div style={{fontSize:"18px"}}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Debitis, assumenda illum beatae temporibus ut pariatur consequuntur omnis amet unde praesentium! Lorem ipsum dolor sit amet consectetur adipisicing elit. Aut atque voluptates tempore deleniti, doloribus quae suscipit sequi incidunt veritatis aperiam cumque earum assumenda reiciendis doloremque? Repellendus optio laudantium amet nisi praesentium incidunt quis fugiat soluta nobis accusamus, aliquam ullam sint inventore corporis corrupti eligendi pariatur in, nostrum dolorum impedit eum. Assumenda illum exercitationem dolorem soluta similique architecto consectetur! Reprehenderit itaque unde ex laudantium esse consectetur saepe asperiores similique ipsum! Quia eveniet sed qui optio molestias facere natus at earum hic, nostrum asperiores sint quae officiis eaque perferendis, reiciendis modi! Esse provident dolore ipsam enim maxime magnam. Consectetur quos maxime neque reiciendis a corporis atque accusantium! Quia nostrum asperiores modi eaque deleniti, sed, molestiae, harum soluta facere mollitia sapiente eligendi ex dolor quae unde numquam sequi facilis architecto! Et nesciunt aspernatur alias placeat beatae perspiciatis nisi tempora neque hic sed. Repudiandae tenetur reiciendis, eos at doloribus quibusdam! Culpa repellat quod assumenda dolore molestiae. Necessitatibus, voluptate? Ab dolore voluptatibus ipsum at, beatae, repellat quis hic minima possimus maxime placeat porro numquam optio, ratione cum iusto quisquam. Unde dolorem ducimus, cupiditate cum tenetur consequatur debitis quis inventore, omnis soluta mollitia. Ipsam ex doloribus perspiciatis quae quia voluptates deserunt magnam libero aliquam fuga veritatis assumenda eligendi, autem consectetur minus, consequuntur nisi tempora rerum ut. Sapiente eligendi, dicta minus modi omnis, sequi aspernatur tempora eum quae, quos repellat neque doloribus. Adipisci eius doloribus, sint iusto alias officia esse reprehenderit accusantium atque asperiores velit cum aspernatur recusandae quas laboriosam natus soluta, perspiciatis architecto dolorem saepe, magni temporibus neque maiores optio? Dignissimos, explicabo amet? Maiores nostrum distinctio repellendus et aliquid, aperiam debitis doloribus vitae mollitia eaque! Fuga labore quaerat harum nam dolorum facere consequuntur, accusantium, et recusandae repellendus repudiandae blanditiis perspiciatis consectetur fugit sequi adipisci ex quis impedit tempore vitae? Quis facilis rem expedita eius nulla officiis, dolorum tempore sit sint aspernatur provident aliquam praesentium dolore possimus vitae molestias doloribus vero excepturi nobis ex, mollitia voluptates impedit quibusdam. Aspernatur ipsa eveniet eligendi impedit autem nemo laboriosam dignissimos neque vel! Temporibus voluptate ea illo est provident id voluptas perspiciatis incidunt ut molestiae mollitia nesciunt numquam deserunt obcaecati quis minima esse libero ex sequi, et cum eos adipisci iste. Alias, voluptas nisi quos autem repudiandae illum, minima provident exercitationem reiciendis corrupti facilis earum quod! Officia molestias ipsam nostrum explicabo, blanditiis neque ad reiciendis ipsa cupiditate distinctio. Pariatur beatae labore, saepe culpa consequuntur rerum incidunt nulla ipsam cupiditate assumenda! Deserunt voluptatem provident, reiciendis, eos esse ullam nesciunt dicta sunt placeat exercitationem sequi? Itaque iusto deserunt sed corrupti officia laboriosam commodi, eaque numquam delectus aut doloremque maiores recusandae culpa, dolores nihil repudiandae reprehenderit voluptas accusantium quisquam laborum? Consequatur voluptate nemo minus vero deserunt accusantium, vitae, veniam nam, doloremque soluta ipsam molestias numquam? Odio, recusandae aut est, consectetur quae eveniet laboriosam impedit corrupti id suscipit cupiditate voluptatibus aliquam error, distinctio cumque repudiandae veritatis at ducimus fugiat laudantium. Consectetur odit quas incidunt sit ipsum ratione autem, cum corporis in quo perspiciatis, nostrum earum, inventore obcaecati molestias voluptatibus dolore eveniet vel. Velit, minima deserunt. Lorem ipsum dolor sit amet consectetur, adipisicing elit. Architecto laudantium, magni repellendus non dicta aut recusandae in est a inventore similique provident natus maxime, magnam, ab sequi itaque necessitatibus vitae vel nihil! Dolorem odio molestias quas unde corporis cumque obcaecati facere culpa, tempora beatae iure doloremque? Consequatur impedit praesentium natus facilis iusto ipsam veritatis temporibus ullam quam dolor eos tempora tenetur non harum nesciunt voluptatibus, libero totam repellat nemo maiores voluptatum veniam sunt accusamus quia! Rem minima sapiente illum architecto assumenda repellendus, facere ratione. Cumque soluta rem alias amet hic illum dolore debitis unde maiores. Voluptas hic quod itaque vero. Lorem ipsum dolor sit amet consectetur adipisicing elit. Itaque nihil architecto nemo iste reprehenderit quos, veniam, accusantium porro aperiam sint provident repudiandae dolorum? Doloremque minus eos sint nulla! Quaerat eaque laborum tempore reprehenderit voluptas quisquam atque. Voluptatem laudantium vero veritatis, nobis ipsam impedit eius rem recusandae? Vel distinctio magni aliquam non, quam iure vitae placeat possimus exercitationem natus illo tempora atque quibusdam mollitia. Harum quos reiciendis officiis id necessitatibus laudantium distinctio earum aut, repudiandae nihil ipsam, error itaque provident optio deleniti nam blanditiis porro nemo! Iste voluptas nulla ipsam itaque amet officiis atque sed possimus consequuntur temporibus officia repellendus nihil aperiam, velit recusandae a fugiat necessitatibus cum aliquid, perferendis obcaecati saepe tempora est ad? Dicta laborum, laudantium officia, mollitia doloremque molestiae nulla sapiente porro voluptatibus adipisci eaque sint! Exercitationem ipsa possimus enim. Earum molestias impedit explicabo dolorum, rem eius cupiditate fuga quisquam, velit quia aspernatur, ex cum illum odit suscipit nam. Ea, totam rerum, labore fugiat consequatur ex qui nobis dolore obcaecati placeat voluptatibus molestiae voluptatem numquam incidunt dolorum a perferendis modi minus excepturi hic! Rem, possimus inventore sunt quod commodi ipsam sequi cupiditate quaerat ut nemo neque eius sit ab. At perspiciatis esse accusantium quae quidem cumque amet doloribus recusandae repudiandae possimus alias dicta error suscipit non eos, consectetur eius reprehenderit. Mollitia doloribus, amet laudantium sunt quasi sequi quia, quo ipsam animi sapiente totam soluta vitae fuga saepe! Velit expedita quas itaque! Unde quos cumque incidunt atque nemo aspernatur sint blanditiis. Porro ratione obcaecati quasi temporibus reiciendis molestias modi, architecto blanditiis eum repellendus laudantium necessitatibus tempora iste, aliquid, libero consequatur eos in ullam? Libero quaerat atque ullam enim fugit! Ex perspiciatis cupiditate minima vitae facere nesciunt, ipsum, adipisci fugit asperiores dolores qui in. Animi odit, esse alias non nulla, saepe iste incidunt repudiandae earum reprehenderit distinctio cumque cum. Cum incidunt ad iure fugiat, velit unde eligendi maxime. Reprehenderit saepe autem cum eius cumque officia dolorum eum adipisci mollitia necessitatibus, id placeat facere aliquam distinctio. Fuga sit voluptates officia, cum distinctio assumenda nihil, eum aliquam necessitatibus suscipit dolores, sapiente alias sunt! Consequatur nam laborum dolorem repellendus repudiandae soluta ex tempora id quaerat, quod ullam omnis recusandae esse necessitatibus distinctio rem pariatur, voluptatum cum ab ipsa? Impedit voluptates facere non praesentium similique, numquam sapiente nesciunt minus minima itaque et iure repellendus dolorum suscipit excepturi provident exercitationem. Officiis sint ex earum! Porro ipsam assumenda cupiditate, perspiciatis magnam ratione, sit reiciendis aspernatur minima expedita quaerat hic rem asperiores minus fugit perferendis commodi blanditiis id doloremque quo! Recusandae minus et nihil quod debitis. Aperiam dolore laboriosam facere architecto quisquam tempore accusamus facilis, fuga quidem possimus cumque similique, enim iusto nobis distinctio earum blanditiis repellendus omnis laborum sint recusandae ea. Neque numquam temporibus saepe omnis exercitationem odio delectus voluptas dolores atque dolore nulla suscipit, excepturi nam impedit incidunt animi vero veritatis dolorum facilis quam corrupti. Neque sint quam, illo illum consectetur ex unde vitae odio quisquam itaque autem totam, eveniet libero iusto dignissimos laboriosam explicabo nulla vel nemo a at impedit recusandae quidem tempore? Ab.
                  </div>
                  
          
        </div>
            
        )
      };
            
      export default CountryDetails;