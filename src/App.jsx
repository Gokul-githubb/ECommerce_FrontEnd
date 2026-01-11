import React, { useContext } from 'react'
import Menubar from './components/Menubar/Menubar';
import {BrowserRouter,Routes,Route, useLocation} from 'react-router-dom';
import DashBoard from './components/Pages/DashBoard/DashBoard';
import Explore from './components/Pages/Explore/Explore';
import ManageCategory from './components/Pages/Manage Categories/ManageCategory';
import ManageUser from './components/Pages/Manage Users/ManageUser';
import ManageItem from './components/Pages/Manage Items/ManageItem';
import {Toaster} from 'react-hot-toast';
import Login from './components/Pages/Login/Login';
import OrderHistory from './components/OrderHistory/OrderHistory';
import { AppContext } from './context/AppContext';
import { Navigate } from 'react-router-dom';
import NotFound from './components/Pages/NotFound/NotFound';

function App() {
  const location=useLocation();
  const {auth}=useContext(AppContext);

  const LoginRoute=({element})=>{
      if(auth.token){
        return <Navigate to='/dashboard' replace/>
      }
      return element;
  }

  const ProtectedRoute=({element,allowedRoutes})=>{
    if(!auth.token){
      return <Navigate to='/login' replace/>
    }
    if(allowedRoutes && !allowedRoutes.includes(auth.role)){
      return <Navigate to='/dashboard' replace/>
    }
    return element;
  }

  return (
    <div>
      {location.pathname!=='/login' && <Menubar/>}
      <Toaster position='top-right' reverseOrder={false}/>
      <Routes>
        <Route path='/dashboard' element={<DashBoard/>}/>
        <Route path='/explore' element={<Explore/>}/>
        {/*Admin Routes*/}
        <Route path='/category' element={<ProtectedRoute element={<ManageCategory/>} allowedRoutes={['ROLE_ADMIN']}/>}/>
        <Route path='/user' element={<ProtectedRoute element={<ManageUser/>} allowedRoutes={['ROLE_ADMIN']}/>}/>
        <Route path='/item' element={<ProtectedRoute element={<ManageItem/>} allowedRoutes={['ROLE_ADMIN']}/>}/>

         <Route path='/' element={<DashBoard/>}/>
         <Route path='/login' element={<LoginRoute element={<Login/>}/>}/>
         <Route path='/orders' element={<OrderHistory/>}/>
         <Route path='*' element={<NotFound/>}/>
      </Routes>
    
    </div>
  )
}

export default App;