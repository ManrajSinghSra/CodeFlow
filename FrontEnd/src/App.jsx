import { BrowserRouter,Route,Routes } from 'react-router-dom'
import { ToastContainer } from 'react-toastify';
import {Register} from './pages/Register'
import Home from './pages/Home'
import {Login} from './pages/Login' 
import {Provider} from "react-redux"
import { store } from './utils/store';
const App = () => {
  return (
    <Provider store={store}>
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
    </Provider>
  )
}

export default App