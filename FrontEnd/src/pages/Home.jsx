
import { useNavigate } from "react-router-dom";
import { useUser } from "../context/user.jsx";
import { useEffect } from "react";
import Header from "../components/Header.jsx";
const Home = () => {

  const nav=useNavigate()
  const {user}=useUser();
  

  useEffect(()=>{

  if(user==undefined){
    nav("/login")
    return
  }
  },[]) 
  
  return (
    <>

    <div>

      <Header/>
    </div>
    <div></div>
    <div></div>


    </>
)

}

export default Home