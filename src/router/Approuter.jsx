import {createBrowserRouter} from 'react-router'
import LoginForm from '../page/form';
import Productslist from '../page/productslist'

//create router

const Approuter = createBrowserRouter([
    {
        path: '/login',
        element: < LoginForm />
    },
    {
       path:'/products',
       element: <Productslist />
    }
]);

export default Approuter;