import React from "react";
// import 'bootstrap/dist/css/bootstrap.min.css'
import { NavLink, useRouteError } from "react-router-dom";

const ErrorPage = () => {
  const error = useRouteError();
  console.log(error)
  return (
    <div>
      <div class="px-4 py-5 my-5 text-center">
        {" "}
        <img
          class="d-block mx-auto mb-4"
          src="/error_3D.png"
          alt=""
          width="72"
          height="57"
        />{" "}
        <h1 class="display-5 fw-bold text-body-emphasis">{error.status}</h1>

          <div class="display-5 fw-bold text-body-emphasis"> <NavLink  to="/"> <button>Go Back</button></NavLink></div> 
       
        <h1 class="display-5 fw-bold text-body-emphasis">{error && <p>{error.data}</p>}</h1>{" "}
        <div class="col-lg-6 mx-auto">
          {" "}
          <p class="lead mb-4">
            Quickly design and customize responsive mobile-first sites with
            Bootstrap, the world’s most popular front-end open source toolkit,
            featuring Sass variables and mixins, responsive grid system,
            extensive prebuilt components, and powerful JavaScript plugins.
          </p>{" "}
          <div class="d-grid gap-2 d-sm-flex justify-content-sm-center">
            
          </div>{" "}
        </div>{" "}
      </div>
    </div>
  );
};

export default ErrorPage;
