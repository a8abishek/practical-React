import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
// import Productslist from './page/productslist.jsx'
import LoginForm from './page/form.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <Productslist /> */}
    <LoginForm /> 
  </StrictMode>,
)
