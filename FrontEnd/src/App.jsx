 import { BrowserRouter,Route,Routes } from 'react-router-dom'
 

  import { ToastContainer } from 'react-toastify';
import {Register} from './pages/Register'
import Home from './pages/Home'
import {Login} from './pages/Login'
import { UserProvider } from './context/user.jsx'


const App = () => {
  return (
    <UserProvider>
    <BrowserRouter>
      <Routes >
          <Route path='/' element={<Home/>}/>
          <Route path='/login' element={<Login/>}/>
          <Route path='/register' element={<Register/>}/>
        </Routes>
         <ToastContainer 
         theme="dark"
         />
    </BrowserRouter>
    </UserProvider>
  )
}

export default App