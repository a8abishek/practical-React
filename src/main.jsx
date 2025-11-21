import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import {RouterProvider} from 'react-router'
// import Productslist from './page/productslist.jsx'
// import LoginForm from './page/form.jsx'
import Approuter from './router/Approuter.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <Productslist /> */}
    {/* <LoginForm />  */}
    <RouterProvider router={Approuter} /> 
  </StrictMode>,
)
