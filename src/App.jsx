
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import AppLayout from './Components/Layout/AppLayout'
import Home from './pages/Home'
import About from './pages/About'
import Country from './pages/Country'
import Contact from './pages/Contact'
import ErrorPage from './pages/ErrorPage'
import CountryDetails from './Components/Layout/CountryDetails'
import ThemeProvider, { DarkLight } from './context/DarkMode'



const router = createBrowserRouter([
   
   {path:"/", errorElement:<ErrorPage/>, element:<AppLayout/>, children:[

   {path:"/",element:<Home />},
   {path:"/about", element:<About/>},
   {path:"/country", element:<Country/>},
   {path:"country/:id", element:<CountryDetails/>},
   {path:"/contact", element:<Contact/>},
  
   
   ]},

])

function App() {


  return (
    <ThemeProvider>
    <RouterProvider router={router}>

    </RouterProvider>
    </ThemeProvider>
  )
}

export default App
