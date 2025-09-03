import { useEffect, useState } from "react"; 
import axios from "../../config/axios.js"
import Header from "../components/Header.jsx"; 
import { UserProjectsInfo } from "../components/UserProjectsInfo.jsx";
import { UserProjects } from "../components/UserProjects.jsx";
const Home = () => {
  

   const [projects,setProjects]=useState([])
   const[noProject,setNoProject]=useState(false)
  
  const [isOpen,setOpen]=useState(false)
  
  useEffect(()=>{

    const fetch=async()=>{
      try{
        const res=await axios.get("/project/all")
        
        console.log(res?.data);
        if(res.data.data=="No Projects"){
          setProjects([])
          setNoProject(true)
        }
        else{
        setProjects(res?.data?.data)  
        setNoProject(false)
      
      }   
      }
      catch(e){
        console.log(e);
      }
    }
    fetch()
  },[]) 

  const makeAProject=()=>{
        setOpen(!isOpen)  
  }
   const handleOk=()=>{
    setOpen(false)
   } 
  return (
    <>

    <div>
      <Header/>
    </div>

    <div className="bg-[#111827] text-white !p-17 ">

      <UserProjectsInfo len={projects.length} col={projects.users?projects.users.length:10} />

     <UserProjects isOpen={isOpen} projects={projects} handleOk={handleOk} setOpen={setOpen} noProject={noProject} makeAProject={makeAProject} />

    </div>


    </>
)

}

export default Home